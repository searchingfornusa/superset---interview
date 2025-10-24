import { AxisType, CategoricalColorNamespace, getColumnLabel, getNumberFormatter, t, tooltipHtml, } from '@superset-ui/core';
import { extendedDayjs as dayjs } from '@superset-ui/core/utils/dates';
import { GenericDataType } from '@apache-superset/core/api/core';
import { DEFAULT_FORM_DATA, TIMESERIES_CONSTANTS } from '../constants';
import { getLegendProps, groupData } from '../utils/series';
import { getTooltipTimeFormatter, getXAxisFormatter, } from '../utils/formatters';
import { defaultGrid } from '../defaults';
import { getPadding } from '../Timeseries/transformers';
import { convertInteger } from '../utils/convertInteger';
import { getTooltipLabels } from '../utils/tooltip';
import { Dimension, ELEMENT_HEIGHT_SCALE } from './constants';
const renderItem = (params, api) => {
    const startX = api.value(Dimension.StartTime);
    const endX = api.value(Dimension.EndTime);
    const index = Number(api.value(Dimension.Index));
    const seriesCount = Number(api.value(Dimension.SeriesCount));
    if (Number.isNaN(index)) {
        return null;
    }
    const startY = seriesCount - 1 - index;
    const endY = startY - 1;
    const startCoord = api.coord([startX, startY]);
    const endCoord = api.coord([endX, endY]);
    const baseHeight = endCoord[1] - startCoord[1];
    const height = baseHeight * ELEMENT_HEIGHT_SCALE;
    const coordSys = params.coordSys;
    const bounds = [coordSys.x, coordSys.x + coordSys.width];
    // left bound
    startCoord[0] = Math.max(startCoord[0], bounds[0]);
    endCoord[0] = Math.max(startCoord[0], endCoord[0]);
    // right bound
    startCoord[0] = Math.min(startCoord[0], bounds[1]);
    endCoord[0] = Math.min(endCoord[0], bounds[1]);
    const width = endCoord[0] - startCoord[0];
    if (width <= 0 || height <= 0) {
        return null;
    }
    return {
        type: 'rect',
        transition: ['shape'],
        shape: {
            x: startCoord[0],
            y: startCoord[1] - height - (baseHeight - height) / 2,
            width,
            height,
        },
        style: api.style(),
    };
};
export default function transformProps(chartProps) {
    const { formData, queriesData, height, hooks, filterState, width, theme, emitCrossFilters, datasource, legendState, } = chartProps;
    const { startTime, endTime, yAxis, series: dimension, tooltipMetrics, tooltipColumns, xAxisTimeFormat, tooltipTimeFormat, tooltipValuesFormat, colorScheme, sliceId, zoomable, legendMargin, legendOrientation, legendType, legendSort, showLegend, yAxisTitle, yAxisTitleMargin, xAxisTitle, xAxisTitleMargin, xAxisTimeBounds, subcategories, } = {
        ...DEFAULT_FORM_DATA,
        ...formData,
    };
    const { setControlValue, onLegendStateChanged } = hooks;
    const { data = [], colnames = [], coltypes = [] } = queriesData[0];
    const refs = {};
    const startTimeLabel = getColumnLabel(startTime);
    const endTimeLabel = getColumnLabel(endTime);
    const yAxisLabel = getColumnLabel(yAxis);
    const dimensionLabel = dimension ? getColumnLabel(dimension) : undefined;
    const tooltipLabels = getTooltipLabels({ tooltipMetrics, tooltipColumns });
    const seriesMap = groupData(data, dimensionLabel);
    const seriesInCategoriesMap = new Map();
    data.forEach(datum => {
        const category = datum[yAxisLabel];
        let dimensionValue;
        if (dimensionLabel) {
            if (legendState && !legendState[String(datum[dimensionLabel])]) {
                return;
            }
            if (subcategories) {
                dimensionValue = datum[dimensionLabel];
            }
        }
        const seriesMap = seriesInCategoriesMap.get(category);
        if (seriesMap) {
            const dimensionMapValue = seriesMap.get(dimensionValue);
            if (dimensionMapValue === undefined) {
                seriesMap.set(dimensionValue, seriesMap.size);
            }
        }
        else {
            seriesInCategoriesMap.set(category, new Map([[dimensionValue, 0]]));
        }
    });
    let seriesCount = 0;
    const categoryAndSeriesToIndexMap = new Map();
    Array.from(seriesInCategoriesMap.entries()).forEach(([key, map]) => {
        categoryAndSeriesToIndexMap.set(key, new Map(Array.from(map.entries()).map(([key2, idx]) => [
            key2,
            seriesCount + idx,
        ])));
        seriesCount += map.size;
    });
    const borderLines = [];
    const categoryLines = [];
    let sum = 0;
    let prevSum = 0;
    Array.from(seriesInCategoriesMap.entries()).forEach(([key, map]) => {
        sum += map.size;
        categoryLines.push({
            yAxis: seriesCount - (sum + prevSum) / 2,
            name: key ? String(key) : undefined,
        });
        borderLines.push({ yAxis: seriesCount - sum });
        prevSum = sum;
    });
    const xAxisFormatter = getXAxisFormatter(xAxisTimeFormat);
    const tooltipTimeFormatter = getTooltipTimeFormatter(tooltipTimeFormat);
    const tooltipValuesFormatter = getNumberFormatter(tooltipValuesFormat);
    const bounds = [
        undefined,
        undefined,
    ];
    if (xAxisTimeBounds?.[0]) {
        const minDate = Math.min(...data.map(datum => Number(datum[startTimeLabel] ?? 0)));
        const time = dayjs(xAxisTimeBounds[0], 'HH:mm:ss');
        bounds[0] = +dayjs
            .utc(minDate)
            .hour(time.hour())
            .minute(time.minute())
            .second(time.second());
    }
    if (xAxisTimeBounds?.[1]) {
        const maxDate = Math.min(...data.map(datum => Number(datum[endTimeLabel] ?? 0)));
        const time = dayjs(xAxisTimeBounds[1], 'HH:mm:ss');
        bounds[1] = +dayjs
            .utc(maxDate)
            .hour(time.hour())
            .minute(time.minute())
            .second(time.second());
    }
    const padding = getPadding(showLegend && seriesMap.size > 1, legendOrientation, false, zoomable, legendMargin, !!xAxisTitle, 'Left', convertInteger(yAxisTitleMargin), convertInteger(xAxisTitleMargin));
    const colorScale = CategoricalColorNamespace.getScale(colorScheme);
    const getIndex = (datum) => {
        const seriesMap = categoryAndSeriesToIndexMap.get(datum[yAxisLabel]);
        const series = subcategories && dimensionLabel ? datum[dimensionLabel] : undefined;
        return seriesMap ? seriesMap.get(series) : undefined;
    };
    const series = Array.from(seriesMap.entries())
        .map(([key, data], idx) => ({
        name: key,
        // For some reason items can visually disappear if progressive enabled.
        progressive: 0,
        itemStyle: {
            color: colorScale(String(key), sliceId ?? idx),
        },
        type: 'custom',
        renderItem,
        data: data.map(datum => ({
            value: [
                datum[startTimeLabel],
                datum[endTimeLabel],
                getIndex(datum),
                seriesCount,
                ...Object.values(datum),
            ],
        })),
        dimensions: [...Object.values(Dimension), ...colnames],
        encode: {
            x: [0, 1],
        },
    }))
        .sort((a, b) => String(a.name).localeCompare(String(b.name)));
    series.push({
        animation: false,
        type: 'line',
        markLine: {
            silent: true,
            symbol: ['none', 'none'],
            lineStyle: {
                type: 'dashed',
                // eslint-disable-next-line theme-colors/no-literal-colors
                color: '#dbe0ea',
            },
            label: {
                show: false,
            },
            data: borderLines,
        },
    }, {
        animation: false,
        type: 'line',
        markLine: {
            silent: true,
            symbol: ['none', 'none'],
            lineStyle: {
                type: 'solid',
                // eslint-disable-next-line theme-colors/no-literal-colors
                color: '#00000000',
            },
            label: {
                show: true,
                position: 'start',
                formatter: '{b}',
                color: theme.colorText,
            },
            data: categoryLines,
        },
    });
    const legendData = series
        .map(entry => {
        const { name } = entry;
        if (name === null || name === undefined)
            return '';
        return String(name);
    })
        .filter(name => name !== '')
        .sort((a, b) => {
        if (!legendSort)
            return 0;
        return legendSort === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
    });
    const tooltipFormatterMap = {
        [GenericDataType.Numeric]: tooltipValuesFormatter,
        [GenericDataType.String]: undefined,
        [GenericDataType.Temporal]: tooltipTimeFormatter,
        [GenericDataType.Boolean]: undefined,
    };
    const echartOptions = {
        useUTC: true,
        tooltip: {
            formatter: (params) => tooltipHtml(tooltipLabels.map(label => {
                const offset = Object.keys(Dimension).length;
                const dimensionNames = params.dimensionNames.slice(offset);
                const data = params.value.slice(offset);
                const idx = dimensionNames.findIndex(v => v === label);
                const value = data[idx];
                const type = coltypes[idx];
                return [label, tooltipFormatterMap[type]?.(value) ?? value];
            }), dimensionLabel ? params.seriesName : undefined),
        },
        legend: {
            ...getLegendProps(legendType, legendOrientation, showLegend, theme, zoomable, legendState),
            data: legendData,
        },
        grid: {
            ...defaultGrid,
            ...padding,
        },
        dataZoom: zoomable && [
            {
                type: 'slider',
                filterMode: 'none',
                start: TIMESERIES_CONSTANTS.dataZoomStart,
                end: TIMESERIES_CONSTANTS.dataZoomEnd,
                bottom: TIMESERIES_CONSTANTS.zoomBottom,
            },
        ],
        toolbox: {
            show: zoomable,
            top: TIMESERIES_CONSTANTS.toolboxTop,
            right: TIMESERIES_CONSTANTS.toolboxRight,
            feature: {
                dataZoom: {
                    yAxisIndex: false,
                    title: {
                        zoom: t('zoom area'),
                        back: t('restore zoom'),
                    },
                },
            },
        },
        series,
        xAxis: {
            name: xAxisTitle,
            nameLocation: 'middle',
            type: AxisType.Time,
            nameGap: convertInteger(xAxisTitleMargin),
            axisLabel: {
                formatter: xAxisFormatter,
                hideOverlap: true,
            },
            min: bounds[0],
            max: bounds[1],
        },
        yAxis: {
            name: yAxisTitle,
            nameGap: convertInteger(yAxisTitleMargin),
            nameLocation: 'middle',
            axisLabel: {
                show: false,
            },
            splitLine: {
                show: false,
            },
            type: AxisType.Value,
            min: 0,
            max: seriesCount,
        },
    };
    return {
        formData,
        queriesData,
        echartOptions,
        height,
        filterState,
        width,
        theme,
        hooks,
        emitCrossFilters,
        datasource,
        refs,
        setControlValue,
        onLegendStateChanged,
    };
}
//# sourceMappingURL=transformProps.js.map