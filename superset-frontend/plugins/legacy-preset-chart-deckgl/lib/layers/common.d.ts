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
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS
 * OF ANY KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { ReactNode } from 'react';
import { CategoricalColorScale, FilterState, HandlerFunction, JsonObject, JsonValue, QueryFormData, SetDataMaskHook } from '@superset-ui/core';
import { Layer, Color } from '@deck.gl/core';
import { ScaleLinear } from 'd3-scale';
import { ColorBreakpointType } from '../types';
import { TooltipProps } from '../components/Tooltip';
import { ColorSchemeType } from '../utilities/utils';
export declare function commonLayerProps({ formData, setDataMask, setTooltip, setTooltipContent, onSelect, onContextMenu, filterState, emitCrossFilters, }: {
    formData: QueryFormData;
    setDataMask?: SetDataMaskHook;
    setTooltip: (tooltip: TooltipProps['tooltip']) => void;
    setTooltipContent: (content: JsonObject) => ReactNode;
    onSelect?: (value: JsonValue) => void;
    filterState?: FilterState;
    onContextMenu?: HandlerFunction;
    emitCrossFilters?: boolean;
}): {
    onClick: (info: {
        color: Uint8Array | null;
        layer: Layer<{}> | null;
        sourceLayer?: Layer<{}> | null | undefined;
        viewport?: import("@deck.gl/core").Viewport | undefined;
        index: number;
        picked: boolean;
        object?: any;
        x: number;
        y: number;
        pixel?: [number, number] | undefined;
        coordinate?: number[] | undefined;
        devicePixel?: [number, number] | undefined;
        pixelRatio: number;
    }, pickingEvent: any) => boolean;
    onHover: ((o: JsonObject) => boolean) | undefined;
    pickable: boolean;
};
export declare function getAggFunc(type?: string, accessor?: ((object: any) => number | undefined) | null): (arr: number[]) => number | number[] | undefined;
export declare const getColorForBreakpoints: (aggFunc: (arr: number[]) => number | number[] | undefined, point: number[], colorBreakpoints: ColorBreakpointType[]) => number | undefined;
export declare const getColorRange: ({ colorSchemeType, fixedColor, colorBreakpoints, colorScale, defaultBreakpointsColor, }: {
    colorSchemeType: ColorSchemeType;
    defaultBreakpointsColor: {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    fixedColor?: {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    colorBreakpoints?: ColorBreakpointType[];
    colorScale?: CategoricalColorScale | ScaleLinear<string, string>;
}) => Color[] | undefined;
//# sourceMappingURL=common.d.ts.map