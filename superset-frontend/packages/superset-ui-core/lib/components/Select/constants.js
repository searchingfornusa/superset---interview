import { t } from '@superset-ui/core';
import { rankedSearchCompare } from '../../utils/rankedSearchCompare';
export const MAX_TAG_COUNT = 4;
export const TOKEN_SEPARATORS = [',', '\r\n', '\n', '\t', ';'];
export const EMPTY_OPTIONS = [];
export const DEFAULT_PAGE_SIZE = 100;
export const SELECT_ALL_VALUE = t('Select All');
export const VIRTUAL_THRESHOLD = 20;
export const SELECT_ALL_OPTION = {
    value: SELECT_ALL_VALUE,
    label: String(SELECT_ALL_VALUE),
};
export const DEFAULT_SORT_COMPARATOR = (a, b, search) => {
    let aText;
    let bText;
    if (typeof a.label === 'string' && typeof b.label === 'string') {
        aText = a.label;
        bText = b.label;
    }
    else if (typeof a.value === 'string' && typeof b.value === 'string') {
        aText = a.value;
        bText = b.value;
    }
    // sort selected options first
    if (typeof aText === 'string' && typeof bText === 'string') {
        if (search) {
            return rankedSearchCompare(aText, bText, search);
        }
        return aText.localeCompare(bText);
    }
    return a.value - b.value;
};
//# sourceMappingURL=constants.js.map