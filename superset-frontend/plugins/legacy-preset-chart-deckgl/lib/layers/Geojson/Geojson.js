import { jsx as _jsx } from "@emotion/react/jsx-runtime";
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
import { memo, useCallback, useMemo, useRef } from 'react';
import { GeoJsonLayer } from '@deck.gl/layers';
import geojsonExtent from '@mapbox/geojson-extent';
import { DeckGLContainerStyledWrapper, } from '../../DeckGLContainer';
import { hexToRGB } from '../../utils/colors';
import sandboxedEval from '../../utils/sandbox';
import { commonLayerProps } from '../common';
import TooltipRow from '../../TooltipRow';
import fitViewport from '../../utils/fitViewport';
import { HIGHLIGHT_COLOR_ARRAY } from '../../utils';
const propertyMap = {
    fillColor: 'fillColor',
    color: 'fillColor',
    fill: 'fillColor',
    'fill-color': 'fillColor',
    strokeColor: 'strokeColor',
    'stroke-color': 'strokeColor',
    'stroke-width': 'strokeWidth',
};
const alterProps = (props, propOverrides) => {
    const newProps = {};
    Object.keys(props).forEach(k => {
        if (k in propertyMap) {
            newProps[propertyMap[k]] = props[k];
        }
        else {
            newProps[k] = props[k];
        }
    });
    if (typeof props.fillColor === 'string') {
        newProps.fillColor = hexToRGB(props.fillColor);
    }
    if (typeof props.strokeColor === 'string') {
        newProps.strokeColor = hexToRGB(props.strokeColor);
    }
    return {
        ...newProps,
        ...propOverrides,
    };
};
let features = [];
const recurseGeoJson = (node, propOverrides, extraProps) => {
    if (node?.features) {
        node.features.forEach((obj) => {
            recurseGeoJson(obj, propOverrides, node.extraProps || extraProps);
        });
    }
    if (node?.geometry) {
        const newNode = {
            ...node,
            properties: alterProps(node.properties, propOverrides),
        };
        if (!newNode.extraProps) {
            newNode.extraProps = extraProps;
        }
        features.push(newNode);
    }
};
function setTooltipContent(o) {
    return (o.object?.extraProps && (_jsx("div", { className: "deckgl-tooltip", children: Object.keys(o.object.extraProps).map((prop, index) => (_jsx(TooltipRow, { label: `${prop}: `, value: `${o.object.extraProps?.[prop]}` }, `prop-${index}`))) })));
}
const getFillColor = (feature, filterStateValue) => {
    if (filterStateValue) {
        if (JSON.stringify(feature.geometry.coordinates) ===
            JSON.stringify(filterStateValue?.[0])) {
            return HIGHLIGHT_COLOR_ARRAY;
        }
        const fillColor = feature?.properties?.fillColor;
        fillColor[3] = 125;
        return fillColor;
    }
    return feature?.properties?.fillColor;
};
const getLineColor = (feature) => feature?.properties?.strokeColor;
export const getLayer = function ({ formData, onContextMenu, filterState, setDataMask, payload, setTooltip, emitCrossFilters, }) {
    const fd = formData;
    const fc = fd.fill_color_picker;
    const sc = fd.stroke_color_picker;
    const fillColor = [fc.r, fc.g, fc.b, 255 * fc.a];
    const strokeColor = [sc.r, sc.g, sc.b, 255 * sc.a];
    const propOverrides = {};
    if (fillColor[3] > 0) {
        propOverrides.fillColor = fillColor;
    }
    if (strokeColor[3] > 0) {
        propOverrides.strokeColor = strokeColor;
    }
    features = [];
    recurseGeoJson(payload.data, propOverrides);
    let processedFeatures = features;
    if (fd.js_data_mutator) {
        // Applying user defined data mutator if defined
        const jsFnMutator = sandboxedEval(fd.js_data_mutator);
        processedFeatures = jsFnMutator(features);
    }
    return new GeoJsonLayer({
        id: `geojson-layer-${fd.slice_id}`,
        data: processedFeatures,
        extruded: fd.extruded,
        filled: fd.filled,
        stroked: fd.stroked,
        getFillColor: (feature) => getFillColor(feature, filterState?.value),
        getLineColor,
        getLineWidth: fd.line_width || 1,
        pointRadiusScale: fd.point_radius_scale,
        lineWidthUnits: fd.line_width_unit,
        ...commonLayerProps({
            formData: fd,
            setTooltip,
            setTooltipContent,
            setDataMask,
            filterState,
            onContextMenu,
            emitCrossFilters,
        }),
    });
};
export function getPoints(data) {
    return data.reduce((acc, feature) => {
        const bounds = geojsonExtent(feature);
        if (bounds) {
            return [...acc, [bounds[0], bounds[1]], [bounds[2], bounds[3]]];
        }
        return acc;
    }, []);
}
const DeckGLGeoJson = (props) => {
    const containerRef = useRef();
    const setTooltip = useCallback((tooltip) => {
        const { current } = containerRef;
        if (current) {
            current.setTooltip(tooltip);
        }
    }, []);
    const { formData, payload, setControlValue, onAddFilter, height, width } = props;
    const viewport = useMemo(() => {
        if (formData.autozoom) {
            const points = getPoints(payload.data.features) || [];
            if (points.length) {
                return fitViewport(props.viewport, {
                    width,
                    height,
                    points: getPoints(payload.data.features) || [],
                });
            }
        }
        return props.viewport;
    }, [
        formData.autozoom,
        height,
        payload?.data?.features,
        props.viewport,
        width,
    ]);
    const layer = getLayer({
        onContextMenu: props.onContextMenu,
        filterState: props.filterState,
        setDataMask: props.setDataMask,
        setTooltip,
        onAddFilter,
        payload,
        formData,
        emitCrossFilters: props.emitCrossFilters,
    });
    return (_jsx(DeckGLContainerStyledWrapper, { ref: containerRef, mapboxApiAccessToken: payload.data.mapboxApiKey, viewport: viewport, layers: [layer], mapStyle: formData.mapbox_style, setControlValue: setControlValue, height: height, width: width }));
};
export default memo(DeckGLGeoJson);
//# sourceMappingURL=Geojson.js.map