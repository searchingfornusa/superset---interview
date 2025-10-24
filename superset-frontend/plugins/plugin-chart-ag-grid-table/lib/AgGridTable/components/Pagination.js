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
/* eslint-disable theme-colors/no-literal-colors */
import { t } from '@superset-ui/core';
import { VerticalLeftOutlined, VerticalRightOutlined, LeftOutlined, RightOutlined, } from '@ant-design/icons';
import { Select } from '@superset-ui/core/components';
import { PaginationContainer, SelectWrapper, PageInfo, PageCount, PageButton, ButtonGroup, } from '../../styles';
const Pagination = ({ currentPage = 0, pageSize = 10, totalRows = 0, pageSizeOptions = [10, 20, 50, 100, 200], onServerPaginationChange = () => { }, onServerPageSizeChange = () => { }, sliceId, }) => {
    const totalPages = Math.ceil(totalRows / pageSize);
    const startRow = currentPage * pageSize + 1;
    const endRow = Math.min((currentPage + 1) * pageSize, totalRows);
    const handleNextPage = (disabled) => () => {
        if (disabled)
            return;
        onServerPaginationChange(currentPage + 1, pageSize);
    };
    const handlePrevPage = (disabled) => () => {
        if (disabled)
            return;
        onServerPaginationChange(currentPage - 1, pageSize);
    };
    const handleNavigateToFirstPage = (disabled) => () => {
        if (disabled)
            return;
        onServerPaginationChange(0, pageSize);
    };
    const handleNavigateToLastPage = (disabled) => () => {
        if (disabled)
            return;
        onServerPaginationChange(totalPages - 1, pageSize);
    };
    const selectOptions = pageSizeOptions.map(size => ({
        value: size,
        label: size,
    }));
    return (_jsxs(PaginationContainer, { children: [_jsx("span", { children: t('Page Size:') }), _jsx(SelectWrapper, { children: _jsx(Select, { value: `${pageSize}`, options: selectOptions, onChange: (value) => {
                        onServerPageSizeChange(Number(value));
                    }, getPopupContainer: () => document.getElementById(`chart-id-${sliceId}`) }) }), _jsxs(PageInfo, { children: [_jsx("span", { children: startRow }), " ", t('to'), " ", _jsx("span", { children: endRow }), " ", t('of'), ' ', _jsx("span", { children: totalRows })] }), _jsxs(ButtonGroup, { children: [_jsx(PageButton, { onClick: handleNavigateToFirstPage(currentPage === 0), disabled: currentPage === 0, children: _jsx(VerticalRightOutlined, {}) }), _jsx(PageButton, { onClick: handlePrevPage(currentPage === 0), disabled: currentPage === 0, children: _jsx(LeftOutlined, {}) }), _jsxs(PageCount, { children: [t('Page'), " ", _jsx("span", { children: currentPage + 1 }), " ", t('of'), ' ', _jsx("span", { children: totalPages })] }), _jsx(PageButton, { onClick: handleNextPage(!!(currentPage >= totalPages - 1)), disabled: currentPage >= totalPages - 1, children: _jsx(RightOutlined, {}) }), _jsx(PageButton, { onClick: handleNavigateToLastPage(!!(currentPage >= totalPages - 1)), disabled: currentPage >= totalPages - 1, children: _jsx(VerticalLeftOutlined, {}) })] })] }));
};
export default Pagination;
//# sourceMappingURL=Pagination.js.map