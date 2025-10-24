import CategoricalColorScale from './CategoricalColorScale';
import { ColorsLookup } from './types';
export default class CategoricalColorNamespace {
    name: string;
    forcedItems: ColorsLookup;
    scales: {
        [key: string]: CategoricalColorScale;
    };
    constructor(name: string);
    /**
     * A new CategoricalColorScale instance is created for each chart.
     *
     * @param colorScheme - the color scheme to use
     * @returns a new instance of a color scale
     */
    getScale(colorScheme?: string): CategoricalColorScale;
    /**
     * Enforce specific color for given value
     * This will apply across all color scales
     * in this namespace.
     * @param {*} value value
     * @param {*} forcedColor color
     */
    setColor(value: string, forcedColor: string): this;
    resetColors(): void;
    resetColorsForLabels(labels?: string[]): void;
}
export declare const DEFAULT_NAMESPACE = "GLOBAL";
export declare function getNamespace(name?: string): CategoricalColorNamespace;
export declare function getColor(value?: string, colorScheme?: string, namespace?: string): string;
export declare function getScale(colorScheme?: string, namespace?: string): CategoricalColorScale;
//# sourceMappingURL=CategoricalColorNamespace.d.ts.map