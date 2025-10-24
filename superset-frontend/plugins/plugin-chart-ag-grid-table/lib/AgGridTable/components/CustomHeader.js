import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable theme-colors/no-literal-colors */
/*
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
import { useRef, useState } from 'react';
import { t } from '@superset-ui/core';
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import FilterIcon from './Filter';
import KebabMenu from './KebabMenu';
import CustomPopover from './CustomPopover';
import { Container, FilterIconWrapper, HeaderContainer, HeaderLabel, MenuContainer, SortIconWrapper, } from '../../styles';
const getSortIcon = (sortState, colId) => {
    if (!sortState?.length || !colId)
        return null;
    const { colId: currentCol, sort } = sortState[0];
    if (currentCol === colId) {
        return sort === 'asc' ? (_jsx(ArrowUpOutlined, {})) : sort === 'desc' ? (_jsx(ArrowDownOutlined, {})) : null;
    }
    return null;
};
const CustomHeader = ({ displayName, enableSorting, setSort, context, column, api, }) => {
    const { initialSortState, onColumnHeaderClicked } = context;
    const colId = column?.getColId();
    const colDef = column?.getColDef();
    const userColDef = column.getUserProvidedColDef();
    const isPercentMetric = colDef?.context?.isPercentMetric;
    const [isFilterVisible, setFilterVisible] = useState(false);
    const [isMenuVisible, setMenuVisible] = useState(false);
    const filterRef = useRef(null);
    const isFilterActive = column?.isFilterActive();
    const currentSort = initialSortState?.[0];
    const isMain = userColDef?.isMain;
    const isTimeComparison = !isMain && userColDef?.timeComparisonKey;
    const sortKey = isMain ? colId.replace('Main', '').trim() : colId;
    // Sorting logic
    const clearSort = () => {
        onColumnHeaderClicked({ column: { colId: sortKey, sort: null } });
        setSort(null, false);
    };
    const applySort = (direction) => {
        onColumnHeaderClicked({ column: { colId: sortKey, sort: direction } });
        setSort(direction, false);
    };
    const getNextSortDirection = () => {
        if (currentSort?.colId !== colId)
            return 'asc';
        if (currentSort?.sort === 'asc')
            return 'desc';
        return null;
    };
    const toggleSort = () => {
        if (!enableSorting || isTimeComparison)
            return;
        const next = getNextSortDirection();
        if (next)
            applySort(next);
        else
            clearSort();
    };
    const handleFilterClick = async (e) => {
        e.stopPropagation();
        setFilterVisible(!isFilterVisible);
        const filterInstance = await api.getColumnFilterInstance(column);
        const filterEl = filterInstance?.eGui;
        if (filterEl && filterRef.current) {
            filterRef.current.innerHTML = '';
            filterRef.current.appendChild(filterEl);
        }
    };
    const handleMenuClick = (e) => {
        e.stopPropagation();
        setMenuVisible(!isMenuVisible);
    };
    const isCurrentColSorted = currentSort?.colId === colId;
    const currentDirection = isCurrentColSorted ? currentSort?.sort : null;
    const shouldShowAsc = !isTimeComparison && (!currentDirection || currentDirection === 'desc');
    const shouldShowDesc = !isTimeComparison && (!currentDirection || currentDirection === 'asc');
    const menuContent = (_jsxs(MenuContainer, { children: [shouldShowAsc && (_jsxs("div", { onClick: () => applySort('asc'), className: "menu-item", children: [_jsx(ArrowUpOutlined, {}), " ", t('Sort Ascending')] })), shouldShowDesc && (_jsxs("div", { onClick: () => applySort('desc'), className: "menu-item", children: [_jsx(ArrowDownOutlined, {}), " ", t('Sort Descending')] })), currentSort && currentSort?.colId === colId && (_jsxs("div", { onClick: clearSort, className: "menu-item", children: [_jsx("span", { style: { fontSize: 16 }, children: "\u21BB" }), " ", t('Clear Sort')] }))] }));
    return (_jsxs(Container, { children: [_jsxs(HeaderContainer, { onClick: toggleSort, className: "custom-header", children: [_jsx(HeaderLabel, { children: displayName }), _jsx(SortIconWrapper, { children: getSortIcon(initialSortState, colId) })] }), _jsx(CustomPopover, { content: _jsx("div", { ref: filterRef }), isOpen: isFilterVisible, onClose: () => setFilterVisible(false), children: _jsx(FilterIconWrapper, { className: "header-filter", onClick: handleFilterClick, isFilterActive: isFilterActive, children: _jsx(FilterIcon, {}) }) }), !isPercentMetric && !isTimeComparison && (_jsx(CustomPopover, { content: menuContent, isOpen: isMenuVisible, onClose: () => setMenuVisible(false), children: _jsx("div", { className: "three-dots-menu", onClick: handleMenuClick, children: _jsx(KebabMenu, {}) }) }))] }));
};
export default CustomHeader;
//# sourceMappingURL=CustomHeader.js.map