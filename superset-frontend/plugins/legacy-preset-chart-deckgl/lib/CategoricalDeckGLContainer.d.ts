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
/// <reference types="react" />
import { Datasource, FilterState, HandlerFunction, JsonObject, JsonValue, QueryFormData, SetDataMaskHook } from '@superset-ui/core';
import { Viewport } from './utils/fitViewport';
import { GetLayerType } from './factory';
import { Point } from './types';
export type CategoricalDeckGLContainerProps = {
    datasource: Datasource;
    formData: QueryFormData;
    mapboxApiKey: string;
    getPoints: (data: JsonObject[]) => Point[];
    height: number;
    width: number;
    viewport: Viewport;
    getLayer: GetLayerType<unknown>;
    getHighlightLayer?: GetLayerType<unknown>;
    payload: JsonObject;
    onAddFilter?: HandlerFunction;
    setControlValue: (control: string, value: JsonValue) => void;
    filterState: FilterState;
    setDataMask: SetDataMaskHook;
    onContextMenu: HandlerFunction;
    emitCrossFilters: boolean;
};
declare const _default: import("react").MemoExoticComponent<(props: CategoricalDeckGLContainerProps) => import("@emotion/react/jsx-runtime").JSX.Element>;
export default _default;
//# sourceMappingURL=CategoricalDeckGLContainer.d.ts.map