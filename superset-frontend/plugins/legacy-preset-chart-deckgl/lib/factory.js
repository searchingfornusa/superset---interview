import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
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
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { isEqual } from 'lodash';
import { usePrevious, } from '@superset-ui/core';
import { DeckGLContainerStyledWrapper, } from './DeckGLContainer';
import CategoricalDeckGLContainer from './CategoricalDeckGLContainer';
import fitViewport from './utils/fitViewport';
import { getColorBreakpointsBuckets } from './utils';
import Legend from './components/Legend';
export function createDeckGLComponent(getLayer, getPoints, getHighlightLayer) {
    // Higher order component
    return memo((props) => {
        const containerRef = useRef();
        const prevFormData = usePrevious(props.formData);
        const prevFilterState = usePrevious(props.filterState);
        const prevPayload = usePrevious(props.payload);
        const getAdjustedViewport = () => {
            const { width, height, formData } = props;
            if (formData.autozoom) {
                return fitViewport(props.viewport, {
                    width,
                    height,
                    points: getPoints(props.payload.data.features),
                });
            }
            return props.viewport;
        };
        const [categories, setCategories] = useState(getColorBreakpointsBuckets(props.formData.color_breakpoints) || []);
        const [viewport, setViewport] = useState(getAdjustedViewport());
        const setTooltip = useCallback((tooltip) => {
            const { current } = containerRef;
            if (current) {
                current?.setTooltip(tooltip);
            }
        }, []);
        const computeLayers = useCallback((props) => {
            const { formData, payload, onAddFilter, filterState, setDataMask, onContextMenu, emitCrossFilters, } = props;
            const layerProps = {
                formData,
                payload,
                onAddFilter,
                setTooltip,
                setDataMask,
                onContextMenu,
                filterState,
                emitCrossFilters,
            };
            const layer = getLayer(layerProps);
            if (emitCrossFilters && filterState?.value && getHighlightLayer) {
                const highlightLayer = getHighlightLayer(layerProps);
                return [layer, highlightLayer];
            }
            return [layer];
        }, [setTooltip]);
        useEffect(() => {
            const categories = getColorBreakpointsBuckets(props.formData.color_breakpoints);
            setCategories(categories);
        }, [props]);
        const [layers, setLayers] = useState(computeLayers(props));
        useEffect(() => {
            // Only recompute the layer if anything BUT the viewport has changed
            const prevFdNoVP = {
                ...prevFormData,
                ...prevFilterState,
                viewport: null,
            };
            const currFdNoVP = {
                ...props.formData,
                ...props.filterState,
                viewport: null,
            };
            if (!isEqual(prevFdNoVP, currFdNoVP) || prevPayload !== props.payload) {
                setLayers(computeLayers(props));
            }
        }, [computeLayers, prevFormData, prevFilterState, prevPayload, props]);
        const { formData, payload, setControlValue, height, width } = props;
        return (_jsxs("div", { style: { position: 'relative' }, children: [_jsx(DeckGLContainerStyledWrapper, { ref: containerRef, mapboxApiAccessToken: payload.data.mapboxApiKey, viewport: viewport, layers: layers, mapStyle: formData.mapbox_style, setControlValue: setControlValue, width: width, height: height, onViewportChange: setViewport }), _jsx(Legend, { forceCategorical: true, categories: categories, format: props.formData.legend_format, position: props.formData.legend_position })] }));
    });
}
export function createCategoricalDeckGLComponent(getLayer, getPoints, getHighlightLayer) {
    return function Component(props) {
        const { datasource, formData, height, payload, setControlValue, viewport, width, setDataMask, filterState, onContextMenu, emitCrossFilters, } = props;
        return (_jsx(CategoricalDeckGLContainer, { datasource: datasource, formData: formData, mapboxApiKey: payload.data.mapboxApiKey, setControlValue: setControlValue, viewport: viewport, getLayer: getLayer, getHighlightLayer: getHighlightLayer, payload: payload, getPoints: getPoints, width: width, height: height, setDataMask: setDataMask, onContextMenu: onContextMenu, filterState: filterState, emitCrossFilters: emitCrossFilters }));
    };
}
//# sourceMappingURL=factory.js.map