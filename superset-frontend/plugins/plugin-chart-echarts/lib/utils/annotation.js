/* eslint-disable no-underscore-dangle */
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
import { isEmpty } from 'lodash';
import { AnnotationOpacity, AnnotationType, AxisType, evalExpression, isTableAnnotationLayer, } from '@superset-ui/core';
export function evalFormula(formula, data, xAxis, xAxisType) {
    const { value: expression } = formula;
    return data.map(row => {
        let value = row[xAxis];
        if (xAxisType === AxisType.Time) {
            value = new Date(value).getTime();
        }
        return [value, evalExpression(expression, (value || 0))];
    });
}
export function parseAnnotationOpacity(opacity) {
    switch (opacity) {
        case AnnotationOpacity.Low:
            return 0.2;
        case AnnotationOpacity.Medium:
            return 0.5;
        case AnnotationOpacity.High:
            return 0.8;
        default:
            return 1;
    }
}
const NATIVE_COLUMN_NAMES = {
    descriptionColumns: ['long_descr'],
    intervalEndColumn: 'end_dttm',
    timeColumn: 'start_dttm',
    titleColumn: 'short_descr',
};
export function extractRecordAnnotations(annotationLayer, annotationData) {
    const { name } = annotationLayer;
    const result = annotationData[name];
    const records = result?.records || [];
    const { descriptionColumns = [], intervalEndColumn = '', timeColumn = '', titleColumn = '', } = isTableAnnotationLayer(annotationLayer)
        ? annotationLayer
        : NATIVE_COLUMN_NAMES;
    return records.map(record => ({
        descriptions: descriptionColumns.map(column => (record[column] || '')),
        intervalEnd: (record[intervalEndColumn] || ''),
        time: (record[timeColumn] || ''),
        title: (record[titleColumn] || ''),
    }));
}
export function formatAnnotationLabel(name, title, descriptions = []) {
    const labels = [];
    const titleLabels = [];
    const filteredDescriptions = descriptions.filter(description => !!description);
    if (name)
        titleLabels.push(name);
    if (title)
        titleLabels.push(title);
    if (titleLabels.length > 0)
        labels.push(titleLabels.join(' - '));
    if (filteredDescriptions.length > 0)
        labels.push(filteredDescriptions.join('\n'));
    return labels.join('\n\n');
}
export function extractAnnotationLabels(layers) {
    const formulaAnnotationLabels = layers
        .filter(anno => anno.annotationType === AnnotationType.Formula && anno.show)
        .map(anno => anno.name);
    const timeseriesAnnotationLabels = layers
        .filter(anno => anno.annotationType === AnnotationType.Timeseries && anno.show)
        .map(anno => anno.name);
    return formulaAnnotationLabels.concat(timeseriesAnnotationLabels);
}
export function getAnnotationData(chartProps) {
    const data = chartProps?.queriesData[0]?.annotation_data;
    if (!isEmpty(data)) {
        return data;
    }
    return {};
}
//# sourceMappingURL=annotation.js.map