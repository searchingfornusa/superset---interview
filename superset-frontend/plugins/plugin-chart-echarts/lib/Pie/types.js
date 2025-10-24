import { LegendOrientation, LegendType, } from '../types';
import { DEFAULT_LEGEND_FORM_DATA } from '../constants';
export var EchartsPieLabelType;
(function (EchartsPieLabelType) {
    EchartsPieLabelType["Key"] = "key";
    EchartsPieLabelType["Value"] = "value";
    EchartsPieLabelType["Percent"] = "percent";
    EchartsPieLabelType["KeyValue"] = "key_value";
    EchartsPieLabelType["KeyPercent"] = "key_percent";
    EchartsPieLabelType["KeyValuePercent"] = "key_value_percent";
    EchartsPieLabelType["ValuePercent"] = "value_percent";
    EchartsPieLabelType["Template"] = "template";
})(EchartsPieLabelType || (EchartsPieLabelType = {}));
// @ts-ignore
export const DEFAULT_FORM_DATA = {
    ...DEFAULT_LEGEND_FORM_DATA,
    donut: false,
    groupby: [],
    innerRadius: 30,
    labelLine: false,
    labelType: EchartsPieLabelType.Key,
    legendOrientation: LegendOrientation.Top,
    legendType: LegendType.Scroll,
    numberFormat: 'SMART_NUMBER',
    outerRadius: 70,
    showLabels: true,
    labelsOutside: true,
    showLabelsThreshold: 5,
    dateFormat: 'smart_date',
    roseType: null,
    thresholdForOther: 0,
};
//# sourceMappingURL=types.js.map