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
import { JsonObject, QueryFormData } from '@superset-ui/core';
export declare const CommonTooltipRows: {
    position: (o: JsonObject, position?: [number, number]) => import("@emotion/react/jsx-runtime").JSX.Element;
    arcPositions: (o: JsonObject) => import("@emotion/react/jsx-runtime").JSX.Element;
    centroid: (o: JsonObject) => import("@emotion/react/jsx-runtime").JSX.Element;
    category: (o: JsonObject) => import("@emotion/react/jsx-runtime").JSX.Element | null;
    metric: (o: JsonObject, formData: QueryFormData, verboseMap?: Record<string, string>) => import("@emotion/react/jsx-runtime").JSX.Element | null;
};
export declare function createHandlebarsTooltipData(o: JsonObject, formData: QueryFormData): Record<string, any>;
export declare function generateEnhancedDefaultTemplate(tooltipContents: any[], formData: QueryFormData): string;
export declare function useTooltipContent(formData: QueryFormData, defaultTooltipGenerator: (o: JsonObject) => JSX.Element): (o: JsonObject) => import("@emotion/react/jsx-runtime").JSX.Element;
export declare function createTooltipContent(formData: QueryFormData, defaultTooltipGenerator: (o: JsonObject) => JSX.Element): (o: JsonObject) => import("@emotion/react/jsx-runtime").JSX.Element;
//# sourceMappingURL=tooltipUtils.d.ts.map