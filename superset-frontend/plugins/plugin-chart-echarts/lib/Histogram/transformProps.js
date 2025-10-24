import { isEmpty } from 'lodash';
import { CategoricalColorNamespace, NumberFormats, getColumnLabel, getValueFormatter, tooltipHtml, } from '@superset-ui/core';
import { LegendOrientation, LegendType } from '../types';
import { defaultGrid, defaultYAxis } from '../defaults';
import { getLegendProps } from '../utils/series';
import { getDefaultTooltip } from '../utils/tooltip';
import { getPercentFormatter } from '../utils/formatters';
export default function transformProps(chartProps) {
    const refs = {};
    let focusedSeries;
    const { datasource: { currencyFormats = {}, columnFormats = {} }, formData, height, hooks, legendState = {}, queriesData, theme, width, } = chartProps;
    const { onLegendStateChanged } = hooks;
    const { colorScheme, column, groupby = [], normalize, showLegend, showValue, sliceId, xAxisFormat, xAxisTitle, yAxisTitle, yAxisFormat, } = formData;
    const { data } = queriesData[0];
    const colorFn = CategoricalColorNamespace.getScale(colorScheme);
    const formatter = (format) => getValueFormatter(column, currencyFormats, columnFormats, format, undefined);
    const xAxisFormatter = formatter(xAxisFormat);
    const yAxisFormatter = formatter(yAxisFormat);
    const percentFormatter = getPercentFormatter(NumberFormats.PERCENT_2_POINT);
    const groupbySet = new Set(groupby);
    const xAxisData = Object.keys(data[0])
        .filter(key => !groupbySet.has(key))
        .map(key => {
        const array = key.split(' - ').map(value => parseFloat(value));
        return `${xAxisFormatter(array[0])} - ${xAxisFormatter(array[1])}`;
    });
    const barSeries = data.map(datum => {
        const seriesName = groupby.length > 0
            ? groupby.map(key => datum[getColumnLabel(key)]).join(', ')
            : getColumnLabel(column);
        const seriesData = Object.keys(datum)
            .filter(key => groupbySet.has(key) === false)
            .map(key => datum[key]);
        return {
            name: seriesName,
            type: 'bar',
            data: seriesData,
            itemStyle: {
                color: colorFn(seriesName, sliceId),
            },
            label: {
                show: showValue,
                position: 'top',
                formatter: params => {
                    const { value } = params;
                    return yAxisFormatter.format(value);
                },
            },
        };
    });
    const legendOptions = barSeries.map(series => series.name);
    if (isEmpty(legendState)) {
        legendOptions.forEach(legend => {
            legendState[legend] = true;
        });
    }
    const tooltipFormatter = (params) => {
        const title = params[0].name;
        const rows = params.map(param => {
            const { marker, seriesName, value } = param;
            return [`${marker}${seriesName}`, yAxisFormatter.format(value)];
        });
        if (groupby.length > 0) {
            const total = params.reduce((acc, param) => acc + param.value, 0);
            if (!normalize) {
                rows.forEach((row, i) => row.push(percentFormatter.format(params[i].value / (total || 1))));
            }
            const totalRow = ['Total', yAxisFormatter.format(total)];
            if (!normalize) {
                totalRow.push(percentFormatter.format(1));
            }
            rows.push(totalRow);
        }
        return tooltipHtml(rows, title, focusedSeries);
    };
    const onFocusedSeries = (index) => {
        focusedSeries = index;
    };
    const echartOptions = {
        grid: {
            ...defaultGrid,
            left: '5%',
            right: '5%',
            top: '10%',
            bottom: '10%',
        },
        xAxis: {
            data: xAxisData,
            name: xAxisTitle,
            nameGap: 35,
            type: 'category',
            nameLocation: 'middle',
        },
        yAxis: {
            ...defaultYAxis,
            name: yAxisTitle,
            nameGap: normalize ? 55 : 40,
            type: 'value',
            nameLocation: 'middle',
            axisLabel: {
                formatter: (value) => yAxisFormatter.format(value),
            },
        },
        series: barSeries,
        legend: {
            ...getLegendProps(LegendType.Scroll, LegendOrientation.Top, showLegend, theme, false, legendState),
            data: legendOptions,
        },
        tooltip: {
            ...getDefaultTooltip(refs),
            trigger: 'axis',
            formatter: tooltipFormatter,
        },
    };
    return {
        refs,
        formData,
        width,
        height,
        echartOptions,
        onFocusedSeries,
        onLegendStateChanged,
    };
}
//# sourceMappingURL=transformProps.js.map