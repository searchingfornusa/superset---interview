import CategoricalColorNamespace from './CategoricalColorNamespace';
export declare enum LabelsColorMapSource {
    Dashboard = 0,
    Explore = 1
}
export declare class LabelsColorMap {
    chartsLabelsMap: Map<number, {
        labels: string[];
        scheme?: string;
        ownScheme?: string;
    }>;
    colorMap: Map<string, string>;
    source: LabelsColorMapSource;
    constructor();
    /**
     * Wipes out the color map and updates it with the new color scheme.
     *
     * @param categoricalNamespace - the namespace to use for color mapping
     * @param colorScheme - color scheme
     */
    updateColorMap(categoricalNamespace: CategoricalColorNamespace, colorScheme?: string, merge?: boolean): void;
    getColorMap(): Map<string, string>;
    /**
     *
     * Called individually by each plugin via getColor fn.
     *
     * @param label - the label name
     * @param color - the color
     * @param sliceId - the chart id
     * @param colorScheme - the color scheme
     *
     */
    addSlice(label: string, color: string, sliceId: number, colorScheme?: string): void;
    /**
     * Used to make sure all slices respect their original scheme.
     *
     * @param sliceId - the chart id
     * @param ownScheme - the color scheme
     */
    setOwnColorScheme(sliceId: number, ownScheme: string): void;
    /**
     * Remove a slice from the color map.
     *
     * @param sliceId - the chart
     */
    removeSlice(sliceId: number): void;
    /**
     * Clear the shared labels color map.
     */
    clear(): void;
    /**
     * Clears all maps
     */
    reset(): void;
}
declare const getInstance: () => LabelsColorMap;
export default getInstance;
//# sourceMappingURL=LabelsColorMapSingleton.d.ts.map