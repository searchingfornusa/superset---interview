import { jsx as _jsx } from "@emotion/react/jsx-runtime";
/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { Dropdown } from 'antd';
import { kebabCase } from 'lodash';
import { css, useTheme } from '@superset-ui/core';
import { Tooltip } from '../Tooltip';
export const DropdownButton = ({ popupRender, tooltip, tooltipPlacement, children, ...rest }) => {
    const theme = useTheme();
    const { type: buttonType } = rest;
    // divider implementation for default (non-primary) buttons
    const defaultBtnCss = css `
    ${(!buttonType || buttonType === 'default') &&
        `.ant-dropdown-trigger {
      position: relative;
      &:before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 1px;
        height: 100%;
      }
      .anticon {
        vertical-align: middle;
      }
    }`}
  `;
    const button = (_jsx(Dropdown.Button, { popupRender: popupRender, ...rest, css: [
            defaultBtnCss,
            css `
          .ant-btn {
            height: 30px;
            box-shadow: none;
            font-size: ${theme.fontSizeSM}px;
            font-weight: ${theme.fontWeightStrong};
          }
        `,
        ], children: children }));
    if (tooltip) {
        return (_jsx(Tooltip, { placement: tooltipPlacement, id: `${kebabCase(tooltip)}-tooltip`, title: tooltip, children: button }));
    }
    return button;
};
//# sourceMappingURL=index.js.map