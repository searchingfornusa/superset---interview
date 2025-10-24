import { ensureIsArray, t } from '@superset-ui/core';
import { getQueryMode, isRawMode } from './shared';
const dndAllColumns = {
    type: 'DndColumnSelect',
    label: t('Columns'),
    description: t('Columns to display'),
    default: [],
    mapStateToProps({ datasource, controls }, controlState) {
        const newState = {};
        if (datasource) {
            if (datasource?.columns[0]?.hasOwnProperty('filterable')) {
                newState.options = datasource?.columns?.filter((c) => c.filterable);
            }
            else
                newState.options = datasource.columns;
        }
        newState.queryMode = getQueryMode(controls);
        newState.externalValidationErrors =
            isRawMode({ controls }) && ensureIsArray(controlState?.value).length === 0
                ? [t('must have a value')]
                : [];
        return newState;
    },
    visibility: isRawMode,
    resetOnHide: false,
};
export const allColumnsControlSetItem = {
    name: 'all_columns',
    config: dndAllColumns,
};
//# sourceMappingURL=columns.js.map