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
export interface DeckPolygonFormData extends SqlaFormData {
    line_column?: string;
    line_type?: string;
    metric?: string;
    point_radius_fixed?: {
        value?: string;
    };
    reverse_long_lat?: boolean;
    filter_nulls?: boolean;
    js_columns?: string[];
    tooltip_contents?: unknown[];
    tooltip_template?: string;
}
export default function buildQuery(formData: DeckPolygonFormData): import("@superset-ui/core").QueryContext;
//# sourceMappingURL=buildQuery.d.ts.map