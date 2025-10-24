import { isAggMode } from './shared';
export const rowLimitControlSetItem = {
    name: 'row_limit',
    override: {
        visibility: ({ controls }) => !controls?.server_pagination?.value,
    },
};
export const timeSeriesLimitMetricControlSetItem = {
    name: 'timeseries_limit_metric',
    override: {
        visibility: isAggMode,
        resetOnHide: false,
    },
};
//# sourceMappingURL=limits.js.map