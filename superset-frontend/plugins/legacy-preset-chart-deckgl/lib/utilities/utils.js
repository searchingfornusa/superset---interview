export const COLOR_SCHEME_TYPES = {
    fixed_color: 'fixed_color',
    categorical_palette: 'categorical_palette',
    linear_palette: 'linear_palette',
    color_breakpoints: 'color_breakpoints',
};
export function formatSelectOptions(options) {
    return options.map(opt => [opt, opt.toString()]);
}
export const isColorSchemeTypeVisible = (controls, colorSchemeType) => controls.color_scheme_type?.value === colorSchemeType;
export const isPointInBonds = (position, area) => {
    const [lon, lat] = position;
    const fromLonLat = area[0];
    const toLatLon = area[1];
    return (lon >= fromLonLat[0] &&
        lon <= toLatLon[0] &&
        lat >= fromLonLat[1] &&
        lat <= toLatLon[1]);
};
//# sourceMappingURL=utils.js.map