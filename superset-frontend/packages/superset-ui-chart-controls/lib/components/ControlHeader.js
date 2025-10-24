import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "@emotion/react/jsx-runtime";
import { t, css } from '@superset-ui/core';
import { InfoTooltip, Tooltip, Icons } from '@superset-ui/core/components';
export function ControlHeader({ name, description, label, tooltipOnClick, onClick, warning, danger, leftNode, rightNode, validationErrors = [], renderTrigger = false, hovered = false, required = false, }) {
    const renderOptionalIcons = () => {
        if (hovered) {
            return (_jsxs("span", { children: [description && (_jsxs("span", { children: [_jsx(InfoTooltip, { label: t('description'), tooltip: description, placement: "top", onClick: tooltipOnClick }), ' '] })), renderTrigger && (_jsxs("span", { children: [_jsx(InfoTooltip, { label: t('bolt'), tooltip: t('Changing this control takes effect instantly'), placement: "top", type: "notice" }), ' '] }))] }));
        }
        return null;
    };
    if (!label) {
        return null;
    }
    const labelClass = validationErrors.length > 0 ? 'text-danger' : '';
    return (_jsxs("div", { className: "ControlHeader", "data-test": `${name}-header`, children: [_jsx("div", { className: "pull-left", children: _jsxs("label", { className: "control-label", htmlFor: name, children: [leftNode && _jsx(_Fragment, { children: leftNode }), _jsx("span", { role: onClick ? 'button' : undefined, ...(onClick ? { onClick, tabIndex: 0 } : {}), className: labelClass, children: label }), ' ', warning && (_jsxs("span", { children: [_jsx(Tooltip, { id: "error-tooltip", placement: "top", title: warning, children: _jsx(Icons.InfoCircleOutlined, { iconSize: "m", css: theme => css `
                    color: ${theme.colorError};
                  ` }) }), ' '] })), danger && (_jsxs("span", { children: [_jsxs(Tooltip, { id: "error-tooltip", placement: "top", title: danger, children: [_jsx(Icons.InfoCircleOutlined, { iconSize: "m", css: theme => css `
                    color: ${theme.colorError};
                  ` }), ' '] }), ' '] })), validationErrors.length > 0 && (_jsxs("span", { children: [_jsxs(Tooltip, { id: "error-tooltip", placement: "top", title: validationErrors.join(' '), children: [_jsx(Icons.InfoCircleOutlined, { iconSize: "m", css: theme => css `
                    color: ${theme.colorError};
                  ` }), ' '] }), ' '] })), renderOptionalIcons(), required && _jsx("strong", { children: " *" })] }) }), rightNode && _jsx("div", { className: "pull-right", children: rightNode }), _jsx("div", { className: "clearfix" })] }));
}
//# sourceMappingURL=ControlHeader.js.map