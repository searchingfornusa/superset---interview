import { JsonObject, QueryFormData } from '@superset-ui/core';
import { Color } from '@deck.gl/core';
import { TileLayer } from '@deck.gl/geo-layers';
import { BitmapLayer, PathLayer } from '@deck.gl/layers';
import { ColorBreakpointType } from './types';
export declare const TRANSPARENT_COLOR_ARRAY: Color;
export declare const HIGHLIGHT_COLOR_ARRAY: Color;
export declare const MAPBOX_LAYER_PREFIX = "mapbox://";
export declare const TILE_LAYER_PREFIX = "tile://";
export declare const OSM_LAYER_KEYWORDS: string[];
export type Buckets = {
    break_points: string[];
    num_buckets: string;
};
export type BucketsWithColorScale = Buckets & {
    linear_color_scheme: string | string[];
    opacity: number;
};
export declare function getBreakPoints({ break_points: formDataBreakPoints, num_buckets: formDataNumBuckets, }: Buckets, features: JsonObject[], accessor: (value: JsonObject) => number | undefined): string[];
export declare function getBreakPointColorScaler({ break_points: formDataBreakPoints, num_buckets: formDataNumBuckets, linear_color_scheme: linearColorScheme, opacity, }: BucketsWithColorScale, features: JsonObject[], accessor: (value: JsonObject) => number | undefined): (data?: JsonObject) => Color;
export declare function getBuckets(fd: QueryFormData & BucketsWithColorScale, features: JsonObject[], accessor: (value: JsonObject) => number | undefined): Record<string, {
    color: Color | undefined;
    enabled: boolean;
}>;
export declare function getColorBreakpointsBuckets(colorBreakpoints: ColorBreakpointType[]): Record<string, {
    color: Color;
    enabled: boolean;
}>;
export declare function buildTileLayer(url: string, id: string): TileLayer<any, {
    id: string;
    data: string;
    minZoom: number;
    maxZoom: number;
    tileSize: number;
    renderSubLayers: (props: any) => (BitmapLayer | PathLayer)[];
}>;
//# sourceMappingURL=utils.d.ts.map