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
// eslint-disable-next-line
import { css } from '@superset-ui/core';
import { Typography } from '../Typography';
import { Icons } from '../Icons';
import { Card } from '../Card';
import { Tooltip } from '../Tooltip';
const IconButton = ({ buttonText, icon, altText, ...cardProps }) => {
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            if (cardProps.onClick) {
                cardProps.onClick(e);
            }
            if (e.key === ' ') {
                e.preventDefault();
            }
        }
        cardProps.onKeyDown?.(e);
    };
    const renderIcon = () => {
        const iconContent = (_jsx("div", { css: css `
          display: flex;
          align-content: center;
          align-items: center;
          height: 100px;
        `, children: icon ? (_jsx("img", { src: icon, alt: altText || buttonText, css: css `
              width: 100%;
              object-fit: contain;
              height: 48px;
            ` })) : (_jsx(Icons.DatabaseOutlined, { iconSize: "xxl", "aria-label": "default-icon" })) }));
        return iconContent;
    };
    return (_jsx(Card, { hoverable: true, role: "button", tabIndex: 0, "aria-label": buttonText, onKeyDown: handleKeyDown, cover: renderIcon(), css: (theme) => ({
            padding: theme.sizeUnit * 3,
            textAlign: 'center',
            ...cardProps.style,
        }), ...cardProps, children: _jsx(Tooltip, { title: buttonText, children: _jsx(Typography.Text, { ellipsis: true, children: buttonText }) }) }));
};
export { IconButton };
//# sourceMappingURL=index.js.map