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
import { getTimeFormatterForGranularity, t, } from '@superset-ui/core';
import { GenericDataType } from '@apache-superset/core/api/core';
import { useCallback, useEffect, useState, useMemo } from 'react';
import { isEqual } from 'lodash';
import AgGridDataTable from './AgGridTable';
import { updateTableOwnState } from './utils/externalAPIs';
import TimeComparisonVisibility from './AgGridTable/components/TimeComparisonVisibility';
import { useColDefs } from './utils/useColDefs';
import { getCrossFilterDataMask } from './utils/getCrossFilterDataMask';
import { StyledChartContainer } from './styles';
const getGridHeight = (height, includeSearch) => {
    let calculatedGridHeight = height;
    if (includeSearch) {
        calculatedGridHeight -= 16;
    }
    return calculatedGridHeight - 80;
};
export default function TableChart(props) {
    const { height, columns, data, includeSearch, allowRearrangeColumns, pageSize, serverPagination, rowCount, setDataMask, serverPaginationData, slice_id, percentMetrics, hasServerPageLengthChanged, serverPageLength, emitCrossFilters, filters, timeGrain, isRawRecords, alignPositiveNegative, showCellBars, isUsingTimeComparison, colorPositiveNegative, totals, showTotals, columnColorFormatters, basicColorFormatters, width, } = props;
    const [searchOptions, setSearchOptions] = useState([]);
    useEffect(() => {
        const options = columns
            .filter(col => col?.dataType === GenericDataType.String)
            .map(column => ({
            value: column.key,
            label: column.label,
        }));
        if (!isEqual(options, searchOptions)) {
            setSearchOptions(options || []);
        }
    }, [columns]);
    const comparisonColumns = [
        { key: 'all', label: t('Display all') },
        { key: '#', label: '#' },
        { key: '△', label: '△' },
        { key: '%', label: '%' },
    ];
    const [selectedComparisonColumns, setSelectedComparisonColumns] = useState([
        comparisonColumns?.[0]?.key,
    ]);
    const filteredColumns = useMemo(() => {
        if (!isUsingTimeComparison) {
            return columns;
        }
        if (selectedComparisonColumns.length === 0 ||
            selectedComparisonColumns.includes('all')) {
            return columns?.filter(col => col?.config?.visible !== false);
        }
        return columns
            .filter(col => !col.originalLabel ||
            (col?.label || '').includes('Main') ||
            selectedComparisonColumns.includes(col.label))
            .filter(col => col?.config?.visible !== false);
    }, [columns, selectedComparisonColumns]);
    const colDefs = useColDefs({
        columns: isUsingTimeComparison
            ? filteredColumns
            : columns,
        data,
        serverPagination,
        isRawRecords,
        defaultAlignPN: alignPositiveNegative,
        showCellBars,
        colorPositiveNegative,
        totals,
        columnColorFormatters,
        allowRearrangeColumns,
        basicColorFormatters,
        isUsingTimeComparison,
        emitCrossFilters,
        alignPositiveNegative,
        slice_id,
    });
    const gridHeight = getGridHeight(height, includeSearch);
    const isActiveFilterValue = useCallback(function isActiveFilterValue(key, val) {
        return !!filters && filters[key]?.includes(val);
    }, [filters]);
    const timestampFormatter = useCallback(value => getTimeFormatterForGranularity(timeGrain)(value), [timeGrain]);
    const toggleFilter = useCallback((event) => {
        if (emitCrossFilters &&
            event.column &&
            !(event.column.getColDef().context?.isMetric ||
                event.column.getColDef().context?.isPercentMetric)) {
            const crossFilterProps = {
                key: event.column.getColId(),
                value: event.value,
                filters,
                timeGrain,
                isActiveFilterValue,
                timestampFormatter,
            };
            setDataMask(getCrossFilterDataMask(crossFilterProps).dataMask);
        }
    }, [emitCrossFilters, setDataMask, filters, timeGrain]);
    const handleServerPaginationChange = useCallback((pageNumber, pageSize) => {
        const modifiedOwnState = {
            ...serverPaginationData,
            currentPage: pageNumber,
            pageSize,
        };
        updateTableOwnState(setDataMask, modifiedOwnState);
    }, [setDataMask]);
    const handlePageSizeChange = useCallback((pageSize) => {
        const modifiedOwnState = {
            ...serverPaginationData,
            currentPage: 0,
            pageSize,
        };
        updateTableOwnState(setDataMask, modifiedOwnState);
    }, [setDataMask]);
    const handleChangeSearchCol = (searchCol) => {
        if (!isEqual(searchCol, serverPaginationData?.searchColumn)) {
            const modifiedOwnState = {
                ...(serverPaginationData || {}),
                searchColumn: searchCol,
                searchText: '',
            };
            updateTableOwnState(setDataMask, modifiedOwnState);
        }
    };
    const handleSearch = useCallback((searchText) => {
        const modifiedOwnState = {
            ...(serverPaginationData || {}),
            searchColumn: serverPaginationData?.searchColumn || searchOptions[0]?.value,
            searchText,
            currentPage: 0, // Reset to first page when searching
        };
        updateTableOwnState(setDataMask, modifiedOwnState);
    }, [setDataMask, searchOptions]);
    const handleSortByChange = useCallback((sortBy) => {
        if (!serverPagination)
            return;
        const modifiedOwnState = {
            ...serverPaginationData,
            sortBy,
        };
        updateTableOwnState(setDataMask, modifiedOwnState);
    }, [setDataMask, serverPagination]);
    const renderTimeComparisonVisibility = () => (_jsx(TimeComparisonVisibility, { comparisonColumns: comparisonColumns, selectedComparisonColumns: selectedComparisonColumns, onSelectionChange: setSelectedComparisonColumns }));
    return (_jsx(StyledChartContainer, { height: height, children: _jsx(AgGridDataTable, { gridHeight: gridHeight, data: data || [], colDefsFromProps: colDefs, includeSearch: !!includeSearch, allowRearrangeColumns: !!allowRearrangeColumns, pagination: !!pageSize && !serverPagination, pageSize: pageSize || 0, serverPagination: serverPagination, rowCount: rowCount, onServerPaginationChange: handleServerPaginationChange, onServerPageSizeChange: handlePageSizeChange, serverPaginationData: serverPaginationData, searchOptions: searchOptions, onSearchColChange: handleChangeSearchCol, onSearchChange: handleSearch, onSortChange: handleSortByChange, id: slice_id, handleCrossFilter: toggleFilter, percentMetrics: percentMetrics, serverPageLength: serverPageLength, hasServerPageLengthChanged: hasServerPageLengthChanged, isActiveFilterValue: isActiveFilterValue, renderTimeComparisonDropdown: isUsingTimeComparison ? renderTimeComparisonVisibility : () => null, cleanedTotals: totals || {}, showTotals: showTotals, width: width }) }));
}
//# sourceMappingURL=AgGridTableChart.js.map