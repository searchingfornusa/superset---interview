export default function transformProps(chartProps) {
    const { width, height, formData, queriesData } = chartProps;
    const data = queriesData[0].data;
    return {
        width,
        height,
        data,
        formData,
    };
}
//# sourceMappingURL=transformProps.js.map