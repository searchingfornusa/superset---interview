import { useCallback, useMemo } from 'react';
import { GenericDataType } from '@apache-superset/core/api/core';
import { extent as d3Extent, max as d3Max } from 'd3-array';
import getCellClass from './getCellClass';
import filterValueGetter from './filterValueGetter';
import dateFilterComparator from './dateFilterComparator';
import { getAggFunc } from './getAggFunc';
import { TextCellRenderer } from '../renderers/TextCellRenderer';
import { NumericCellRenderer } from '../renderers/NumericCellRenderer';
import CustomHeader from '../AgGridTable/components/CustomHeader';
import { valueFormatter, valueGetter } from './formatValue';
import getCellStyle from './getCellStyle';
function getValueRange(key, alignPositiveNegative, data) {
    if (typeof data?.[0]?.[key] === 'number') {
        const nums = data.map(row => row[key]);
        return (alignPositiveNegative ? [0, d3Max(nums.map(Math.abs))] : d3Extent(nums));
    }
    return null;
}
const getCellDataType = (col) => {
    switch (col.dataType) {
        case GenericDataType.Numeric:
            return 'number';
        case GenericDataType.Temporal:
            return 'date';
        case GenericDataType.Boolean:
            return 'boolean';
        default:
            return 'text';
    }
};
const getFilterType = (col) => {
    switch (col.dataType) {
        case GenericDataType.Numeric:
            return 'agNumberColumnFilter';
        case GenericDataType.String:
            return 'agTextColumnFilter';
        case GenericDataType.Temporal:
            return 'agDateColumnFilter';
        default:
            return true;
    }
};
function getHeaderLabel(col) {
    let headerLabel;
    const hasOriginalLabel = !!col?.originalLabel;
    const isMain = col?.key?.includes('Main');
    const hasDisplayTypeIcon = col?.config?.displayTypeIcon !== false;
    const hasCustomColumnName = !!col?.config?.customColumnName;
    if (hasOriginalLabel && hasCustomColumnName) {
        if ('displayTypeIcon' in col.config) {
            headerLabel =
                hasDisplayTypeIcon && !isMain
                    ? `${col.label} ${col.config.customColumnName}`
                    : col.config.customColumnName;
        }
        else {
            headerLabel = col.config.customColumnName;
        }
    }
    else if (hasOriginalLabel && isMain) {
        headerLabel = col.originalLabel;
    }
    else if (hasOriginalLabel && !hasDisplayTypeIcon) {
        headerLabel = '';
    }
    else {
        headerLabel = col?.label;
    }
    return headerLabel || '';
}
export const useColDefs = ({ columns, data, serverPagination, isRawRecords, defaultAlignPN, showCellBars, colorPositiveNegative, totals, columnColorFormatters, allowRearrangeColumns, basicColorFormatters, isUsingTimeComparison, emitCrossFilters, alignPositiveNegative, slice_id, }) => {
    const getCommonColProps = useCallback((col) => {
        const { config, isMetric, isPercentMetric, isNumeric, key: originalKey, dataType, originalLabel, } = col;
        const alignPN = config.alignPositiveNegative === undefined
            ? defaultAlignPN
            : config.alignPositiveNegative;
        const hasColumnColorFormatters = isNumeric &&
            Array.isArray(columnColorFormatters) &&
            columnColorFormatters.length > 0;
        const hasBasicColorFormatters = isUsingTimeComparison &&
            Array.isArray(basicColorFormatters) &&
            basicColorFormatters.length > 0;
        const isMain = originalKey?.includes('Main');
        const colId = isMain
            ? originalKey.replace('Main', '').trim()
            : originalKey;
        const isTextColumn = dataType === GenericDataType.String ||
            dataType === GenericDataType.Temporal;
        const valueRange = !hasBasicColorFormatters &&
            !hasColumnColorFormatters &&
            showCellBars &&
            (config.showCellBars ?? true) &&
            (isMetric || isRawRecords || isPercentMetric) &&
            getValueRange(originalKey, alignPN || alignPositiveNegative, data);
        const filter = getFilterType(col);
        return {
            field: colId,
            headerName: getHeaderLabel(col),
            valueFormatter: p => valueFormatter(p, col),
            valueGetter: p => valueGetter(p, col),
            cellStyle: p => getCellStyle({
                ...p,
                hasColumnColorFormatters,
                columnColorFormatters,
                hasBasicColorFormatters,
                basicColorFormatters,
                col,
            }),
            cellClass: p => getCellClass({
                ...p,
                col,
                emitCrossFilters,
            }),
            minWidth: config?.columnWidth ?? 100,
            filter,
            ...(isPercentMetric && {
                filterValueGetter,
            }),
            ...(dataType === GenericDataType.Temporal && {
                filterParams: {
                    comparator: dateFilterComparator,
                },
            }),
            cellDataType: getCellDataType(col),
            defaultAggFunc: getAggFunc(col),
            initialAggFunc: getAggFunc(col),
            ...(!(isMetric || isPercentMetric) && {
                allowedAggFuncs: [
                    'sum',
                    'min',
                    'max',
                    'count',
                    'avg',
                    'first',
                    'last',
                ],
            }),
            cellRenderer: (p) => isTextColumn ? TextCellRenderer(p) : NumericCellRenderer(p),
            cellRendererParams: {
                allowRenderHtml: true,
                columns,
                hasBasicColorFormatters,
                col,
                basicColorFormatters,
                valueRange,
                alignPositiveNegative: alignPN || alignPositiveNegative,
                colorPositiveNegative,
            },
            context: {
                isMetric,
                isPercentMetric,
                isNumeric,
            },
            lockPinned: !allowRearrangeColumns,
            sortable: !serverPagination || !isPercentMetric,
            ...(serverPagination && {
                headerComponent: CustomHeader,
                comparator: () => 0,
                headerComponentParams: {
                    slice_id,
                },
            }),
            isMain,
            ...(!isMain &&
                originalLabel && {
                columnGroupShow: 'open',
            }),
            ...(originalLabel && {
                timeComparisonKey: originalLabel,
            }),
            wrapText: !config?.truncateLongCells,
            autoHeight: !config?.truncateLongCells,
        };
    }, [
        columns,
        data,
        defaultAlignPN,
        columnColorFormatters,
        basicColorFormatters,
        showCellBars,
        colorPositiveNegative,
        isUsingTimeComparison,
        isRawRecords,
        emitCrossFilters,
        allowRearrangeColumns,
        serverPagination,
        alignPositiveNegative,
    ]);
    const stringifiedCols = JSON.stringify(columns);
    const colDefs = useMemo(() => {
        const groupIndexMap = new Map();
        return columns.reduce((acc, col) => {
            const colDef = getCommonColProps(col);
            if (col?.originalLabel) {
                if (groupIndexMap.has(col.originalLabel)) {
                    const groupIdx = groupIndexMap.get(col.originalLabel);
                    acc[groupIdx].children.push(colDef);
                }
                else {
                    const group = {
                        headerName: col.originalLabel,
                        marryChildren: true,
                        openByDefault: true,
                        children: [colDef],
                    };
                    groupIndexMap.set(col.originalLabel, acc.length);
                    acc.push(group);
                }
            }
            else {
                acc.push(colDef);
            }
            return acc;
        }, []);
    }, [stringifiedCols, getCommonColProps]);
    return colDefs;
};
//# sourceMappingURL=useColDefs.js.map