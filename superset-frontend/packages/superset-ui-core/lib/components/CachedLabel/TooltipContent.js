import { jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import { t } from '@superset-ui/core';
import { extendedDayjs } from '../../utils/dates';
export const TooltipContent = ({ cachedTimestamp }) => {
    const cachedText = cachedTimestamp ? (_jsxs("span", { children: [t('Loaded data cached'), _jsxs("b", { children: [" ", extendedDayjs.utc(cachedTimestamp).fromNow()] })] })) : (t('Loaded from cache'));
    return (_jsxs("span", { "data-test": "tooltip-content", children: [cachedText, ". ", t('Click to force-refresh')] }));
};
//# sourceMappingURL=TooltipContent.js.map