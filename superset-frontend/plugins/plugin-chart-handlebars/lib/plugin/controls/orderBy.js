import { t } from '@superset-ui/core';
import { isEmpty } from 'lodash';
import { isAggMode, isRawMode } from './shared';
export const orderByControlSetItem = {
    name: 'order_by_cols',
    config: {
        type: 'SelectControl',
        label: t('Ordering'),
        description: t('Order results by selected columns'),
        multi: true,
        default: [],
        mapStateToProps: ({ datasource }) => ({
            choices: datasource?.hasOwnProperty('order_by_choices')
                ? datasource?.order_by_choices
                : datasource?.columns || [],
        }),
        visibility: isRawMode,
        resetOnHide: false,
    },
};
export const orderDescendingControlSetItem = {
    name: 'order_desc',
    config: {
        type: 'CheckboxControl',
        label: t('Sort descending'),
        default: true,
        description: t('Whether to sort descending or ascending'),
        visibility: ({ controls }) => !!(isAggMode({ controls }) &&
            controls?.timeseries_limit_metric.value &&
            !isEmpty(controls?.timeseries_limit_metric.value)),
        resetOnHide: false,
    },
};
//# sourceMappingURL=orderBy.js.map