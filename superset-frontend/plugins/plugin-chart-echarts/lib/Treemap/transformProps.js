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
import { CategoricalColorNamespace, getColumnLabel, getMetricLabel, getNumberFormatter, getTimeFormatter, NumberFormats, getValueFormatter, tooltipHtml, } from '@superset-ui/core';
import { DEFAULT_FORM_DATA as DEFAULT_TREEMAP_FORM_DATA, EchartsTreemapLabelType, } from './types';
import { formatSeriesName, getColtypesMapping } from '../utils/series';
import { COLOR_SATURATION, BORDER_WIDTH, GAP_WIDTH, LABEL_FONTSIZE, extractTreePathInfo, } from './constants';
import { OpacityEnum } from '../constants';
import { getDefaultTooltip } from '../utils/tooltip';
import { treeBuilder } from '../utils/treeBuilder';
export function formatLabel({ params, labelType, numberFormatter, }) {
    const { name = '', value } = params;
    const formattedValue = numberFormatter(value);
    switch (labelType) {
        case EchartsTreemapLabelType.Key:
            return name;
        case EchartsTreemapLabelType.Value:
            return formattedValue;
        case EchartsTreemapLabelType.KeyValue:
            return `${name}: ${formattedValue}`;
        default:
            return name;
    }
}
export function formatTooltip({ params, numberFormatter, }) {
    const { value, treePathInfo = [] } = params;
    const formattedValue = numberFormatter(value);
    const { metricLabel, treePath } = extractTreePathInfo(treePathInfo);
    const percentFormatter = getNumberFormatter(NumberFormats.PERCENT_2_POINT);
    let formattedPercent = '';
    // the last item is current node, here we should find the parent node
    const currentNode = treePathInfo[treePathInfo.length - 1];
    const parentNode = treePathInfo[treePathInfo.length - 2];
    if (parentNode) {
        const percent = parentNode.value
            ? currentNode.value / parentNode.value
            : 0;
        formattedPercent = percentFormatter(percent);
    }
    const row = [metricLabel, formattedValue];
    if (formattedPercent) {
        row.push(formattedPercent);
    }
    return tooltipHtml([row], treePath.join(' ▸ '));
}
export default function transformProps(chartProps) {
    const { formData, height, queriesData, width, hooks, filterState, theme, inContextMenu, emitCrossFilters, datasource, } = chartProps;
    const { data = [] } = queriesData[0];
    const { columnFormats = {}, currencyFormats = {} } = datasource;
    const { setDataMask = () => { }, onContextMenu } = hooks;
    const coltypeMapping = getColtypesMapping(queriesData[0]);
    const BORDER_COLOR = theme.colorBgBase;
    const { colorScheme, groupby = [], metric = '', labelType, labelPosition, numberFormat, currencyFormat, dateFormat, showLabels, showUpperLabels, dashboardId, sliceId, } = {
        ...DEFAULT_TREEMAP_FORM_DATA,
        ...formData,
    };
    const refs = {};
    const colorFn = CategoricalColorNamespace.getScale(colorScheme);
    const numberFormatter = getValueFormatter(metric, currencyFormats, columnFormats, numberFormat, currencyFormat);
    const formatter = (params) => formatLabel({
        params,
        numberFormatter,
        labelType,
    });
    const columnsLabelMap = new Map();
    const metricLabel = getMetricLabel(metric);
    const groupbyLabels = groupby.map(getColumnLabel);
    const treeData = treeBuilder(data, groupbyLabels, metricLabel);
    const labelProps = {
        color: theme.colorText,
        borderColor: theme.colorBgBase,
        borderWidth: 1,
    };
    const traverse = (treeNodes, path) => treeNodes.map(treeNode => {
        const { name: nodeName, value, groupBy } = treeNode;
        const name = formatSeriesName(nodeName, {
            timeFormatter: getTimeFormatter(dateFormat),
            ...(coltypeMapping[groupBy] && {
                coltype: coltypeMapping[groupBy],
            }),
        });
        const newPath = path.concat(name);
        let item = {
            name,
            value,
            colorSaturation: COLOR_SATURATION,
            itemStyle: {
                borderColor: BORDER_COLOR,
                color: colorFn(name, sliceId),
                borderWidth: BORDER_WIDTH,
                gapWidth: GAP_WIDTH,
            },
        };
        if (treeNode.children?.length) {
            item = {
                ...item,
                children: traverse(treeNode.children, newPath),
            };
        }
        else {
            const joinedName = newPath.join(',');
            // map(joined_name: [columnLabel_1, columnLabel_2, ...])
            columnsLabelMap.set(joinedName, newPath);
            if (filterState.selectedValues &&
                !filterState.selectedValues.includes(joinedName)) {
                item = {
                    ...item,
                    itemStyle: {
                        colorAlpha: OpacityEnum.SemiTransparent,
                        color: theme.colorText,
                        borderColor: theme.colorBgBase,
                        borderWidth: 2,
                    },
                    label: {
                        ...labelProps,
                    },
                };
            }
        }
        return item;
    });
    const transformedData = [
        {
            name: metricLabel,
            colorSaturation: COLOR_SATURATION,
            itemStyle: {
                borderColor: BORDER_COLOR,
                color: colorFn(`${metricLabel}`, sliceId),
                borderWidth: BORDER_WIDTH,
                gapWidth: GAP_WIDTH,
            },
            upperLabel: {
                show: false,
            },
            children: traverse(treeData, []),
        },
    ];
    // set a default color when metric values are 0 over all.
    const levels = [
        {
            upperLabel: {
                show: false,
            },
            label: {
                show: false,
            },
            itemStyle: {
                color: theme.colorPrimary,
            },
        },
    ];
    const series = [
        {
            type: 'treemap',
            width: '100%',
            height: '100%',
            nodeClick: undefined,
            roam: !dashboardId,
            breadcrumb: {
                show: false,
                emptyItemWidth: 25,
            },
            emphasis: {
                label: {
                    ...labelProps,
                    show: true,
                },
            },
            levels,
            label: {
                ...labelProps,
                show: showLabels,
                position: labelPosition,
                formatter,
                fontSize: LABEL_FONTSIZE,
            },
            upperLabel: {
                ...labelProps,
                show: showUpperLabels,
                formatter,
                textBorderColor: 'transparent',
                fontSize: LABEL_FONTSIZE,
            },
            data: transformedData,
        },
    ];
    const echartOptions = {
        tooltip: {
            ...getDefaultTooltip(refs),
            show: !inContextMenu,
            trigger: 'item',
            formatter: (params) => formatTooltip({
                params,
                numberFormatter,
            }),
        },
        series,
    };
    return {
        formData,
        width,
        height,
        echartOptions,
        setDataMask,
        emitCrossFilters,
        labelMap: Object.fromEntries(columnsLabelMap),
        groupby,
        selectedValues: filterState.selectedValues || [],
        onContextMenu,
        refs,
        coltypeMapping,
    };
}
//# sourceMappingURL=transformProps.js.map