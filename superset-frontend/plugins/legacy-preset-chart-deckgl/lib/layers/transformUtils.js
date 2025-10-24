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
import { getMetricLabel } from '@superset-ui/core';
import { getMapboxApiKey } from './spatialUtils';
const NOOP = () => { };
export function extractHooks(hooks) {
    return {
        onAddFilter: hooks?.onAddFilter || NOOP,
        onContextMenu: hooks?.onContextMenu || NOOP,
        setControlValue: hooks?.setControlValue || NOOP,
        setDataMask: hooks?.setDataMask || NOOP,
    };
}
export function createBaseTransformResult(chartProps, features, metricLabels) {
    const { datasource, height, queriesData, rawFormData: formData, width, filterState, emitCrossFilters, } = chartProps;
    const hooks = extractHooks(chartProps.hooks);
    const queryData = queriesData[0];
    return {
        datasource,
        emitCrossFilters,
        formData,
        height,
        ...hooks,
        payload: {
            ...queryData,
            data: {
                features,
                mapboxApiKey: getMapboxApiKey(),
                metricLabels: metricLabels || [],
            },
        },
        filterState,
        viewport: {
            ...formData.viewport,
            height,
            width,
        },
        width,
        setTooltip: NOOP,
    };
}
export function getRecordsFromQuery(queriesData) {
    return queriesData[0]?.data || [];
}
export function parseMetricValue(value) {
    if (value == null)
        return undefined;
    const parsed = parseFloat(String(value));
    return Number.isNaN(parsed) ? undefined : parsed;
}
export function addPropertiesToFeature(feature, record, excludeKeys) {
    const result = { ...feature };
    Object.keys(record).forEach(key => {
        if (!excludeKeys.has(key)) {
            result[key] = record[key];
        }
    });
    return result;
}
export function getMetricLabelFromFormData(metric) {
    if (!metric)
        return undefined;
    if (typeof metric === 'string')
        return getMetricLabel(metric);
    return metric.value ? getMetricLabel(metric.value) : undefined;
}
//# sourceMappingURL=transformUtils.js.map