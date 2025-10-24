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
import { QueryFormData, QueryObjectFilterClause, ChartProps } from '@superset-ui/core';
export interface SpatialConfiguration {
    type: 'latlong' | 'delimited' | 'geohash';
    lonCol?: string;
    latCol?: string;
    lonlatCol?: string;
    geohashCol?: string;
    reverseCheckbox?: boolean;
}
export interface DataRecord {
    [key: string]: string | number | null | undefined;
}
export interface BootstrapData {
    common?: {
        conf?: {
            MAPBOX_API_KEY?: string;
        };
    };
}
export interface SpatialFormData extends QueryFormData {
    spatial: SpatialConfiguration;
    size?: string;
    grid_size?: number;
    js_data_mutator?: string;
    js_agg_function?: string;
    js_columns?: string[];
    color_scheme?: string;
    color_scheme_type?: string;
    color_breakpoints?: number[];
    default_breakpoint_color?: string;
    tooltip_contents?: unknown[];
    tooltip_template?: string;
    color_picker?: string;
}
export interface SpatialPoint {
    position: [number, number];
    weight: number;
    extraProps?: Record<string, unknown>;
    [key: string]: unknown;
}
export declare function getSpatialColumns(spatial: SpatialConfiguration): string[];
export declare function addSpatialNullFilters(spatial: SpatialConfiguration, filters: QueryObjectFilterClause[]): QueryObjectFilterClause[];
export declare function buildSpatialQuery(formData: SpatialFormData): import("@superset-ui/core").QueryContext;
export declare function addJsColumnsToExtraProps<T extends {
    extraProps?: Record<string, unknown>;
}>(feature: T, record: DataRecord, jsColumns?: string[]): T;
export declare function processSpatialData(records: DataRecord[], spatial: SpatialConfiguration, metricLabel?: string, jsColumns?: string[]): SpatialPoint[];
export declare function getMapboxApiKey(mapboxApiKey?: string): string;
export declare function transformSpatialProps(chartProps: ChartProps): {
    datasource: import("@superset-ui/core").Datasource;
    emitCrossFilters: boolean | undefined;
    formData: import("@superset-ui/core").PlainObject;
    height: number;
    onAddFilter: (newFilters: import("@superset-ui/core").DataRecordFilters, merge?: boolean | undefined) => void;
    onContextMenu: import("@superset-ui/core").HandlerFunction;
    payload: {
        data: {
            features: SpatialPoint[];
            mapboxApiKey: string;
            metricLabels: string[];
        };
    } | {
        data: {
            features: SpatialPoint[];
            mapboxApiKey: string;
            metricLabels: string[];
        };
        annotation_data: import("@superset-ui/core").AnnotationData | null;
        cache_key: string | null;
        cache_timeout: number | null;
        cached_dttm: string | null;
        colnames: string[];
        coltypes: import("@apache-superset/core/api/core").GenericDataType[];
        error: string | null;
        is_cached: boolean;
        query: string;
        rowcount: number;
        sql_rowcount: number;
        stacktrace: string | null;
        status: "stopped" | "failed" | "pending" | "running" | "scheduled" | "success" | "timed_out";
        from_dttm: number | null;
        to_dttm: number | null;
        rejected_filters?: any[] | undefined;
        applied_filters?: any[] | undefined;
    };
    setControlValue: import("@superset-ui/core").HandlerFunction;
    filterState: import("@superset-ui/core").FilterState;
    viewport: any;
    width: number;
    setDataMask: import("@superset-ui/core").SetDataMaskHook;
    setTooltip: () => void;
};
//# sourceMappingURL=spatialUtils.d.ts.map