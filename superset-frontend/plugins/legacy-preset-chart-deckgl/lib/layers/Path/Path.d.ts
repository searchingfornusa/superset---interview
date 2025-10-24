/// <reference types="react" />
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
import { JsonObject } from '@superset-ui/core';
import { GetLayerType } from '../../factory';
import { Point } from '../../types';
export declare const getLayer: GetLayerType<PathLayer>;
export declare function getPoints(data: JsonObject[]): Point[];
export declare const getHighlightLayer: GetLayerType<PathLayer>;
declare const _default: import("react").MemoExoticComponent<(props: {
    datasource: import("@superset-ui/core").Datasource;
    formData: import("@superset-ui/core").SqlaFormData;
    height: number;
    onAddFilter: import("@superset-ui/core").HandlerFunction;
    onContextMenu: import("@superset-ui/core").HandlerFunction;
    payload: JsonObject;
    setControlValue: () => void;
    viewport: import("../../utils/fitViewport").Viewport;
    width: number;
    filterState: import("@superset-ui/core").FilterState;
    setDataMask: import("@superset-ui/core").SetDataMaskHook;
    emitCrossFilters: boolean;
}) => import("@emotion/react/jsx-runtime").JSX.Element>;
export default _default;
//# sourceMappingURL=Path.d.ts.map