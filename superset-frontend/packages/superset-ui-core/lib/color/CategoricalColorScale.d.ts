import { ScaleOrdinal } from 'd3-scale';
import { ExtensibleFunction } from '../models';
import { ColorsInitLookup, ColorsLookup } from './types';
import getLabelsColorMap from './LabelsColorMapSingleton';
interface CategoricalColorScale {
    (x: {
        toString(): string;
    }, y?: number): string;
}
declare class CategoricalColorScale extends ExtensibleFunction {
    originColors: string[];
    colors: string[];
    scale: ScaleOrdinal<{
        toString(): string;
    }, string>;
    forcedColors: ColorsLookup;
    labelsColorMapInstance: ReturnType<typeof getLabelsColorMap>;
    chartLabelsColorMap: Map<string, string>;
    multiple: number;
    /**
     * Constructor
     * @param {*} colors an array of colors
     * @param {*} forcedColors optional parameter that comes from parent
     * @param {*} appliedColorScheme the color scheme applied to the chart
     *
     */
    constructor(colors: string[], forcedColors?: ColorsInitLookup, appliedColorScheme?: string);
    /**
     * Increment the color range with analogous colors
     */
    incrementColorRange(): void;
    /**
     * Get the color for a given value
     *
     * @param value the value of a label to get the color for
     * @param sliceId the ID of the current chart
     * @param appliedColorScheme the color scheme applied to the chart
     * @returns the color or the next available color
     */
    getColor(value?: string, sliceId?: number, appliedColorScheme?: string): string;
    /**
     * Verify if a color is used in this slice
     *
     * @param color
     * @returns true if the color is used in this slice
     */
    isColorUsed(color: string): boolean;
    /**
     * Get the count of the color usage in this slice
     *
     * @param sliceId the ID of the current slice
     * @param color the color to check
     * @returns the count of the color usage in this slice
     */
    getColorUsageCount(color: string): number;
    /**
     * Lower chances of color collision by returning the least used color.
     * Checks across colors of current slice within chartLabelsColorMap.
     *
     * @param currentLabel the current label
     * @param currentColor the current color
     * @returns the least used color that is not the current color
     */
    getNextAvailableColor(currentLabel: string, currentColor: string): string;
    /**
     * Enforce specific color for a given value at the scale level
     * Overrides any existing color and forced color for the given value
     *
     * @param {*} value value
     * @param {*} forcedColor forcedColor
     * @returns {CategoricalColorScale}
     */
    setColor(value: string, forcedColor: string): this;
    /**
     * Get a mapping of data values to colors
     *
     * @returns an object where the key is the data value and the value is the hex color code
     */
    getColorMap(): {
        [x: string]: string | undefined;
    };
    /**
     * Return an exact copy of this scale.
     * Changes to this scale will not affect the returned scale and vice versa.
     *
     * @returns {CategoricalColorScale} A copy of this scale.
     */
    copy(): CategoricalColorScale;
    /**
     * Returns the scale's current domain.
     */
    domain(): {
        toString(): string;
    }[];
    /**
     * Expands the domain to include the specified array of values.
     */
    domain(newDomain: {
        toString(): string;
    }[]): this;
    /**
     * Returns the scale's current range.
     */
    range(): string[];
    /**
     * Sets the range of the ordinal scale to the specified array of values.
     *
     * The first element in the domain will be mapped to the first element in range, the second domain value to the second range value, and so on.
     *
     * If there are fewer elements in the range than in the domain, the scale will reuse values from the start of the range.
     *
     * @param newRange Array of range values.
     */
    range(newRange: string[]): this;
    /**
     * Returns the current unknown value, which defaults to "implicit".
     */
    unknown(): string | {
        name: 'implicit';
    };
    /**
     * Sets the output value of the scale for unknown input values and returns this scale.
     * The implicit value enables implicit domain construction. scaleImplicit can be used as a convenience to set the implicit value.
     *
     * @param value Unknown value to be used or scaleImplicit to set implicit scale generation.
     */
    unknown(value: string | {
        name: 'implicit';
    }): this;
}
export default CategoricalColorScale;
//# sourceMappingURL=CategoricalColorScale.d.ts.map