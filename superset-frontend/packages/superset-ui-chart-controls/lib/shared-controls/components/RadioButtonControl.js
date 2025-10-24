import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import { t } from '@superset-ui/core';
import { Radio } from '@superset-ui/core/components';
import { ControlHeader } from '../../components/ControlHeader';
export default function RadioButtonControl({ value: initialValue, options, onChange, ...props }) {
    const currentValue = initialValue || options[0][0];
    return (_jsxs("div", { children: [_jsxs("div", { role: "tablist", "aria-label": typeof props.label === 'string' ? props.label : undefined, children: [_jsx(ControlHeader, { ...props }), _jsx(Radio.Group, { value: currentValue, onChange: e => onChange(e.target.value), children: options.map(([val, label]) => (_jsx(Radio.Button
                        // role="tab"
                        , { value: val, "aria-label": typeof label === 'string' ? label : undefined, id: `tab-${val}`, type: "button", "aria-selected": val === currentValue, className: `btn btn-default ${val === currentValue ? 'active' : ''}`, onClick: e => {
                                e.currentTarget?.focus();
                                onChange(val);
                            }, children: label }, JSON.stringify(val)))) })] }), _jsx("div", { "aria-live": "polite", style: {
                    position: 'absolute',
                    left: '-9999px',
                    height: '1px',
                    width: '1px',
                    overflow: 'hidden',
                }, children: t('%s tab selected', options.find(([val]) => val === currentValue)?.[1]) })] }));
}
//# sourceMappingURL=RadioButtonControl.js.map