import { BinaryQueryObjectFilterClause, ExtraFormData } from '../../query';
import { JsonObject } from '../..';
export type HandlerFunction = (...args: unknown[]) => void;
export declare enum Behavior {
    InteractiveChart = "INTERACTIVE_CHART",
    NativeFilter = "NATIVE_FILTER",
    /**
     * Include `DRILL_TO_DETAIL` behavior if plugin handles `contextmenu` event
     * when dimensions are right-clicked on.
     */
    DrillToDetail = "DRILL_TO_DETAIL",
    DrillBy = "DRILL_BY"
}
export interface ContextMenuFilters {
    crossFilter?: {
        dataMask: DataMask;
        isCurrentValueSelected?: boolean;
    };
    drillToDetail?: BinaryQueryObjectFilterClause[];
    drillBy?: {
        filters: BinaryQueryObjectFilterClause[];
        groupbyFieldName: string;
        adhocFilterFieldName?: string;
    };
}
export declare enum AppSection {
    Explore = "EXPLORE",
    Dashboard = "DASHBOARD",
    FilterBar = "FILTER_BAR",
    FilterConfigModal = "FILTER_CONFIG_MODAL",
    Embedded = "EMBEDDED"
}
export type FilterState = {
    value?: any;
    customColumnLabel?: string;
    [key: string]: any;
};
export type DataMask = {
    extraFormData?: ExtraFormData;
    filterState?: FilterState;
    ownState?: JsonObject;
};
export type SetDataMaskHook = {
    ({ filterState, extraFormData, ownState }: DataMask): void;
};
export interface PlainObject {
    [key: string]: any;
}
export declare enum ChartLabel {
    Deprecated = "DEPRECATED",
    Featured = "FEATURED"
}
export declare const chartLabelExplanations: Record<ChartLabel, string>;
export declare const chartLabelWeight: Record<ChartLabel, {
    weight: number;
}>;
export declare enum AxisType {
    Category = "category",
    Value = "value",
    Time = "time",
    Log = "log"
}
export interface LegendState {
    [key: string]: boolean;
}
declare const _default: {};
export default _default;
//# sourceMappingURL=Base.d.ts.map