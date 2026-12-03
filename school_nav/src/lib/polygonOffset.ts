type Point = [number, number];

function sub(a: Point, b: Point): Point {
    return [a[0] - b[0], a[1] - b[1]];
}

function add(a: Point, b: Point): Point {
    return [a[0] + b[0], a[1] + b[1]];
}

function scale(a: Point, s: number): Point {
    return [a[0] * s, a[1] * s];
}

function length(a: Point): number {
    return Math.hypot(a[0], a[1]);
}

// Intersection of line p1 + t*d1 with line p2 + s*d2, or null if (near) parallel.
function intersectLines(p1: Point, d1: Point, p2: Point, d2: Point): Point | null {
    const denom = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(denom) < 1e-9) {
        return null;
    }
    const t = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / denom;
    return [p1[0] + t * d1[0], p1[1] + t * d1[1]];
}

// The unit normal of edge a->b that points away from the polygon's
// centroid, i.e. outward.
function outwardNormal(a: Point, b: Point, centroid: Point): Point {
    const edge = sub(b, a);
    const len = length(edge) || 1;
    const candidate: Point = [edge[1] / len, -edge[0] / len];
    const mid = scale(add(a, b), 0.5);
    const outward = length(sub(add(mid, candidate), centroid));
    const inward = length(sub(sub(mid, candidate), centroid));
    return outward >= inward ? candidate : [-candidate[0], -candidate[1]];
}

// Offsets a simple polygon (vertices in order, not closed -- no repeated
// first/last point) outward by `dist`, mitering each corner. Winding
// direction doesn't matter: the outward side of each edge is picked by
// whichever normal points away from the polygon's centroid, which holds
// for the roughly star-shaped building outlines this project traces (a
// notch or chamfer, never a shape so concave the centroid sits outside
// it).
export function offsetPolygon(points: Point[], dist: number): Point[] {
    const n = points.length;
    if (n < 3 || dist === 0) {
        return points;
    }

    const centroid: Point = scale(
        points.reduce((sum, p) => add(sum, p), [0, 0] as Point),
        1 / n
    );

    const edgeNormals: Point[] = points.map((a, i) => outwardNormal(a, points[(i + 1) % n], centroid));

    return points.map((vertex, i) => {
        const prev = (i - 1 + n) % n;
        const p1 = add(points[prev], scale(edgeNormals[prev], dist));
        const d1 = sub(points[i], points[prev]);
        const p2 = add(points[i], scale(edgeNormals[i], dist));
        const d2 = sub(points[(i + 1) % n], points[i]);

        const fallback = scale(add(p1, p2), 0.5);
        const intersection = intersectLines(p1, d1, p2, d2);
        if (!intersection) {
            return fallback;
        }
        // Guard against a miter spike at a very sharp reflex corner: fall
        // back to a simple averaged (beveled) offset if the mitered point
        // lands implausibly far from the source vertex.
        if (length(sub(intersection, vertex)) > Math.abs(dist) * 6) {
            return fallback;
        }
        return intersection;
    });
}
