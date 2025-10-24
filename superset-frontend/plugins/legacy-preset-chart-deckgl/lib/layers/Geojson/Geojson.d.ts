/// <reference types="react" />
import { GeoJsonLayer } from '@deck.gl/layers';
import { FilterState, HandlerFunction, JsonObject, JsonValue, QueryFormData, SetDataMaskHook } from '@superset-ui/core';
import { Viewport } from '../../utils/fitViewport';
import { Point } from '../../types';
import { GetLayerType } from '../../factory';
export declare const getLayer: GetLayerType<GeoJsonLayer>;
export type DeckGLGeoJsonProps = {
    formData: QueryFormData;
    payload: JsonObject;
    setControlValue: (control: string, value: JsonValue) => void;
    viewport: Viewport;
    onAddFilter: HandlerFunction;
    height: number;
    width: number;
    filterState: FilterState;
    onContextMenu: HandlerFunction;
    setDataMask: SetDataMaskHook;
    emitCrossFilters?: boolean;
};
export declare function getPoints(data: Point[]): any[];
declare const _default: import("react").MemoExoticComponent<(props: DeckGLGeoJsonProps) => import("@emotion/react/jsx-runtime").JSX.Element>;
export default _default;
//# sourceMappingURL=Geojson.d.ts.map