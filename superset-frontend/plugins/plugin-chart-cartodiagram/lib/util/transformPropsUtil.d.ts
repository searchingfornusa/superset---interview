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
import { ChartProps, DataRecord } from '@superset-ui/core';
import { LocationConfigMapping, SelectedChartConfig, ChartConfig } from '../types';
/**
 * Get the indices of columns where the title is a geojson.
 *
 * @param columns List of column names.
 * @returns List of indices containing geojsonColumns.
 */
export declare const getGeojsonColumns: (columns: string[]) => number[];
/**
 * Create a column name ignoring provided indices.
 *
 * @param columns List of column names.
 * @param ignoreIdx List of indices to ignore.
 * @returns Column name.
 */
export declare const createColumnName: (columns: string[], ignoreIdx: number[]) => string;
/**
 * Group data by location for data providing a generic
 * x-axis.
 *
 * @param data The data to group.
 * @param params The data params.
 * @returns Data grouped by location.
 */
export declare const groupByLocationGenericX: (data: DataRecord[], params: SelectedChartConfig['params'], queryData: any) => LocationConfigMapping;
/**
 * Group data by location.
 *
 * @param data The incoming dataset
 * @param geomColumn The name of the geometry column
 * @returns The grouped data
 */
export declare const groupByLocation: (data: DataRecord[], geomColumn: string) => LocationConfigMapping;
/**
 * Strips the geom from colnames and coltypes.
 *
 * @param queryData The querydata.
 * @param geomColumn Name of the geom column.
 * @returns colnames and coltypes without the geom.
 */
export declare const stripGeomFromColnamesAndTypes: (queryData: any, geomColumn: string) => {
    colnames: string[];
    coltypes: number[];
};
/**
 * Strips the geom from labelMap.
 *
 * @param queryData The querydata.
 * @param geomColumn Name of the geom column.
 * @returns labelMap without the geom column.
 */
export declare const stripGeomColumnFromLabelMap: (labelMap: {
    [key: string]: string[];
}, geomColumn: string) => Record<string, string[]>;
/**
 * Strip occurrences of the geom column from the query data.
 *
 * @param queryDataClone The query data
 * @param geomColumn The name of the geom column
 * @returns query data without geom column.
 */
export declare const stripGeomColumnFromQueryData: (queryData: any, geomColumn: string) => any;
/**
 * Create the chart configurations depending on the referenced Superset chart.
 *
 * @param selectedChart The configuration of the referenced Superset chart
 * @param geomColumn The name of the geometry column
 * @param chartProps The properties provided within this OL plugin
 * @param chartTransformer The transformer function
 * @returns The chart configurations
 */
export declare const getChartConfigs: (selectedChart: SelectedChartConfig, geomColumn: string, chartProps: ChartProps, chartTransformer: any) => ChartConfig;
/**
 * Return the same chart configuration with parsed values for of the stringified "params" object.
 *
 * @param selectedChart Incoming chart configuration
 * @returns Chart configuration with parsed values for "params"
 */
export declare const parseSelectedChart: (selectedChart: string) => any;
//# sourceMappingURL=transformPropsUtil.d.ts.map