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
import { memo, useRef, useEffect, } from 'react';
import { Input, Space } from '@superset-ui/core/components';
import useAsyncState from '../utils/useAsyncState';
const isSearchFocused = new Map();
function DefaultSearchInput({ count, value, onChange, onBlur, inputRef, }) {
    return (_jsxs(Space, { direction: "horizontal", size: 4, className: "dt-global-filter", children: ["Search", _jsx(Input, { size: "small", ref: inputRef, placeholder: `${count} records...`, value: value, onChange: onChange, onBlur: onBlur, className: "form-control input-sm" })] }));
}
export default memo(function GlobalFilter({ preGlobalFilteredRows, filterValue = '', searchInput, setGlobalFilter, id = '', serverPagination, rowCount, }) {
    const count = serverPagination ? rowCount : preGlobalFilteredRows.length;
    const inputRef = useRef(null);
    const [value, setValue] = useAsyncState(filterValue, (newValue) => {
        setGlobalFilter(newValue || undefined);
    }, 200);
    // Preserve focus during server-side filtering to maintain a better user experience
    useEffect(() => {
        if (serverPagination &&
            isSearchFocused.get(id) &&
            document.activeElement !== inputRef.current) {
            inputRef.current?.focus();
        }
    }, [value, serverPagination]);
    const handleChange = (e) => {
        const target = e.target;
        e.preventDefault();
        isSearchFocused.set(id, true);
        setValue(target.value);
    };
    const handleBlur = () => {
        isSearchFocused.set(id, false);
    };
    const SearchInput = searchInput || DefaultSearchInput;
    return (_jsx(SearchInput, { count: count, value: value, inputRef: inputRef, onChange: handleChange, onBlur: handleBlur }));
});
//# sourceMappingURL=GlobalFilter.js.map