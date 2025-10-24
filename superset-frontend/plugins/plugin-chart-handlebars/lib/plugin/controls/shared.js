import { ensureIsArray, QueryMode, t, } from '@superset-ui/core';
export function getQueryMode(controls) {
    const mode = controls?.query_mode?.value;
    if (mode === QueryMode.Aggregate || mode === QueryMode.Raw) {
        return mode;
    }
    const rawColumns = controls?.all_columns?.value;
    const hasRawColumns = rawColumns && rawColumns.length > 0;
    return hasRawColumns ? QueryMode.Raw : QueryMode.Aggregate;
}
/**
 * Visibility check
 */
export function isQueryMode(mode) {
    return ({ controls }) => getQueryMode(controls) === mode;
}
export const isAggMode = isQueryMode(QueryMode.Aggregate);
export const isRawMode = isQueryMode(QueryMode.Raw);
export const validateAggControlValues = (controls, values) => {
    const areControlsEmpty = values.every(val => ensureIsArray(val).length === 0);
    return areControlsEmpty && isAggMode({ controls })
        ? [t('Group By, Metrics or Percentage Metrics must have a value')]
        : [];
};
//# sourceMappingURL=shared.js.map