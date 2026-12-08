import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cellToWorld, grid } from "../lib/grid";
import type { AStarStep } from "../lib/gridPathfinding";

type Cell = [number, number];

// Flat, low disc per node -- sits just above the pavement/route meshes
// so it never fights with them for depth, but well below eye level so
// it reads as a ground-level GIS layer rather than a 3D object.
const NODE_Y = 0.75;
const NODE_RADIUS = grid.cellSize * 0.42;

// How long the full recorded search takes to play back, regardless of
// how many iterations it actually took -- keeps a huge campus-wide
// search and a short one feel equally responsive.
const PLAYBACK_SECONDS = 2.5;

const OPEN_COLOR = new THREE.Color("#3B82F6");
const CLOSED_COLOR = new THREE.Color("#EF4444");
const CURRENT_COLOR = new THREE.Color("#EAB308");
const PATH_COLOR = new THREE.Color("#22C55E");

// Kept non-saturated on purpose: this is an informational overlay, not
// an effect -- the campus underneath must stay legible. Opacity is
// higher than a bare "tint" so each state reads clearly against the
// ground, while still letting pavement/terrain show through.
const OPEN_OPACITY = 0.45;
const CLOSED_OPACITY = 0.38;
const CURRENT_OPACITY = 0.75;
const PATH_OPACITY = 0.6;

function cellKey(cell: Cell): number {
    return cell[1] * grid.cols + cell[0];
}

type AStarVisualizationProps = {
    trace: AStarStep[];
    pathCells: Cell[];
};

// Replays a recorded A* trace (see findGridRouteWithTrace) as a subtle
// overlay of colored discs on the existing campus graph: blue for the
// open set, red for closed, yellow for the current node, green for the
// final path once the search finishes. Mirrors the actual algorithm's
// execution -- nothing here is a simulated or fabricated animation.
export default function AStarVisualization({ trace, pathCells }: AStarVisualizationProps) {
    const [stepIndex, setStepIndex] = useState(0);
    const elapsed = useRef(0);

    useEffect(() => {
        setStepIndex(0);
        elapsed.current = 0;
    }, [trace]);

    useFrame((_, delta) => {
        if (trace.length === 0 || stepIndex >= trace.length) return;
        elapsed.current += delta;
        const next = Math.min(trace.length, Math.ceil((elapsed.current / PLAYBACK_SECONDS) * trace.length));
        if (next !== stepIndex) setStepIndex(next);
    });

    const { openCells, closedCells, currentCell } = useMemo(() => {
        const closed = new Map<number, Cell>();
        const open = new Map<number, Cell>();
        let current: Cell | null = null;

        // Clamp to the current trace's length: stepIndex is state, so on
        // the render right after a new (possibly shorter) trace arrives
        // -- before the reset effect below has run -- it can briefly
        // still hold a value left over from the previous trace.
        const safeStepIndex = Math.min(stepIndex, trace.length);
        for (let i = 0; i < safeStepIndex; i++) {
            if (current) {
                closed.set(cellKey(current), current);
                open.delete(cellKey(current));
            }
            current = trace[i].current;
            open.delete(cellKey(current));
            for (const opened of trace[i].opened) {
                const key = cellKey(opened);
                if (!closed.has(key)) {
                    open.set(key, opened);
                }
            }
        }

        return {
            openCells: Array.from(open.values()),
            closedCells: Array.from(closed.values()),
            currentCell: current,
        };
    }, [trace, stepIndex]);

    const finished = trace.length > 0 && stepIndex >= trace.length;

    return (
        <group>
            <CellInstances cells={openCells} capacity={trace.length} color={OPEN_COLOR} opacity={OPEN_OPACITY} />
            <CellInstances cells={closedCells} capacity={trace.length} color={CLOSED_COLOR} opacity={CLOSED_OPACITY} />
            {currentCell && !finished && (
                <CellInstances cells={[currentCell]} capacity={1} color={CURRENT_COLOR} opacity={CURRENT_OPACITY} />
            )}
            {finished && pathCells.length > 0 && (
                <CellInstances cells={pathCells} capacity={pathCells.length} color={PATH_COLOR} opacity={PATH_OPACITY} />
            )}
        </group>
    );
}

type CellInstancesProps = {
    cells: Cell[];
    capacity: number;
    color: THREE.Color;
    opacity: number;
};

// Renders a set of cells as one instanced mesh draw call instead of one
// React element per cell -- a campus-wide search can visit thousands of
// grid cells, so this keeps the overlay cheap regardless of trace size.
function CellInstances({ cells, capacity, color, opacity }: CellInstancesProps) {
    const meshRef = useRef<THREE.InstancedMesh>(null);

    useEffect(() => {
        const mesh = meshRef.current;
        if (!mesh) return;
        const dummy = new THREE.Object3D();
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        cells.forEach((cell, index) => {
            const [x, z] = cellToWorld(grid, cell[0], cell[1]);
            dummy.position.set(x, NODE_Y, z);
            dummy.updateMatrix();
            mesh.setMatrixAt(index, dummy.matrix);
        });
        mesh.count = cells.length;
        mesh.instanceMatrix.needsUpdate = true;
    }, [cells]);

    if (capacity <= 0) {
        return null;
    }

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, Math.max(capacity, 1)]} frustumCulled={false}>
            <circleGeometry args={[NODE_RADIUS, 8]} />
            <meshBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
        </instancedMesh>
    );
}
