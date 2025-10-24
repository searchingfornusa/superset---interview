/// <reference types="react" />
import type { Layer } from '@deck.gl/core';
import { Datasource, QueryFormData, JsonObject, HandlerFunction, SetDataMaskHook, DataMask, FilterState, JsonValue, ContextMenuFilters } from '@superset-ui/core';
import { Viewport } from './utils/fitViewport';
import { Point } from './types';
import { TooltipProps } from './components/Tooltip';
type DeckGLComponentProps = {
    datasource: Datasource;
    formData: QueryFormData;
    height: number;
    onAddFilter: HandlerFunction;
    onContextMenu: HandlerFunction;
    payload: JsonObject;
    setControlValue: () => void;
    viewport: Viewport;
    width: number;
    filterState: FilterState;
    setDataMask: SetDataMaskHook;
    emitCrossFilters: boolean;
};
export interface GetLayerTypeParams {
    formData: QueryFormData;
    payload: JsonObject;
    onAddFilter?: HandlerFunction;
    setTooltip: (tooltip: TooltipProps['tooltip']) => void;
    setDataMask?: (dataMask: DataMask) => void;
    onContextMenu?: (clientX: number, clientY: number, filters?: ContextMenuFilters) => void;
    datasource?: Datasource;
    filterState?: FilterState;
    selected?: JsonObject[];
    onSelect?: (value: JsonValue) => void;
    emitCrossFilters?: boolean;
}
export interface GetLayerType<T> {
    (params: GetLayerTypeParams): T;
}
interface GetPointsType {
    (data: JsonObject[]): Point[];
}
export declare function createDeckGLComponent(getLayer: GetLayerType<unknown>, getPoints: GetPointsType, getHighlightLayer?: GetLayerType<unknown>): import("react").MemoExoticComponent<(props: DeckGLComponentProps) => import("@emotion/react/jsx-runtime").JSX.Element>;
export declare function createCategoricalDeckGLComponent(getLayer: GetLayerType<Layer>, getPoints: GetPointsType, getHighlightLayer?: GetLayerType<Layer>): (props: DeckGLComponentProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=factory.d.ts.map