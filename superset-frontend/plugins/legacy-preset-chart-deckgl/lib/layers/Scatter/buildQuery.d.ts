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
import { SqlaFormData } from '@superset-ui/core';
import { SpatialFormData } from '../spatialUtils';
export interface DeckScatterFormData extends Omit<SpatialFormData, 'color_picker'>, SqlaFormData {
    point_radius_fixed?: {
        value?: string;
    };
    multiplier?: number;
    point_unit?: string;
    min_radius?: number;
    max_radius?: number;
    color_picker?: {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    category_name?: string;
}
export default function buildQuery(formData: DeckScatterFormData): import("@superset-ui/core").QueryContext;
//# sourceMappingURL=buildQuery.d.ts.map