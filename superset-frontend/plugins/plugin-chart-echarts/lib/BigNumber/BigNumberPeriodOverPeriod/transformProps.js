import { getMetricLabel, getValueFormatter, getNumberFormatter, ensureIsArray, } from '@superset-ui/core';
import { extendedDayjs as dayjs } from '@superset-ui/core/utils/dates';
import 'dayjs/plugin/utc';
import { getComparisonFontSize, getHeaderFontSize, getMetricNameFontSize, } from './utils';
import { getOriginalLabel } from '../utils';
export const parseMetricValue = (metricValue) => {
    if (typeof metricValue === 'string') {
        const dateObject = dayjs.utc(metricValue, undefined, true);
        if (dateObject.isValid()) {
            return dateObject.valueOf();
        }
        return 0;
    }
    return metricValue ?? 0;
};
export default function transformProps(chartProps) {
    /**
     * This function is called after a successful response has been
     * received from the chart data endpoint, and is used to transform
     * the incoming data prior to being sent to the Visualization.
     *
     * The transformProps function is also quite useful to return
     * additional/modified props to your data viz component. The formData
     * can also be accessed from your CustomViz.tsx file, but
     * doing supplying custom props here is often handy for integrating third
     * party libraries that rely on specific props.
     *
     * A description of properties in `chartProps`:
     * - `height`, `width`: the height/width of the DOM element in which
     *   the chart is located
     * - `formData`: the chart data request payload that was sent to the
     *   backend.
     * - `queriesData`: the chart data response payload that was received
     *   from the backend. Some notable properties of `queriesData`:
     *   - `data`: an array with data, each row with an object mapping
     *     the column/alias to its value. Example:
     *     `[{ col1: 'abc', metric1: 10 }, { col1: 'xyz', metric1: 20 }]`
     *   - `rowcount`: the number of rows in `data`
     *   - `query`: the query that was issued.
     *
     * Please note: the transformProps function gets cached when the
     * application loads. When making changes to the `transformProps`
     * function during development with hot reloading, changes won't
     * be seen until restarting the development server.
     */
    const { width, height, formData, queriesData, datasource: { currencyFormats = {}, columnFormats = {} }, } = chartProps;
    const { boldText, headerFontSize, headerText, metric, metricNameFontSize, yAxisFormat, currencyFormat, subheaderFontSize, comparisonColorScheme, comparisonColorEnabled, percentDifferenceFormat, subtitle = '', subtitleFontSize, columnConfig = {}, } = formData;
    const { data: dataA = [] } = queriesData[0];
    const data = dataA;
    const metricName = metric ? getMetricLabel(metric) : '';
    const metrics = chartProps.datasource?.metrics || [];
    const originalLabel = getOriginalLabel(metric, metrics);
    const showMetricName = chartProps.rawFormData?.show_metric_name ?? false;
    const timeComparison = ensureIsArray(chartProps.rawFormData?.time_compare)[0];
    const startDateOffset = chartProps.rawFormData?.start_date_offset;
    const currentTimeRangeFilter = chartProps.rawFormData?.adhoc_filters?.filter((adhoc_filter) => adhoc_filter.operator === 'TEMPORAL_RANGE')?.[0];
    let metricEntry;
    if (chartProps.datasource?.metrics) {
        metricEntry = chartProps.datasource.metrics.find(metricItem => metricItem.metric_name === metric);
    }
    const isCustomOrInherit = timeComparison === 'custom' || timeComparison === 'inherit';
    let dataOffset = [];
    if (isCustomOrInherit) {
        if (timeComparison && timeComparison === 'custom') {
            dataOffset = [startDateOffset];
        }
        else {
            dataOffset = ensureIsArray(timeComparison) || [];
        }
    }
    const { value1, value2 } = data.reduce((acc, curr) => {
        Object.keys(curr).forEach(key => {
            if (key.includes(`${metricName}__${!isCustomOrInherit ? timeComparison : dataOffset[0]}`)) {
                acc.value2 += curr[key];
            }
            else if (key.includes(metricName)) {
                acc.value1 += curr[key];
            }
        });
        return acc;
    }, { value1: 0, value2: 0 });
    let bigNumber = data.length === 0 ? 0 : parseMetricValue(value1);
    let prevNumber = data.length === 0 ? 0 : parseMetricValue(value2);
    const numberFormatter = getValueFormatter(metric, currencyFormats, columnFormats, metricEntry?.d3format || yAxisFormat, currencyFormat);
    const compTitles = {
        r: 'Range',
        y: 'Year',
        m: 'Month',
        w: 'Week',
    };
    const formatPercentChange = getNumberFormatter(percentDifferenceFormat);
    let valueDifference = bigNumber - prevNumber;
    let percentDifferenceNum;
    if (!bigNumber && !prevNumber) {
        percentDifferenceNum = 0;
    }
    else if (!bigNumber || !prevNumber) {
        percentDifferenceNum = bigNumber ? 1 : -1;
    }
    else {
        percentDifferenceNum = (bigNumber - prevNumber) / Math.abs(prevNumber);
    }
    const compType = compTitles[formData.timeComparison];
    bigNumber = numberFormatter(bigNumber);
    prevNumber = numberFormatter(prevNumber);
    valueDifference = numberFormatter(valueDifference);
    const percentDifference = formatPercentChange(percentDifferenceNum);
    return {
        width,
        height,
        data,
        metricName: originalLabel,
        bigNumber,
        prevNumber,
        valueDifference,
        percentDifferenceFormattedString: percentDifference,
        boldText,
        subtitle,
        subtitleFontSize,
        showMetricName,
        metricNameFontSize: getMetricNameFontSize(metricNameFontSize),
        headerFontSize: getHeaderFontSize(headerFontSize),
        subheaderFontSize: getComparisonFontSize(subheaderFontSize),
        headerText,
        compType,
        comparisonColorEnabled,
        comparisonColorScheme,
        percentDifferenceNumber: percentDifferenceNum,
        currentTimeRangeFilter,
        startDateOffset,
        shift: timeComparison,
        dashboardTimeRange: formData?.extraFormData?.time_range,
        columnConfig,
    };
}
//# sourceMappingURL=transformProps.js.map