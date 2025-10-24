import { ChartPlugin, ChartMetadata, } from '@superset-ui/core';
export var ForecastSeriesEnum;
(function (ForecastSeriesEnum) {
    ForecastSeriesEnum["Observation"] = "";
    ForecastSeriesEnum["ForecastTrend"] = "__yhat";
    ForecastSeriesEnum["ForecastUpper"] = "__yhat_upper";
    ForecastSeriesEnum["ForecastLower"] = "__yhat_lower";
})(ForecastSeriesEnum || (ForecastSeriesEnum = {}));
export var LegendOrientation;
(function (LegendOrientation) {
    LegendOrientation["Top"] = "top";
    LegendOrientation["Bottom"] = "bottom";
    LegendOrientation["Left"] = "left";
    LegendOrientation["Right"] = "right";
})(LegendOrientation || (LegendOrientation = {}));
export var LegendType;
(function (LegendType) {
    LegendType["Scroll"] = "scroll";
    LegendType["Plain"] = "plain";
})(LegendType || (LegendType = {}));
export var LabelPositionEnum;
(function (LabelPositionEnum) {
    LabelPositionEnum["Top"] = "top";
    LabelPositionEnum["Left"] = "left";
    LabelPositionEnum["Right"] = "right";
    LabelPositionEnum["Bottom"] = "bottom";
    LabelPositionEnum["Inside"] = "inside";
    LabelPositionEnum["InsideLeft"] = "insideLeft";
    LabelPositionEnum["InsideRight"] = "insideRight";
    LabelPositionEnum["InsideTop"] = "insideTop";
    LabelPositionEnum["InsideBottom"] = "insideBottom";
    LabelPositionEnum["InsideTopLeft"] = "insideTopLeft";
    LabelPositionEnum["InsideBottomLeft"] = "insideBottomLeft";
    LabelPositionEnum["InsideTopRight"] = "insideTopRight";
    LabelPositionEnum["InsideBottomRight"] = "insideBottomRight";
})(LabelPositionEnum || (LabelPositionEnum = {}));
export class EchartsChartPlugin extends ChartPlugin {
    constructor(props) {
        const { metadata, ...restProps } = props;
        super({
            ...restProps,
            metadata: new ChartMetadata({
                parseMethod: 'json',
                ...metadata,
            }),
        });
    }
}
export * from './Timeseries/types';
//# sourceMappingURL=types.js.map