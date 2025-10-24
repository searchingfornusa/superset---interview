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
import { QueryObjectFilterClause, QueryFormColumn } from '@superset-ui/core';
export declare function addJsColumnsToColumns(columns: string[], jsColumns?: string[], existingColumns?: string[]): string[];
export declare function addNullFilters(filters: QueryObjectFilterClause[], columnNames: string[]): QueryObjectFilterClause[];
export declare function addMetricNullFilter(filters: QueryObjectFilterClause[], metric?: string): QueryObjectFilterClause[];
export declare function ensureColumnsUnique(columns: string[]): string[];
export declare function addColumnsIfNotExists(baseColumns: string[], newColumns: string[]): string[];
export declare function processMetricsArray(metrics: (string | undefined)[]): string[];
export declare function extractTooltipColumns(tooltipContents?: unknown[]): string[];
export declare function addTooltipColumnsToQuery(baseColumns: QueryFormColumn[], tooltipContents?: unknown[]): QueryFormColumn[];
//# sourceMappingURL=buildQueryUtils.d.ts.map