import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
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
import { useState } from 'react';
import { css, useTheme } from '../../..';
import { Icons, Radio, Popover } from '../..';
function HeaderWithRadioGroup(props) {
    const { headerTitle, groupTitle, groupOptions, value, onChange } = props;
    const theme = useTheme();
    const [popoverVisible, setPopoverVisible] = useState(false);
    return (_jsxs("div", { css: css `
        display: flex;
        align-items: center;
      `, children: [_jsx(Popover, { trigger: "click", open: popoverVisible, content: _jsxs("div", { children: [_jsx("div", { css: css `
                font-weight: ${theme.fontWeightStrong};
                margin-bottom: ${theme.sizeUnit}px;
              `, children: groupTitle }), _jsx(Radio.GroupWrapper, { spaceConfig: {
                                direction: 'vertical',
                                size: 4,
                                wrap: false,
                                align: 'start',
                            }, value: value, onChange: e => {
                                onChange(e.target.value);
                                setPopoverVisible(false);
                            }, options: groupOptions })] }), placement: "bottomLeft", arrow: { pointAtCenter: true }, children: _jsx(Icons.SettingOutlined, { iconSize: "m", iconColor: theme.colorIcon, css: css `
            margin-top: ${theme.sizeUnit * 0.75}px;
            margin-right: ${theme.sizeUnit}px;
          `, onClick: () => setPopoverVisible(true) }) }), headerTitle] }));
}
export default HeaderWithRadioGroup;
//# sourceMappingURL=HeaderWithRadioGroup.js.map