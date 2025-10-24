export function isSavedMetric(metric) {
    return typeof metric === 'string';
}
export function isAdhocMetricSimple(metric) {
    return typeof metric !== 'string' && metric?.expressionType === 'SIMPLE';
}
export function isAdhocMetricSQL(metric) {
    return typeof metric !== 'string' && metric?.expressionType === 'SQL';
}
export function isQueryFormMetric(metric) {
    return (isSavedMetric(metric) ||
        isAdhocMetricSimple(metric) ||
        isAdhocMetricSQL(metric));
}
export default {};
//# sourceMappingURL=Metric.js.map