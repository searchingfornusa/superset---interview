declare const layerGenerators: {
    deck_grid: import("../factory").GetLayerType<import("@deck.gl/aggregation-layers").GridLayer<any, {}>>;
    deck_screengrid: import("../factory").GetLayerType<import("@deck.gl/aggregation-layers").ScreenGridLayer<any, {}>>;
    deck_path: import("../factory").GetLayerType<import("@deck.gl/layers").PathLayer<any, {}>>;
    deck_hex: import("../factory").GetLayerType<import("@deck.gl/aggregation-layers").HexagonLayer<any, {}>>;
    deck_scatter: import("../factory").GetLayerType<import("@deck.gl/layers").ScatterplotLayer<any, {}>>;
    deck_geojson: import("../factory").GetLayerType<import("@deck.gl/layers").GeoJsonLayer<any, {}>>;
    deck_arc: import("../factory").GetLayerType<import("@deck.gl/layers").ArcLayer<any, {}>>;
    deck_polygon: import("../factory").GetLayerType<import("@deck.gl/layers").PolygonLayer<any, {}>>;
    deck_heatmap: import("../factory").GetLayerType<import("@deck.gl/aggregation-layers").HeatmapLayer<any, {}>>;
    deck_contour: import("../factory").GetLayerType<import("@deck.gl/aggregation-layers").ContourLayer<any, {}>>;
};
export default layerGenerators;
//# sourceMappingURL=index.d.ts.map