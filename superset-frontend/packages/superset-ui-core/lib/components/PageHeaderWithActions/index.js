import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import { css, t, useTheme } from '@superset-ui/core';
import { Icons } from '@superset-ui/core/components/Icons';
import { FaveStar } from '../FaveStar';
import { DynamicEditableTitle } from '../DynamicEditableTitle';
import { Dropdown } from '../Dropdown';
import { CertifiedBadge } from '../CertifiedBadge';
import { Button } from '../Button';
export const menuTriggerStyles = (theme) => css `
  width: ${theme.sizeUnit * 8}px;
  height: ${theme.sizeUnit * 8}px;
  padding: 0;
  border: 1px solid ${theme.colorPrimary};

  &.ant-btn > span.anticon {
    line-height: 0;
    transition: inherit;
  }
`;
const headerStyles = (theme) => css `
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: nowrap;
  justify-content: space-between;
  background-color: ${theme.colorBgContainer};
  height: ${theme.sizeUnit * 16}px;
  padding: 0 ${theme.sizeUnit * 4}px;

  .editable-title {
    overflow: hidden;

    & > input[type='button'],
    & > span {
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
      white-space: nowrap;
    }
  }

  span[role='button'] {
    display: flex;
    height: 100%;
  }

  .title-panel {
    display: flex;
    align-items: center;
    min-width: 0;
    margin-right: ${theme.sizeUnit * 12}px;
  }

  .right-button-panel {
    display: flex;
    align-items: center;
  }
`;
const buttonsStyles = (theme) => css `
  display: flex;
  align-items: center;
  padding-left: ${theme.sizeUnit * 2}px;

  & .anticon-star {
    padding: 0 ${theme.sizeUnit}px;

    &:first-of-type {
      padding-left: 0;
    }
  }
`;
const additionalActionsContainerStyles = (theme) => css `
  margin-left: ${theme.sizeUnit * 2}px;
`;
export const PageHeaderWithActions = ({ editableTitleProps, showTitlePanelItems, certificatiedBadgeProps, showFaveStar, faveStarProps, titlePanelAdditionalItems, rightPanelAdditionalItems, additionalActionsMenu, menuDropdownProps, showMenuDropdown = true, tooltipProps, }) => {
    const theme = useTheme();
    return (_jsxs("div", { css: headerStyles, className: "header-with-actions", children: [_jsxs("div", { className: "title-panel", children: [_jsx(DynamicEditableTitle, { ...editableTitleProps }), showTitlePanelItems && (_jsxs("div", { css: buttonsStyles, children: [certificatiedBadgeProps?.certifiedBy && (_jsx(CertifiedBadge, { ...certificatiedBadgeProps })), showFaveStar && _jsx(FaveStar, { ...faveStarProps }), titlePanelAdditionalItems] }))] }), _jsxs("div", { className: "right-button-panel", children: [rightPanelAdditionalItems, _jsx("div", { css: additionalActionsContainerStyles, children: showMenuDropdown && (_jsx(Dropdown, { trigger: ['click'], popupRender: () => additionalActionsMenu, ...menuDropdownProps, children: _jsx(Button, { css: menuTriggerStyles, buttonStyle: "tertiary", "aria-label": t('Menu actions trigger'), tooltip: tooltipProps?.text, placement: tooltipProps?.placement, "data-test": "actions-trigger", children: _jsx(Icons.EllipsisOutlined, { iconColor: theme.colorPrimary, iconSize: "l" }) }) })) })] })] }));
};
//# sourceMappingURL=index.js.map