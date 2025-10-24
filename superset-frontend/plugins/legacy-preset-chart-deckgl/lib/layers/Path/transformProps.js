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
import { DTTM_ALIAS } from '@superset-ui/core';
import { addJsColumnsToExtraProps } from '../spatialUtils';
import { createBaseTransformResult, getRecordsFromQuery, getMetricLabelFromFormData, parseMetricValue, addPropertiesToFeature, } from '../transformUtils';
const decoders = {
    json: (data) => {
        try {
            const parsed = JSON.parse(data);
            return Array.isArray(parsed) ? parsed : [];
        }
        catch (error) {
            return [];
        }
    },
    polyline: (data) => {
        try {
            if (typeof window !== 'undefined' && window.polyline) {
                return window.polyline.decode(data);
            }
            return [];
        }
        catch (error) {
            return [];
        }
    },
    geohash: (data) => {
        try {
            if (typeof window !== 'undefined' && window.geohash) {
                const decoded = window.geohash.decode(data);
                return [[decoded.longitude, decoded.latitude]];
            }
            return [];
        }
        catch (error) {
            return [];
        }
    },
};
function processPathData(records, lineColumn, lineType = 'json', reverseLongLat = false, metricLabel, jsColumns) {
    if (!records.length || !lineColumn) {
        return [];
    }
    const decoder = decoders[lineType] || decoders.json;
    const excludeKeys = new Set([
        lineType !== 'geohash' ? lineColumn : undefined,
        'timestamp',
        DTTM_ALIAS,
        metricLabel,
        ...(jsColumns || []),
    ].filter(Boolean));
    return records.map(record => {
        const lineData = record[lineColumn];
        let path = [];
        if (lineData) {
            path = decoder(String(lineData));
            if (reverseLongLat && path.length > 0) {
                path = path.map(([lng, lat]) => [lat, lng]);
            }
        }
        let feature = {
            path,
            timestamp: record[DTTM_ALIAS],
            extraProps: {},
        };
        if (metricLabel && record[metricLabel] != null) {
            const metricValue = parseMetricValue(record[metricLabel]);
            if (metricValue !== undefined) {
                feature.metric = metricValue;
            }
        }
        feature = addJsColumnsToExtraProps(feature, record, jsColumns);
        feature = addPropertiesToFeature(feature, record, excludeKeys);
        return feature;
    });
}
export default function transformProps(chartProps) {
    const { rawFormData: formData } = chartProps;
    const { line_column, line_type = 'json', metric, reverse_long_lat = false, js_columns, } = formData;
    const metricLabel = getMetricLabelFromFormData(metric);
    const records = getRecordsFromQuery(chartProps.queriesData);
    const features = processPathData(records, line_column || '', line_type, reverse_long_lat, metricLabel, js_columns).reverse();
    return createBaseTransformResult(chartProps, features, metricLabel ? [metricLabel] : []);
}
//# sourceMappingURL=transformProps.js.map