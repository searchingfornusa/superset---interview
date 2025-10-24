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
import { ScatterplotLayer } from '@deck.gl/layers';
import { t } from '@superset-ui/core';
import { isPointInBonds } from '../../utilities/utils';
import { commonLayerProps } from '../common';
import { createCategoricalDeckGLComponent } from '../../factory';
import { createTooltipContent } from '../../utilities/tooltipUtils';
import TooltipRow from '../../TooltipRow';
import { unitToRadius } from '../../utils/geo';
import { HIGHLIGHT_COLOR_ARRAY } from '../../utils';
function getMetricLabel(metric) {
    if (typeof metric === 'string') {
        return metric;
    }
    if (metric?.label) {
        return metric.label;
    }
    if (metric?.verbose_name) {
        return metric.verbose_name;
    }
    return metric?.value || 'Metric';
}
function setTooltipContent(formData, verboseMap) {
    const defaultTooltipGenerator = (o) => {
        const label = verboseMap?.[formData.point_radius_fixed.value] ||
            getMetricLabel(formData.point_radius_fixed?.value);
        return (_jsxs("div", { className: "deckgl-tooltip", children: [_jsx(TooltipRow, { label: `${t('Longitude and Latitude')}: `, value: `${o.object?.position?.[0]}, ${o.object?.position?.[1]}` }), o.object?.cat_color && (_jsx(TooltipRow, { label: `${t('Category')}: `, value: `${o.object?.cat_color}` })), o.object?.metric && (_jsx(TooltipRow, { label: `${label}: `, value: `${o.object?.metric}` }))] }));
    };
    return createTooltipContent(formData, defaultTooltipGenerator);
}
export function getPoints(data) {
    return data.map(d => d.position);
}
export const getLayer = function ({ formData, payload, setTooltip, setDataMask, filterState, onContextMenu, datasource, emitCrossFilters, }) {
    const fd = formData;
    const dataWithRadius = payload.data.features.map((d) => {
        let radius = unitToRadius(fd.point_unit, d.radius) || 10;
        if (fd.multiplier) {
            radius *= fd.multiplier;
        }
        if (d.color) {
            return { ...d, radius };
        }
        const c = fd.color_picker || { r: 0, g: 0, b: 0, a: 1 };
        const color = [c.r, c.g, c.b, c.a * 255];
        return { ...d, radius, color };
    });
    return new ScatterplotLayer({
        id: `scatter-layer-${fd.slice_id}`,
        data: dataWithRadius,
        fp64: true,
        getFillColor: (d) => d.color,
        getRadius: (d) => d.radius,
        radiusMinPixels: Number(fd.min_radius) || undefined,
        radiusMaxPixels: Number(fd.max_radius) || undefined,
        stroked: false,
        ...commonLayerProps({
            formData: fd,
            setTooltip,
            setTooltipContent: setTooltipContent(fd, datasource?.verboseMap),
            setDataMask,
            filterState,
            onContextMenu,
            emitCrossFilters,
        }),
        opacity: filterState?.value ? 0.3 : 1,
    });
};
export const getHighlightLayer = function ({ formData, payload, filterState, }) {
    const fd = formData;
    const dataWithRadius = payload.data.features.map((d) => {
        let radius = unitToRadius(fd.point_unit, d.radius) || 10;
        if (fd.multiplier) {
            radius *= fd.multiplier;
        }
        return { ...d, radius };
    });
    const dataInside = dataWithRadius.filter((d) => isPointInBonds(d.position, filterState?.value));
    return new ScatterplotLayer({
        id: `scatter-highlight-layer-${fd.slice_id}`,
        data: dataInside,
        fp64: true,
        getFillColor: () => HIGHLIGHT_COLOR_ARRAY,
        getRadius: (d) => d.radius,
        radiusMinPixels: Number(fd.min_radius) || undefined,
        radiusMaxPixels: Number(fd.max_radius) || undefined,
        stroked: false,
    });
};
export default createCategoricalDeckGLComponent(getLayer, getPoints, getHighlightLayer);
//# sourceMappingURL=Scatter.js.map