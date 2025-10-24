export default nvd3Vis;
declare function nvd3Vis(element: any, props: any): void;
declare namespace nvd3Vis {
    export let displayName: string;
    export { propTypes };
}
declare namespace propTypes {
    export let data: PropTypes.Requireable<NonNullable<PropTypes.InferProps<{
        markerLabels: PropTypes.Requireable<(string | null | undefined)[]>;
        markerLineLabels: PropTypes.Requireable<(string | null | undefined)[]>;
        markerLines: PropTypes.Requireable<(number | null | undefined)[]>;
        markers: PropTypes.Requireable<(number | null | undefined)[]>;
        measures: PropTypes.Requireable<(number | null | undefined)[]>;
        rangeLabels: PropTypes.Requireable<(string | null | undefined)[]>;
        ranges: PropTypes.Requireable<(number | null | undefined)[]>;
    }> | ((PropTypes.InferPropsInner<Pick<{
        x: PropTypes.Requireable<string>;
        y: PropTypes.Requireable<number>;
    }, never>> & Partial<PropTypes.InferPropsInner<Pick<{
        x: PropTypes.Requireable<string>;
        y: PropTypes.Requireable<number>;
    }, "y" | "x">>>) | null | undefined)[] | null | undefined>>;
    export let width: PropTypes.Requireable<number>;
    export let height: PropTypes.Requireable<number>;
    export let annotationData: PropTypes.Requireable<object>;
    export let annotationLayers: PropTypes.Requireable<(PropTypes.InferProps<{
        annotationType: PropTypes.Requireable<string>;
        color: PropTypes.Requireable<string>;
        hideLine: PropTypes.Requireable<boolean>;
        name: PropTypes.Requireable<string>;
        opacity: PropTypes.Requireable<string>;
        show: PropTypes.Requireable<boolean>;
        showMarkers: PropTypes.Requireable<boolean>;
        sourceType: PropTypes.Requireable<string>;
        style: PropTypes.Requireable<string>;
        value: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        width: PropTypes.Requireable<number>;
    }> | null | undefined)[]>;
    export { numberOrAutoType as bottomMargin };
    export let colorScheme: PropTypes.Requireable<string>;
    export let comparisonType: PropTypes.Requireable<string>;
    export let contribution: PropTypes.Requireable<boolean>;
    export { numberOrAutoType as leftMargin };
    export let onError: PropTypes.Requireable<(...args: any[]) => any>;
    export let showLegend: PropTypes.Requireable<boolean>;
    export let showMarkers: PropTypes.Requireable<boolean>;
    export let vizType: PropTypes.Requireable<string>;
    export let xAxisFormat: PropTypes.Requireable<string>;
    export let numberFormat: PropTypes.Requireable<string>;
    export let xAxisLabel: PropTypes.Requireable<string>;
    export let xAxisShowMinMax: PropTypes.Requireable<boolean>;
    export let xIsLogScale: PropTypes.Requireable<boolean>;
    export let xTicksLayout: PropTypes.Requireable<string>;
    export let yAxisFormat: PropTypes.Requireable<string>;
    export let yAxisBounds: PropTypes.Requireable<(number | null | undefined)[]>;
    export let yAxisLabel: PropTypes.Requireable<string>;
    export let yAxisShowMinMax: PropTypes.Requireable<boolean>;
    export let yIsLogScale: PropTypes.Requireable<boolean>;
    export let isBarStacked: PropTypes.Requireable<boolean>;
    export let showBarValue: PropTypes.Requireable<boolean>;
    export let showBrush: PropTypes.Requireable<string | boolean>;
    export let onBrushEnd: PropTypes.Requireable<(...args: any[]) => any>;
    export let yAxis2Format: PropTypes.Requireable<string>;
    export let lineInterpolation: PropTypes.Requireable<string>;
    export let isDonut: PropTypes.Requireable<boolean>;
    export let isPieLabelOutside: PropTypes.Requireable<boolean>;
    export let pieLabelType: PropTypes.Requireable<string>;
    export let showLabels: PropTypes.Requireable<boolean>;
    export let entity: PropTypes.Requireable<string>;
    export let maxBubbleSize: PropTypes.Requireable<number>;
    export { stringOrObjectWithLabelType as xField };
    export { stringOrObjectWithLabelType as yField };
    export { stringOrObjectWithLabelType as sizeField };
    export { rgbObjectType as baseColor };
}
import PropTypes from 'prop-types';
import { numberOrAutoType } from './PropTypes';
import { stringOrObjectWithLabelType } from './PropTypes';
import { rgbObjectType } from './PropTypes';
//# sourceMappingURL=NVD3Vis.d.ts.map