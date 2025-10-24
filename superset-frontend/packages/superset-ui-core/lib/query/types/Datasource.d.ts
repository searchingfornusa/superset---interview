import { Column } from './Column';
import { Metric } from './Metric';
export declare enum DatasourceType {
    Table = "table",
    Query = "query",
    Dataset = "dataset",
    SlTable = "sl_table",
    SavedQuery = "saved_query"
}
export interface Currency {
    symbol: string;
    symbolPosition: string;
}
/**
 * Datasource metadata.
 */
export interface Datasource {
    id: number;
    name: string;
    type: DatasourceType;
    columns: Column[];
    metrics: Metric[];
    description?: string;
    columnFormats?: {
        [key: string]: string;
    };
    currencyFormats?: {
        [key: string]: Currency;
    };
    verboseMap?: {
        [key: string]: string;
    };
}
export declare const DEFAULT_METRICS: Metric[];
declare const _default: {};
export default _default;
//# sourceMappingURL=Datasource.d.ts.map