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
import { PickingInfo } from '@deck.gl/core';
import { FilterState, QueryObjectFilterClause, SqlaFormData } from '@superset-ui/core';
export declare const spatialTypes: {
    readonly latlong: "latlong";
    readonly delimited: "delimited";
    readonly geohash: "geohash";
};
type SpatialType = (typeof spatialTypes)[keyof typeof spatialTypes];
export type SpatialData = {
    latCol?: string;
    lonCol?: string;
    lonlatCol?: string;
    reverseCheckbox?: boolean;
    delimiter?: string;
    type: SpatialType;
    geohashCol?: string;
    line_column?: string;
};
export interface LayerFormData extends SqlaFormData {
    start_spatial?: SpatialData;
    end_spatial?: SpatialData;
    spatial?: SpatialData;
    line_column?: string;
    geojson?: string;
}
export interface FilterResult {
    filters: QueryObjectFilterClause[];
    values: FilterState;
    customColumnLabel?: string;
}
export interface PositionBounds {
    from: [number, number];
    to: [number, number];
}
export interface ValidatedPickingData {
    position?: [number, number];
    positionBounds?: PositionBounds;
    sourcePosition?: [number, number];
    targetPosition?: [number, number];
    path?: string;
    geometry?: {
        type: string;
        coordinates: number[] | number[][] | number[][][];
    };
}
export declare const getCrossFilterDataMask: ({ data, filterState, formData, }: {
    data: PickingInfo;
    filterState?: FilterState;
    formData: LayerFormData;
}) => {
    dataMask: import("@superset-ui/core").DataMask;
    isCurrentValueSelected?: boolean | undefined;
} | undefined;
export {};
//# sourceMappingURL=crossFiltersDataMask.d.ts.map