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
import { memo } from 'react';
import { css, t } from '@superset-ui/core';
import { formatSelectOptions } from '@superset-ui/chart-controls';
import { RawAntdSelect } from '@superset-ui/core/components';
function DefaultSelectRenderer({ current, options, onChange, }) {
    const { Option } = RawAntdSelect;
    return (_jsxs("span", { className: "dt-select-page-size form-inline", children: [t('Show'), ' ', _jsx(RawAntdSelect, { value: current, onChange: value => onChange(value), size: "small", css: theme => css `
          width: ${theme.sizeUnit * 18}px;
        `, children: options.map(option => {
                    const [size, text] = Array.isArray(option)
                        ? option
                        : [option, option];
                    const sizeLabel = size === 0 ? t('all') : size;
                    return (_jsx(Option, { value: Number(size), "aria-label": t('Show %s entries', sizeLabel), children: text }, size));
                }) }), ' ', t('entries')] }));
}
function getOptionValue(x) {
    return Array.isArray(x) ? x[0] : x;
}
export default memo(function SelectPageSize({ total, options: sizeOptions, current: currentSize, selectRenderer, onChange, }) {
    const sizeOptionValues = sizeOptions.map(getOptionValue);
    let options = [...sizeOptions];
    // insert current size to list
    if (currentSize !== undefined &&
        (currentSize !== total || !sizeOptionValues.includes(0)) &&
        !sizeOptionValues.includes(currentSize)) {
        options = [...sizeOptions];
        options.splice(sizeOptionValues.findIndex(x => x > currentSize), 0, formatSelectOptions([currentSize])[0]);
    }
    const current = currentSize === undefined ? sizeOptionValues[0] : currentSize;
    const SelectRenderer = selectRenderer || DefaultSelectRenderer;
    return (_jsx(SelectRenderer, { current: current, options: options, onChange: onChange }));
});
//# sourceMappingURL=SelectPageSize.js.map