import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import cx from 'classnames';
import { css, useTheme } from '@superset-ui/core';
import { Icons } from '@superset-ui/core/components/Icons';
import { Dropdown } from '../Dropdown';
const menuItemStyles = (theme) => css `
  &.ant-menu-item {
    height: auto;
    line-height: 1.4;

    padding-top: ${theme.sizeUnit}px;
    padding-bottom: ${theme.sizeUnit}px;

    margin-top: 0;
    margin-bottom: 0;

    &:not(:last-child) {
      margin-bottom: 0;
    }

    &:hover {
      background: ${theme.colorFillQuaternary};
    }

    &.active {
      font-weight: ${theme.fontWeightStrong};
      background: ${theme.colorFillTertiary};
    }
  }

  &.ant-menu-item-selected {
    color: unset;
  }
`;
const PopoverDropdown = (props) => {
    const { value, options, onChange, renderButton = (option) => option.label, renderOption = (option) => (_jsx("div", { className: option.className, children: option.label })), } = props;
    const theme = useTheme();
    const selected = options.find(opt => opt.value === value);
    return (_jsx(Dropdown, { trigger: ['click'], overlayStyle: { zIndex: theme.zIndexBase }, menu: {
            onClick: ({ key }) => onChange(key),
            items: options.map(option => ({
                key: option.value,
                label: renderOption(option),
                css: menuItemStyles(theme),
                className: cx('dropdown-item', {
                    active: option.value === value,
                }),
            })),
        }, children: _jsxs("div", { role: "button", css: { display: 'flex', alignItems: 'center' }, children: [selected && renderButton(selected), _jsx(Icons.DownOutlined, { iconSize: "s", css: {
                        marginTop: theme.sizeUnit * 0.5,
                        marginLeft: theme.sizeUnit * 0.5,
                    } })] }) }));
};
export default PopoverDropdown;
//# sourceMappingURL=index.js.map