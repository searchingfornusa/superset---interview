import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * License); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * AS IS BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { useState, useEffect, useRef } from 'react';
import { Table as AntTable } from 'antd';
import { t, useTheme, logging, styled } from '@superset-ui/core';
import { Loading } from '@superset-ui/core/components';
import InteractiveTableUtils from './utils/InteractiveTableUtils';
import VirtualTable from './VirtualTable';
export const SUPERSET_TABLE_COLUMN = 'superset/table-column';
export var SelectionType;
(function (SelectionType) {
    SelectionType["Disabled"] = "disabled";
    SelectionType["Single"] = "single";
    SelectionType["Multi"] = "multi";
})(SelectionType || (SelectionType = {}));
export var ETableAction;
(function (ETableAction) {
    ETableAction["Paginate"] = "paginate";
    ETableAction["Sort"] = "sort";
    ETableAction["Filter"] = "filter";
})(ETableAction || (ETableAction = {}));
export var TableSize;
(function (TableSize) {
    TableSize["Small"] = "small";
    TableSize["Middle"] = "middle";
    TableSize["Large"] = "large";
})(TableSize || (TableSize = {}));
const defaultRowSelection = [];
const PAGINATION_HEIGHT = 40;
const HEADER_HEIGHT = 68;
const StyledTable = styled(AntTable)(({ theme, height }) => `
    color: ${theme.colorText};
    .ant-table-body {
      overflow: auto;
      height: ${height ? `${height}px` : undefined};
    }

    .ant-spin-nested-loading .ant-spin .ant-spin-dot {
      width: ${theme.sizeXXL}px;
      height: unset;
    }

   td.ant-table-cell {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    td.ant-table-cell.no-ellipsis {
      text-overflow: unset;
    }

    .ant-table-tbody > tr > td {
      white-space: nowrap;
      overflow: hidden;
    }

    .ant-table.ant-table-small {
      font-size: ${theme.fontSizeSM}px;
    }
  `);
const StyledVirtualTable = styled(VirtualTable)(({ theme }) => `
  .virtual-table .ant-table-container:before,
  .virtual-table .ant-table-container:after {
    display: none;
  }
  .virtual-table-cell {
    box-sizing: border-box;
    padding: ${theme.sizeUnit * 4}px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`);
const defaultLocale = {
    filterTitle: t('Filter menu'),
    filterConfirm: t('OK'),
    filterReset: t('Reset'),
    filterEmptyText: t('No filters'),
    filterCheckall: t('Select all items'),
    filterSearchPlaceholder: t('Search in filters'),
    emptyText: t('No data'),
    selectAll: t('Select current page'),
    selectInvert: t('Invert current page'),
    selectNone: t('Clear all data'),
    selectionAll: t('Select all data'),
    sortTitle: t('Sort'),
    expand: t('Expand row'),
    collapse: t('Collapse row'),
    triggerDesc: t('Click to sort descending'),
    triggerAsc: t('Click to sort ascending'),
    cancelSort: t('Click to cancel sorting'),
};
const selectionMap = {
    [SelectionType.Multi]: 'checkbox',
    [SelectionType.Single]: 'radio',
    [SelectionType.Disabled]: null,
};
const noop = () => { };
export function Table(props) {
    const { data, bordered, columns, selectedRows = defaultRowSelection, handleRowSelection, size = TableSize.Small, selectionType = SelectionType.Disabled, sticky = true, loading = false, resizable = false, reorderable = false, usePagination = true, defaultPageSize = 15, pageSizeOptions = ['5', '15', '25', '50', '100'], hideData = false, locale, height, virtualize = false, onChange = noop, recordCount, onRow, allowHTML = false, childrenColumnName, ...rest } = props;
    const wrapperRef = useRef(null);
    const [derivedColumns, setDerivedColumns] = useState(columns);
    const [pageSize, setPageSize] = useState(defaultPageSize);
    const [mergedLocale, setMergedLocale] = useState({ ...defaultLocale });
    const [selectedRowKeys, setSelectedRowKeys] = useState(selectedRows);
    const interactiveTableUtils = useRef(null);
    const onSelectChange = (newSelectedRowKeys) => {
        setSelectedRowKeys(newSelectedRowKeys);
        handleRowSelection?.(newSelectedRowKeys);
    };
    const selectionTypeValue = selectionMap[selectionType];
    const rowSelection = {
        type: selectionMap[selectionType],
        selectedRowKeys,
        onChange: onSelectChange,
    };
    // Log use of experimental features
    useEffect(() => {
        if (reorderable === true) {
            logging.warn('EXPERIMENTAL FEATURE ENABLED: The "reorderable" prop of Table is experimental and NOT recommended for use in production deployments.');
        }
        if (resizable === true) {
            logging.warn('EXPERIMENTAL FEATURE ENABLED: The "resizable" prop of Table is experimental and NOT recommended for use in production deployments.');
        }
    }, [reorderable, resizable]);
    useEffect(() => {
        let updatedLocale;
        if (locale) {
            // This spread allows for locale to only contain a subset of locale overrides on props
            updatedLocale = { ...defaultLocale, ...locale };
        }
        else {
            updatedLocale = { ...defaultLocale };
        }
        setMergedLocale(updatedLocale);
    }, [locale]);
    useEffect(() => setDerivedColumns(columns), [columns]);
    useEffect(() => {
        if (interactiveTableUtils.current) {
            interactiveTableUtils.current?.clearListeners();
        }
        const table = wrapperRef.current?.getElementsByTagName('table')[0];
        if (table) {
            interactiveTableUtils.current = new InteractiveTableUtils(table, derivedColumns, setDerivedColumns);
            if (reorderable) {
                interactiveTableUtils?.current?.initializeDragDropColumns(reorderable, table);
            }
            if (resizable) {
                interactiveTableUtils?.current?.initializeResizableColumns(resizable, table);
            }
        }
        return () => {
            interactiveTableUtils?.current?.clearListeners?.();
        };
        /**
         * We DO NOT want this effect to trigger when derivedColumns changes as it will break functionality
         * The exclusion from the effect dependencies is intentional and should not be modified
         */
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [wrapperRef, reorderable, resizable, virtualize, interactiveTableUtils]);
    const theme = useTheme();
    const paginationSettings = usePagination
        ? {
            hideOnSinglePage: true,
            pageSize,
            pageSizeOptions,
            onShowSizeChange: (page, size) => setPageSize(size),
        }
        : false;
    /**
     * When recordCount is provided it lets the user of Table control total number of pages
     * independent from data.length.  This allows the parent component do things like server side paging
     * where the user can be shown the total mount of data they can page through, but the component can provide
     * data one page at a time, and respond to the onPageChange event to fetch and set new data
     */
    if (paginationSettings && recordCount) {
        paginationSettings.total = recordCount;
    }
    let bodyHeight = height;
    if (bodyHeight) {
        bodyHeight -= HEADER_HEIGHT;
        const hasPagination = usePagination && recordCount && recordCount > pageSize;
        if (hasPagination) {
            bodyHeight -= PAGINATION_HEIGHT;
        }
    }
    const sharedProps = {
        loading: { spinning: loading ?? false, indicator: _jsx(Loading, {}) },
        hasData: hideData ? false : data,
        columns: derivedColumns,
        dataSource: hideData ? undefined : data,
        size,
        pagination: paginationSettings,
        locale: mergedLocale,
        showSorterTooltip: false,
        onChange,
        onRow,
        theme,
        height: bodyHeight,
        bordered,
        expandable: {
            childrenColumnName,
        },
    };
    return (_jsxs("div", { ref: wrapperRef, children: [!virtualize && (_jsx(StyledTable, { ...sharedProps, rowSelection: selectionTypeValue !== null ? rowSelection : undefined, sticky: sticky, ...rest })), virtualize && (_jsx(StyledVirtualTable, { ...sharedProps, scroll: {
                    y: 300,
                    x: '100vw',
                    // To avoid jest failure by scrollTo
                    ...(process.env.WEBPACK_MODE === 'test' && {
                        scrollToFirstRowOnChange: false,
                    }),
                }, allowHTML: allowHTML, ...rest }))] }));
}
export default Table;
//# sourceMappingURL=index.js.map