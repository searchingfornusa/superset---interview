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
import { RawAntdSelect as AntdSelect, } from '@superset-ui/core/components';
export const { Option } = AntdSelect;
/**
 * AntD select with creatable options.
 */
export default function Select({ creatable, onSearch, popupMatchSelectWidth = false, minWidth = '100%', showSearch: showSearch_ = true, onChange, options, children, value, ...props }) {
    const [searchValue, setSearchValue] = useState();
    // force show search if creatable
    const showSearch = showSearch_ || creatable;
    const handleSearch = showSearch
        ? (input) => {
            if (creatable) {
                setSearchValue(input);
            }
            if (onSearch) {
                onSearch(input);
            }
        }
        : undefined;
    const optionsHasSearchValue = options?.some(([val]) => val === searchValue);
    const optionsHasValue = options?.some(([val]) => val === value);
    const handleChange = showSearch
        ? (val, opt) => {
            // reset input value once selected
            setSearchValue('');
            if (onChange) {
                onChange(val, opt);
            }
        }
        : onChange;
    return (_jsxs(AntdSelect, { popupMatchSelectWidth: popupMatchSelectWidth, showSearch: showSearch, onSearch: handleSearch, onChange: handleChange, value: value, ...props, css: {
            minWidth,
        }, children: [options?.map(([val, label]) => (_jsx(Option, { value: val, children: label }))), children, value && !optionsHasValue && (_jsx(Option, { value: value, children: value }, value)), searchValue && !optionsHasSearchValue && (_jsx(Option, { value: searchValue, children: searchValue }, searchValue))] }));
}
Select.Option = Option;
//# sourceMappingURL=Select.js.map