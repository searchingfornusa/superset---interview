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
import Layer from 'ol/layer/Layer';
import { FrameState } from 'ol/Map';
import { SupersetTheme } from '@superset-ui/core';
import { ChartConfig, ChartLayerOptions, ChartSizeValues } from '../types';
/**
 * Custom OpenLayers layer that displays charts on given locations.
 */
export declare class ChartLayer extends Layer {
    charts: any[];
    chartConfigs: ChartConfig;
    chartSizeValues: ChartSizeValues;
    chartVizType: string;
    div: HTMLDivElement;
    loadingMask: HTMLDivElement;
    chartBackgroundCssColor: string;
    chartBackgroundBorderRadius: number;
    theme: SupersetTheme;
    locale: string;
    /**
     * Create a ChartLayer.
     *
     * @param {ChartLayerOptions} options The options to create a ChartLayer
     * @param {ChartHtmlElement[]} options.charts An array with the chart objects containing the HTML element and the coordinate
     * @param {ChartConfig} options.chartConfigs The chart configuration for the charts
     * @param {ChartSizeValues} options.chartSizeValues The values for the chart sizes
     * @param {String} options.chartVizType The viztype of the charts
     * @param {String} options.chartBackgroundCssColor The color of the additionally added chart background
     * @param {Number} options.chartBackgroundBorderRadius The border radius in percent of the additionally added chart background
     * @param {Function} options.onMouseOver The handler function to execute when the mouse entering a HTML element
     * @param {Function} options.onMouseOut The handler function to execute when the mouse leaves a HTML element
     * @param {SupersetTheme} options.theme The superset theme
     */
    constructor(options: ChartLayerOptions);
    setChartConfig(chartConfigs: ChartConfig, silent?: boolean): void;
    setChartVizType(chartVizType: string, silent?: boolean): void;
    setChartSizeValues(chartSizeValues: ChartSizeValues, silent?: boolean): void;
    setChartBackgroundCssColor(chartBackgroundCssColor: string, silent?: boolean): void;
    setChartBackgroundBorderRadius(chartBackgroundBorderRadius: number, silent?: boolean): void;
    /**
     * Unmount and remove all created chart elements from the DOM.
     */
    removeAllChartElements(): void;
    createCharts(zoom: number): void;
    updateCharts(zoom: number): void;
    render(frameState: FrameState | null): HTMLDivElement;
}
//# sourceMappingURL=ChartLayer.d.ts.map