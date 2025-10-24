import { addJsColumnsToExtraProps } from '../spatialUtils';
import { createBaseTransformResult, getRecordsFromQuery, getMetricLabelFromFormData, parseMetricValue, addPropertiesToFeature, } from '../transformUtils';
function processPolygonData(records, formData) {
    const { line_column, line_type, metric, point_radius_fixed, reverse_long_lat, js_columns, } = formData;
    if (!line_column || !records.length) {
        return [];
    }
    const metricLabel = getMetricLabelFromFormData(metric);
    const elevationLabel = getMetricLabelFromFormData(point_radius_fixed);
    const excludeKeys = new Set([line_column, ...(js_columns || [])]);
    return records
        .map(record => {
        let feature = {
            extraProps: {},
            metrics: {},
        };
        feature = addJsColumnsToExtraProps(feature, record, js_columns);
        const updatedFeature = addPropertiesToFeature(feature, record, excludeKeys);
        feature = updatedFeature;
        const rawPolygonData = record[line_column];
        if (!rawPolygonData) {
            return null;
        }
        try {
            let polygonCoords;
            switch (line_type) {
                case 'json': {
                    const parsed = typeof rawPolygonData === 'string'
                        ? JSON.parse(rawPolygonData)
                        : rawPolygonData;
                    if (parsed.coordinates) {
                        polygonCoords = parsed.coordinates[0] || parsed.coordinates;
                    }
                    else if (Array.isArray(parsed)) {
                        polygonCoords = parsed;
                    }
                    else {
                        return null;
                    }
                    break;
                }
                case 'geohash':
                case 'zipcode':
                default: {
                    polygonCoords = Array.isArray(rawPolygonData) ? rawPolygonData : [];
                    break;
                }
            }
            if (reverse_long_lat && polygonCoords.length > 0) {
                polygonCoords = polygonCoords.map(coord => [coord[1], coord[0]]);
            }
            feature.polygon = polygonCoords;
            if (elevationLabel && record[elevationLabel] != null) {
                const elevationValue = parseMetricValue(record[elevationLabel]);
                if (elevationValue !== undefined) {
                    feature.elevation = elevationValue;
                }
            }
            if (metricLabel && record[metricLabel] != null) {
                const metricValue = record[metricLabel];
                if (typeof metricValue === 'string' ||
                    typeof metricValue === 'number') {
                    feature.metrics[metricLabel] = metricValue;
                }
            }
        }
        catch {
            return null;
        }
        return feature;
    })
        .filter((feature) => feature !== null);
}
export default function transformProps(chartProps) {
    const { rawFormData: formData } = chartProps;
    const records = getRecordsFromQuery(chartProps.queriesData);
    const features = processPolygonData(records, formData);
    return createBaseTransformResult(chartProps, features);
}
//# sourceMappingURL=transformProps.js.map