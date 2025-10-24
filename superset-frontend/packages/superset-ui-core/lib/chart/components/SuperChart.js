import { jsx as _jsx } from "@emotion/react/jsx-runtime";
/*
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
import { PureComponent, Fragment, } from 'react';
import { ErrorBoundary, } from 'react-error-boundary';
import { ParentSize } from '@visx/responsive';
import { createSelector } from 'reselect';
import { withTheme } from '@emotion/react';
import { parseLength } from '../../dimension';
import getChartMetadataRegistry from '../registries/ChartMetadataRegistrySingleton';
import SuperChartCore from './SuperChartCore';
import DefaultFallbackComponent from './FallbackComponent';
import ChartProps from '../models/ChartProps';
import NoResultsComponent from './NoResultsComponent';
import { isMatrixifyEnabled } from '../types/matrixify';
import MatrixifyGridRenderer from './Matrixify/MatrixifyGridRenderer';
const defaultProps = {
    FallbackComponent: DefaultFallbackComponent,
    height: 400,
    width: '100%',
    enableNoResults: true,
};
class SuperChart extends PureComponent {
    constructor() {
        super(...arguments);
        this.createChartProps = ChartProps.createSelector();
        this.parseDimension = createSelector([
            ({ width }) => width,
            ({ height }) => height,
        ], (width, height) => {
            // Parse them in case they are % or 'auto'
            const widthInfo = parseLength(width);
            const heightInfo = parseLength(height);
            const boxHeight = heightInfo.isDynamic
                ? `${heightInfo.multiplier * 100}%`
                : heightInfo.value;
            const boxWidth = widthInfo.isDynamic
                ? `${widthInfo.multiplier * 100}%`
                : widthInfo.value;
            const style = {
                height: boxHeight,
                width: boxWidth,
            };
            // bounding box will ensure that when one dimension is not dynamic
            // e.g. height = 300
            // the auto size will be bound to that value instead of being 100% by default
            // e.g. height: 300 instead of height: '100%'
            const BoundingBox = widthInfo.isDynamic &&
                heightInfo.isDynamic &&
                widthInfo.multiplier === 1 &&
                heightInfo.multiplier === 1
                ? Fragment
                : ({ children }) => (_jsx("div", { style: style, children: children }));
            return { BoundingBox, heightInfo, widthInfo };
        });
        this.setRef = (core) => {
            this.core = core;
        };
        this.getQueryCount = () => getChartMetadataRegistry().get(this.props.chartType)?.queryObjectCount ?? 1;
    }
    renderChart(width, height) {
        const { id, className, chartType, preTransformProps, overrideTransformProps, postTransformProps, onRenderSuccess, onRenderFailure, disableErrorBoundary, FallbackComponent, onErrorBoundary, Wrapper, queriesData, enableNoResults, noResults, theme, ...rest } = this.props;
        const chartProps = this.createChartProps({
            ...rest,
            queriesData,
            height,
            width,
            theme,
        });
        // Check if Matrixify is enabled - use rawFormData (snake_case)
        const matrixifyEnabled = isMatrixifyEnabled(chartProps.rawFormData);
        if (matrixifyEnabled) {
            // When matrixify is enabled, queriesData is expected to be empty
            // since each cell fetches its own data via StatefulChart
            const matrixifyChart = (_jsx(MatrixifyGridRenderer, { formData: chartProps.rawFormData, datasource: chartProps.datasource, width: width, height: height, hooks: chartProps.hooks }));
            // Apply wrapper if provided
            const wrappedChart = Wrapper ? (_jsx(Wrapper, { width: width, height: height, children: matrixifyChart })) : (matrixifyChart);
            // Include error boundary unless disabled
            return disableErrorBoundary === true ? (wrappedChart) : (_jsx(ErrorBoundary, { FallbackComponent: props => (_jsx(FallbackComponent, { width: width, height: height, ...props })), onError: onErrorBoundary, children: wrappedChart }));
        }
        // Check for no results only for non-matrixified charts
        const noResultQueries = enableNoResults &&
            (!queriesData ||
                queriesData
                    .slice(0, this.getQueryCount())
                    .every(({ data }) => !data || (Array.isArray(data) && data.length === 0)));
        let chart;
        if (noResultQueries) {
            chart = noResults || (_jsx(NoResultsComponent, { id: id, className: className, height: height, width: width }));
        }
        else {
            const chartWithoutWrapper = (_jsx(SuperChartCore, { ref: this.setRef, id: id, className: className, chartType: chartType, chartProps: chartProps, preTransformProps: preTransformProps, overrideTransformProps: overrideTransformProps, postTransformProps: postTransformProps, onRenderSuccess: onRenderSuccess, onRenderFailure: onRenderFailure }));
            chart = Wrapper ? (_jsx(Wrapper, { width: width, height: height, children: chartWithoutWrapper })) : (chartWithoutWrapper);
        }
        // Include the error boundary by default unless it is specifically disabled.
        return disableErrorBoundary === true ? (chart) : (_jsx(ErrorBoundary, { FallbackComponent: props => (_jsx(FallbackComponent, { width: width, height: height, ...props })), onError: onErrorBoundary, children: chart }));
    }
    render() {
        const { heightInfo, widthInfo, BoundingBox } = this.parseDimension(this.props);
        // If any of the dimension is dynamic, get parent's dimension
        if (widthInfo.isDynamic || heightInfo.isDynamic) {
            const { debounceTime } = this.props;
            return (_jsx(BoundingBox, { children: _jsx(ParentSize, { debounceTime: debounceTime, children: ({ width, height }) => this.renderChart(widthInfo.isDynamic ? Math.floor(width) : widthInfo.value, heightInfo.isDynamic ? Math.floor(height) : heightInfo.value) }) }));
        }
        return this.renderChart(widthInfo.value, heightInfo.value);
    }
}
SuperChart.defaultProps = defaultProps;
export default withTheme(SuperChart);
//# sourceMappingURL=SuperChart.js.map