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
import { sharedControls, } from '@superset-ui/chart-controls';
import { t, useTheme } from '@superset-ui/core';
import { InfoTooltip } from '@superset-ui/core/components';
import { CodeEditor } from '../../components/CodeEditor/CodeEditor';
import { ControlHeader } from '../../components/ControlHeader/controlHeader';
import { debounceFunc } from '../../consts';
const StyleControl = (props) => {
    const theme = useTheme();
    const defaultValue = props?.value
        ? undefined
        : `/*
  .data-list {
    background-color: yellow;
  }
*/`;
    return (_jsxs("div", { children: [_jsx(ControlHeader, { children: _jsxs("div", { children: [props.label, _jsx(InfoTooltip, { iconStyle: { marginLeft: theme.sizeUnit }, tooltip: t('You need to configure HTML sanitization to use CSS') })] }) }), _jsx(CodeEditor, { theme: "dark", mode: "css", value: props.value, defaultValue: defaultValue, onChange: source => {
                    debounceFunc(props.onChange, source || '');
                } })] }));
};
export const styleControlSetItem = {
    name: 'styleTemplate',
    config: {
        ...sharedControls.entity,
        type: StyleControl,
        label: t('CSS Styles'),
        description: t('CSS applied to the chart'),
        isInt: false,
        renderTrigger: true,
        valueKey: null,
        validators: [],
        mapStateToProps: ({ controls }) => ({
            value: controls?.handlebars_template?.value,
        }),
    },
};
//# sourceMappingURL=style.js.map