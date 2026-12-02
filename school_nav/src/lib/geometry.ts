export type Point = [number, number];

export type AABB = {
    minX: number;
    maxX: number;
    minZ: number;
    maxZ: number;
};

// Liang-Barsky segment-vs-AABB test in the x/z plane: true if any part of
// the segment p1->p2 lies inside (or on) the box.
export function segmentIntersectsAABB(p1: Point, p2: Point, box: AABB): boolean {
    let t0 = 0;
    let t1 = 1;
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];

    function clip(p: number, q: number): boolean {
        if (p === 0) {
            return q >= 0;
        }
        const r = q / p;
        if (p < 0) {
            if (r > t1) return false;
            if (r > t0) t0 = r;
        } else {
            if (r < t0) return false;
            if (r < t1) t1 = r;
        }
        return true;
    }

    if (!clip(-dx, p1[0] - box.minX)) return false;
    if (!clip(dx, box.maxX - p1[0])) return false;
    if (!clip(-dz, p1[1] - box.minZ)) return false;
    if (!clip(dz, box.maxZ - p1[1])) return false;

    return t0 < t1;
}

export function distance(a: Point, b: Point): number {
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
}
