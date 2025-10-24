/// <reference types="react" />
import { ContextMenuFilters, DataMask, Datasource, FilterState, HandlerFunction, JsonObject, JsonValue, QueryFormData } from '@superset-ui/core';
import { Viewport } from '../utils/fitViewport';
export type DeckMultiProps = {
    formData: QueryFormData;
    payload: JsonObject;
    setControlValue: (control: string, value: JsonValue) => void;
    viewport: Viewport;
    onAddFilter: HandlerFunction;
    height: number;
    width: number;
    datasource: Datasource;
    setDataMask?: (dataMask: DataMask) => void;
    onContextMenu?: (clientX: number, clientY: number, filters?: ContextMenuFilters) => void;
    onSelect: () => void;
    filterState?: FilterState;
    emitCrossFilters?: boolean;
};
declare const _default: import("react").MemoExoticComponent<(props: DeckMultiProps) => import("@emotion/react/jsx-runtime").JSX.Element>;
export default _default;
//# sourceMappingURL=Multi.d.ts.map