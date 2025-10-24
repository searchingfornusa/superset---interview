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
import type { CallbackDataParams } from 'echarts/types/src/util/types';
import { QueryFormColumn, QueryFormMetric } from '@superset-ui/core';
import { Refs } from '../types';
export declare function getDefaultTooltip(refs: Refs): {
    appendToBody: boolean;
    borderColor: string;
    className: string;
    position: (canvasMousePos: [number, number], params: CallbackDataParams, tooltipDom: HTMLDivElement | null, rect: any, sizes: {
        contentSize: [
            number,
            number
        ];
        viewSize: [
            number,
            number
        ];
    }) => number[];
};
export declare function getTooltipLabels({ tooltipMetrics, tooltipColumns, }: {
    tooltipMetrics?: QueryFormMetric[];
    tooltipColumns?: QueryFormColumn[];
}): string[];
//# sourceMappingURL=tooltip.d.ts.map