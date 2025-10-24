import { Point } from '../types';
export type Viewport = {
    longitude: number;
    latitude: number;
    zoom: number;
    bearing?: number;
    pitch?: number;
};
export type FitViewportOptions = {
    points: Point[];
    width: number;
    height: number;
    minExtent?: number;
    maxZoom?: number;
    offset?: [number, number];
    padding?: number;
};
export default function fitViewport(originalViewPort: Viewport, { points, width, height, minExtent, maxZoom, offset, padding, }: FitViewportOptions): Viewport;
//# sourceMappingURL=fitViewport.d.ts.map