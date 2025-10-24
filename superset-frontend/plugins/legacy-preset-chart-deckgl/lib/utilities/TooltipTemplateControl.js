import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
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
import { useCallback } from 'react';
import { debounce } from 'lodash';
import { t, useTheme } from '@superset-ui/core';
import { InfoTooltip, Constants } from '@superset-ui/core/components';
import { ControlHeader } from '@superset-ui/chart-controls';
import { TooltipTemplateEditor } from './TooltipTemplateEditor';
const debounceFunc = debounce((func, source) => func(source), Constants.SLOW_DEBOUNCE);
export function TooltipTemplateControl({ value, onChange, label, name, }) {
    const theme = useTheme();
    const handleTemplateChange = useCallback((newValue) => {
        debounceFunc(onChange, newValue || '');
    }, [onChange]);
    const tooltipContent = t('Use Handlebars syntax to create custom tooltips. Available variables are based on your tooltip contents selection above.');
    return (_jsxs("div", { children: [_jsx(ControlHeader, { name: name, label: _jsxs(_Fragment, { children: [label || t('Customize tooltips template'), _jsx(InfoTooltip, { iconStyle: { marginLeft: theme.sizeUnit }, tooltip: tooltipContent })] }) }), _jsx(TooltipTemplateEditor, { value: value, onChange: handleTemplateChange, name: name })] }));
}
export default TooltipTemplateControl;
//# sourceMappingURL=TooltipTemplateControl.js.map