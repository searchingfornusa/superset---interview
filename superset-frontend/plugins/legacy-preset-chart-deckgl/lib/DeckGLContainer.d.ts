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
import { ReactNode } from 'react';
import type { Layer } from '@deck.gl/core';
import { JsonValue } from '@superset-ui/core';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Viewport } from './utils/fitViewport';
export type DeckGLContainerProps = {
    viewport: Viewport;
    setControlValue?: (control: string, value: JsonValue) => void;
    mapStyle?: string;
    mapboxApiAccessToken: string;
    children?: ReactNode;
    width: number;
    height: number;
    layers: (Layer | (() => Layer))[];
    onViewportChange?: (viewport: Viewport) => void;
};
export declare const DeckGLContainer: import("react").MemoExoticComponent<import("react").ForwardRefExoticComponent<DeckGLContainerProps & import("react").RefAttributes<unknown>>>;
export declare const DeckGLContainerStyledWrapper: import("@emotion/styled").StyledComponent<DeckGLContainerProps & import("react").RefAttributes<unknown> & {
    theme?: import("@emotion/react").Theme | undefined;
}, {}, {}>;
export type DeckGLContainerHandle = typeof DeckGLContainer & {
    setTooltip: (tooltip: ReactNode) => void;
};
//# sourceMappingURL=DeckGLContainer.d.ts.map