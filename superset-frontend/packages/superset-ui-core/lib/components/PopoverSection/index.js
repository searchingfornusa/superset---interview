import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import { css, useTheme } from '@superset-ui/core';
import { Icons } from '@superset-ui/core/components/Icons';
import { Tooltip } from '../Tooltip';
export default function PopoverSection({ title, isSelected, children, onSelect, info, }) {
    const theme = useTheme();
    return (_jsxs("div", { css: {
            paddingBottom: theme.sizeUnit * 2,
            opacity: isSelected ? 1 : 0.6,
        }, children: [_jsxs("div", { role: "button", tabIndex: 0, onClick: onSelect, css: css `
          display: flex;
          align-items: center;
          cursor: ${onSelect ? 'pointer' : 'default'};
        `, children: [_jsx("strong", { "data-test": "popover-title", children: title }), info && (_jsx(Tooltip, { title: info, css: css `
              margin-left: ${theme.sizeUnit}px;
              margin-right: ${theme.sizeUnit}px;
            `, children: _jsx(Icons.InfoCircleOutlined, { role: "img", iconSize: "s", iconColor: theme.colorIcon }) })), _jsx(Icons.CheckOutlined, { iconSize: "s", role: "img", iconColor: isSelected ? theme.colorPrimary : theme.colorIcon })] }), _jsx("div", { css: css `
          margin-left: ${theme.sizeUnit}px;
          margin-top: ${theme.sizeUnit}px;
        `, children: children })] }));
}
//# sourceMappingURL=index.js.map