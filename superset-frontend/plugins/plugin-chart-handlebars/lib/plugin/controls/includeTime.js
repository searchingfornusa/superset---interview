import { t } from '@superset-ui/core';
import { isAggMode } from './shared';
export const includeTimeControlSetItem = {
    name: 'include_time',
    config: {
        type: 'CheckboxControl',
        label: t('Include time'),
        description: t('Whether to include the time granularity as defined in the time section'),
        default: false,
        visibility: isAggMode,
        resetOnHide: false,
    },
};
//# sourceMappingURL=includeTime.js.map