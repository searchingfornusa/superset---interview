import { processSpatialData } from '../spatialUtils';
import { createBaseTransformResult, getRecordsFromQuery, getMetricLabelFromFormData, parseMetricValue, addPropertiesToFeature, } from '../transformUtils';
function processScatterData(records, spatial, radiusMetricLabel, categoryColumn, jsColumns) {
    if (!spatial || !records.length) {
        return [];
    }
    const spatialFeatures = processSpatialData(records, spatial);
    const excludeKeys = new Set([
        'position',
        'weight',
        'extraProps',
        ...(spatial
            ? [
                spatial.lonCol,
                spatial.latCol,
                spatial.lonlatCol,
                spatial.geohashCol,
            ].filter(Boolean)
            : []),
        radiusMetricLabel,
        categoryColumn,
        ...(jsColumns || []),
    ]);
    return spatialFeatures.map(feature => {
        let scatterPoint = {
            position: feature.position,
            extraProps: feature.extraProps || {},
        };
        if (radiusMetricLabel && feature[radiusMetricLabel] != null) {
            const radiusValue = parseMetricValue(feature[radiusMetricLabel]);
            if (radiusValue !== undefined) {
                scatterPoint.radius = radiusValue;
                scatterPoint.metric = radiusValue;
            }
        }
        if (categoryColumn && feature[categoryColumn] != null) {
            scatterPoint.cat_color = String(feature[categoryColumn]);
        }
        scatterPoint = addPropertiesToFeature(scatterPoint, feature, excludeKeys);
        return scatterPoint;
    });
}
export default function transformProps(chartProps) {
    const { rawFormData: formData } = chartProps;
    const { spatial, point_radius_fixed, category_name, js_columns } = formData;
    const radiusMetricLabel = getMetricLabelFromFormData(point_radius_fixed);
    const records = getRecordsFromQuery(chartProps.queriesData);
    const features = processScatterData(records, spatial, radiusMetricLabel, category_name, js_columns);
    return createBaseTransformResult(chartProps, features, radiusMetricLabel ? [radiusMetricLabel] : []);
}
//# sourceMappingURL=transformProps.js.map