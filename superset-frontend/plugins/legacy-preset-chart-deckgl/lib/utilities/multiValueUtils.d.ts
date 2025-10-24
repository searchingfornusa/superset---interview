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
import { QueryFormData } from '@superset-ui/core';
interface TooltipItem {
    item_type?: string;
    column_name?: string;
    metric_name?: string;
    label?: string;
    verbose_name?: string;
}
export declare const AGGREGATED_DECK_GL_CHART_TYPES: string[];
export declare const NON_AGGREGATED_DECK_GL_CHART_TYPES: string[];
export declare function isAggregatedDeckGLChart(vizType: string): boolean;
export declare function fieldHasMultipleValues(item: TooltipItem | string, formData: QueryFormData): boolean;
export declare function createDefaultTemplateWithLimits(tooltipContents: (TooltipItem | string)[], formData: QueryFormData): string;
export declare const MULTI_VALUE_WARNING_MESSAGE = "This metric or column contains many values, they may not be able to be all displayed in the tooltip";
export {};
//# sourceMappingURL=multiValueUtils.d.ts.map