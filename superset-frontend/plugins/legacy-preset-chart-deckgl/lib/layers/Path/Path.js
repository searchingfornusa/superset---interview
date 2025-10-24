import { jsxs as _jsxs } from "@emotion/react/jsx-runtime";
/* eslint-disable react/no-array-index-key */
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
import { PathLayer } from '@deck.gl/layers';
import { commonLayerProps } from '../common';
import sandboxedEval from '../../utils/sandbox';
import { createDeckGLComponent } from '../../factory';
import { createTooltipContent, CommonTooltipRows, } from '../../utilities/tooltipUtils';
import { HIGHLIGHT_COLOR_ARRAY } from '../../utils';
function setTooltipContent(formData) {
    const defaultTooltipGenerator = (o) => (_jsxs("div", { className: "deckgl-tooltip", children: [CommonTooltipRows.position(o), CommonTooltipRows.category(o)] }));
    return createTooltipContent(formData, defaultTooltipGenerator);
}
export const getLayer = function ({ formData, payload, onContextMenu, filterState, setDataMask, setTooltip, emitCrossFilters, }) {
    const fd = formData;
    const c = fd.color_picker;
    const fixedColor = [c.r, c.g, c.b, 255 * c.a];
    let data = payload.data.features.map((feature) => ({
        ...feature,
        path: feature.path,
        width: fd.line_width,
        color: fixedColor,
    }));
    if (fd.js_data_mutator) {
        const jsFnMutator = sandboxedEval(fd.js_data_mutator);
        data = jsFnMutator(data);
    }
    return new PathLayer({
        id: `path-layer-${fd.slice_id}`,
        getColor: (d) => d.color,
        getPath: (d) => d.path,
        getWidth: (d) => d.width,
        data,
        rounded: true,
        widthScale: 1,
        widthUnits: fd.line_width_unit,
        ...commonLayerProps({
            formData: fd,
            setTooltip,
            setTooltipContent: setTooltipContent(fd),
            setDataMask,
            filterState,
            onContextMenu,
            emitCrossFilters,
        }),
        opacity: filterState?.value ? 0.3 : 1,
    });
};
export function getPoints(data) {
    let points = [];
    data.forEach(d => {
        points = points.concat(d.path);
    });
    return points;
}
export const getHighlightLayer = function ({ formData, payload, filterState, }) {
    const fd = formData;
    const fixedColor = HIGHLIGHT_COLOR_ARRAY;
    let data = payload.data.features.map((feature) => ({
        ...feature,
        path: feature.path,
        width: fd.line_width,
        color: fixedColor,
    }));
    if (fd.js_data_mutator) {
        const jsFnMutator = sandboxedEval(fd.js_data_mutator);
        data = jsFnMutator(data);
    }
    const filteredData = data.filter((d) => JSON.stringify(d.path).replaceAll(' ', '') === filterState?.value[0]);
    return new PathLayer({
        id: `path-highlight-layer-${fd.slice_id}`,
        getColor: () => HIGHLIGHT_COLOR_ARRAY,
        getPath: (d) => d.path,
        getWidth: (d) => d.width,
        data: filteredData,
        rounded: true,
        widthScale: 1,
        widthUnits: fd.line_width_unit,
    });
};
export default createDeckGLComponent(getLayer, getPoints, getHighlightLayer);
//# sourceMappingURL=Path.js.map