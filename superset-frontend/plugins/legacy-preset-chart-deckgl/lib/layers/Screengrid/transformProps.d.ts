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
import { ChartProps } from '@superset-ui/core';
export default function transformProps(chartProps: ChartProps): {
    datasource: import("@superset-ui/core").Datasource;
    emitCrossFilters: boolean | undefined;
    formData: import("@superset-ui/core").PlainObject;
    height: number;
    onAddFilter: (newFilters: import("@superset-ui/core").DataRecordFilters, merge?: boolean | undefined) => void;
    onContextMenu: import("@superset-ui/core").HandlerFunction;
    payload: {
        data: {
            features: import("../spatialUtils").SpatialPoint[];
            mapboxApiKey: string;
            metricLabels: string[];
        };
    } | {
        data: {
            features: import("../spatialUtils").SpatialPoint[];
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
//# sourceMappingURL=transformProps.d.ts.map