import { processSpatialData, addJsColumnsToExtraProps, } from '../spatialUtils';
import { createBaseTransformResult, getRecordsFromQuery, addPropertiesToFeature, } from '../transformUtils';
function processArcData(records, startSpatial, endSpatial, dimension, jsColumns) {
    if (!startSpatial || !endSpatial || !records.length) {
        return [];
    }
    const startFeatures = processSpatialData(records, startSpatial);
    const endFeatures = processSpatialData(records, endSpatial);
    const excludeKeys = new Set(['__timestamp', dimension, ...(jsColumns || [])].filter((key) => key != null));
    return records
        .map((record, index) => {
        const startFeature = startFeatures[index];
        const endFeature = endFeatures[index];
        if (!startFeature || !endFeature) {
            return null;
        }
        let arcPoint = {
            sourcePosition: startFeature.position,
            targetPosition: endFeature.position,
            extraProps: {},
        };
        arcPoint = addJsColumnsToExtraProps(arcPoint, record, jsColumns);
        if (dimension && record[dimension] != null) {
            arcPoint.cat_color = String(record[dimension]);
        }
        // eslint-disable-next-line no-underscore-dangle
        if (record.__timestamp != null) {
            // eslint-disable-next-line no-underscore-dangle
            arcPoint.__timestamp = Number(record.__timestamp);
        }
        arcPoint = addPropertiesToFeature(arcPoint, record, excludeKeys);
        return arcPoint;
    })
        .filter((point) => point !== null);
}
export default function transformProps(chartProps) {
    const { rawFormData: formData } = chartProps;
    const { start_spatial, end_spatial, dimension, js_columns } = formData;
    const records = getRecordsFromQuery(chartProps.queriesData);
    const features = processArcData(records, start_spatial, end_spatial, dimension, js_columns);
    return createBaseTransformResult(chartProps, features);
}
//# sourceMappingURL=transformProps.js.map