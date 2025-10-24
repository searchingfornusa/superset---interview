import { ChartDataResponse, QueryContext } from '../../types';
export declare const getChartData: {
    (payload: QueryContext, { client }?: import("./types").SupersetApiRequestOptions): Promise<ChartDataResponse>;
    method: string | undefined;
    endpoint: string;
    requestType: "form" | "search" | "json" | "rison";
};
/**
 * All v1 API
 */
declare const _default: {
    getChartData: {
        (payload: QueryContext, { client }?: import("./types").SupersetApiRequestOptions): Promise<ChartDataResponse>;
        method: string | undefined;
        endpoint: string;
        requestType: "form" | "search" | "json" | "rison";
    };
};
export default _default;
//# sourceMappingURL=index.d.ts.map