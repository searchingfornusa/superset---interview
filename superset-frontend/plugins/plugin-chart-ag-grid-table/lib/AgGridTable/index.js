import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
/* eslint-disable camelcase */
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
import { useCallback, useMemo, useRef, memo, useState, useEffect, } from 'react';
import { ThemedAgGridReact } from '@superset-ui/core/components';
import { AllCommunityModule, ClientSideRowModelModule, ModuleRegistry, } from '@superset-ui/core/components/ThemedAgGridReact';
import { t } from '@superset-ui/core';
import { SearchOutlined } from '@ant-design/icons';
import { debounce, isEqual } from 'lodash';
import Pagination from './components/Pagination';
import SearchSelectDropdown from './components/SearchSelectDropdown';
import getInitialSortState, { shouldSort } from '../utils/getInitialSortState';
import { PAGE_SIZE_OPTIONS } from '../consts';
ModuleRegistry.registerModules([AllCommunityModule, ClientSideRowModelModule]);
const isSearchFocused = new Map();
const AgGridDataTable = memo(({ gridHeight, data = [], colDefsFromProps, includeSearch, allowRearrangeColumns, pagination, pageSize, serverPagination, rowCount, onServerPaginationChange, serverPaginationData, onServerPageSizeChange, searchOptions, onSearchColChange, onSearchChange, onSortChange, id, percentMetrics, serverPageLength, hasServerPageLengthChanged, handleCrossFilter, isActiveFilterValue, renderTimeComparisonDropdown, cleanedTotals, showTotals, width, }) => {
    const gridRef = useRef(null);
    const inputRef = useRef(null);
    const rowData = useMemo(() => data, [data]);
    const containerRef = useRef(null);
    const searchId = `search-${id}`;
    const gridInitialState = {
        ...(serverPagination && {
            sort: {
                sortModel: getInitialSortState(serverPaginationData?.sortBy || []),
            },
        }),
    };
    const defaultColDef = useMemo(() => ({
        filter: true,
        sortable: true,
        resizable: true,
        minWidth: 100,
    }), []);
    // Memoize container style
    const containerStyles = useMemo(() => ({
        height: gridHeight,
        width,
    }), [gridHeight, width]);
    const [quickFilterText, setQuickFilterText] = useState();
    const [searchValue, setSearchValue] = useState(serverPaginationData?.searchText || '');
    const debouncedSearch = useMemo(() => debounce((value) => {
        onSearchChange(value);
    }, 500), [onSearchChange]);
    useEffect(() => 
    // Cleanup debounced search
    () => {
        debouncedSearch.cancel();
    }, [debouncedSearch]);
    useEffect(() => {
        if (serverPagination &&
            isSearchFocused.get(searchId) &&
            document.activeElement !== inputRef.current) {
            inputRef.current?.focus();
        }
    }, [searchValue, serverPagination, searchId]);
    const handleSearchFocus = useCallback(() => {
        isSearchFocused.set(searchId, true);
    }, [searchId]);
    const handleSearchBlur = useCallback(() => {
        isSearchFocused.set(searchId, false);
    }, [searchId]);
    const onFilterTextBoxChanged = useCallback(({ target: { value } }) => {
        if (serverPagination) {
            setSearchValue(value);
            debouncedSearch(value);
        }
        else {
            setQuickFilterText(value);
        }
    }, [serverPagination, debouncedSearch, searchId]);
    const handleColSort = (colId, sortDir) => {
        const isSortable = shouldSort({
            colId,
            sortDir,
            percentMetrics,
            serverPagination: !!serverPagination,
            gridInitialState,
        });
        if (!isSortable)
            return;
        if (sortDir == null) {
            onSortChange([]);
            return;
        }
        onSortChange([
            {
                id: colId,
                key: colId,
                desc: sortDir === 'desc',
            },
        ]);
    };
    const handleColumnHeaderClick = useCallback(params => {
        const colId = params?.column?.colId;
        const sortDir = params?.column?.sort;
        handleColSort(colId, sortDir);
    }, [serverPagination, gridInitialState, percentMetrics, onSortChange]);
    useEffect(() => {
        if (hasServerPageLengthChanged &&
            serverPaginationData?.pageSize &&
            !isEqual(serverPaginationData?.pageSize, serverPageLength)) {
            // Explore editor handling
            // if user updates server page length from control panel &
            // if server page length & ownState pageSize are not equal
            // they must be resynced
            onServerPageSizeChange(serverPageLength);
        }
    }, [hasServerPageLengthChanged]);
    useEffect(() => {
        if (gridRef.current?.api) {
            gridRef.current.api.sizeColumnsToFit();
        }
    }, [width]);
    const onGridReady = (params) => {
        // This will make columns fill the grid width
        params.api.sizeColumnsToFit();
    };
    return (_jsxs("div", { style: containerStyles, ref: containerRef, children: [_jsxs("div", { className: "dropdown-controls-container", children: [renderTimeComparisonDropdown && (_jsx("div", { className: "time-comparison-dropdown", children: renderTimeComparisonDropdown() })), includeSearch && (_jsxs("div", { className: "search-container", children: [serverPagination && (_jsxs("div", { className: "search-by-text-container", children: [_jsx("span", { className: "search-by-text", children: " Search by :" }), _jsx(SearchSelectDropdown, { onChange: onSearchColChange, searchOptions: searchOptions, value: serverPaginationData?.searchColumn || '' })] })), _jsx("div", { className: "input-wrapper", children: _jsxs("div", { className: "input-container", children: [_jsx(SearchOutlined, {}), _jsx("input", { ref: inputRef, value: serverPagination ? searchValue : quickFilterText || '', type: "text", id: "filter-text-box", placeholder: "Search", onInput: onFilterTextBoxChanged, onFocus: handleSearchFocus, onBlur: handleSearchBlur })] }) })] }))] }), _jsx(ThemedAgGridReact, { ref: gridRef, onGridReady: onGridReady, className: "ag-container", rowData: rowData, headerHeight: 36, rowHeight: 30, columnDefs: colDefsFromProps, defaultColDef: defaultColDef, onColumnGroupOpened: params => params.api.sizeColumnsToFit(), rowSelection: "multiple", animateRows: true, onCellClicked: handleCrossFilter, initialState: gridInitialState, suppressAggFuncInHeader: true, enableCellTextSelection: true, quickFilterText: serverPagination ? '' : quickFilterText, suppressMovableColumns: !allowRearrangeColumns, pagination: pagination, paginationPageSize: pageSize, paginationPageSizeSelector: PAGE_SIZE_OPTIONS, suppressDragLeaveHidesColumns: true, pinnedBottomRowData: showTotals ? [cleanedTotals] : undefined, localeText: {
                    // Pagination controls
                    next: t('Next'),
                    previous: t('Previous'),
                    page: t('Page'),
                    more: t('More'),
                    to: t('to'),
                    of: t('of'),
                    first: t('First'),
                    last: t('Last'),
                    loadingOoo: t('Loading...'),
                    // Set Filter
                    selectAll: t('Select All'),
                    searchOoo: t('Search...'),
                    blanks: t('Blanks'),
                    // Filter operations
                    filterOoo: t('Filter'),
                    applyFilter: t('Apply Filter'),
                    equals: t('Equals'),
                    notEqual: t('Not Equal'),
                    lessThan: t('Less Than'),
                    greaterThan: t('Greater Than'),
                    lessThanOrEqual: t('Less Than or Equal'),
                    greaterThanOrEqual: t('Greater Than or Equal'),
                    inRange: t('In Range'),
                    contains: t('Contains'),
                    notContains: t('Not Contains'),
                    startsWith: t('Starts With'),
                    endsWith: t('Ends With'),
                    // Logical conditions
                    andCondition: t('AND'),
                    orCondition: t('OR'),
                    // Panel and group labels
                    group: t('Group'),
                    columns: t('Columns'),
                    filters: t('Filters'),
                    valueColumns: t('Value Columns'),
                    pivotMode: t('Pivot Mode'),
                    groups: t('Groups'),
                    values: t('Values'),
                    pivots: t('Pivots'),
                    toolPanelButton: t('Tool Panel'),
                    // Enterprise menu items
                    pinColumn: t('Pin Column'),
                    valueAggregation: t('Value Aggregation'),
                    autosizeThiscolumn: t('Autosize This Column'),
                    autosizeAllColumns: t('Autosize All Columns'),
                    groupBy: t('Group By'),
                    ungroupBy: t('Ungroup By'),
                    resetColumns: t('Reset Columns'),
                    expandAll: t('Expand All'),
                    collapseAll: t('Collapse All'),
                    toolPanel: t('Tool Panel'),
                    export: t('Export'),
                    csvExport: t('CSV Export'),
                    excelExport: t('Excel Export'),
                    excelXmlExport: t('Excel XML Export'),
                    // Aggregation functions
                    sum: t('Sum'),
                    min: t('Min'),
                    max: t('Max'),
                    none: t('None'),
                    count: t('Count'),
                    average: t('Average'),
                    // Standard menu items
                    copy: t('Copy'),
                    copyWithHeaders: t('Copy with Headers'),
                    paste: t('Paste'),
                    // Column menu and sorting
                    sortAscending: t('Sort Ascending'),
                    sortDescending: t('Sort Descending'),
                    sortUnSort: t('Clear Sort'),
                }, context: {
                    onColumnHeaderClicked: handleColumnHeaderClick,
                    initialSortState: getInitialSortState(serverPaginationData?.sortBy || []),
                    isActiveFilterValue,
                } }), serverPagination && (_jsx(Pagination, { currentPage: serverPaginationData?.currentPage || 0, pageSize: hasServerPageLengthChanged
                    ? serverPageLength
                    : serverPaginationData?.pageSize || 10, totalRows: rowCount || 0, pageSizeOptions: [10, 20, 50, 100, 200], onServerPaginationChange: onServerPaginationChange, onServerPageSizeChange: onServerPageSizeChange, sliceId: id }))] }));
});
AgGridDataTable.displayName = 'AgGridDataTable';
export default memo(AgGridDataTable);
//# sourceMappingURL=index.js.map