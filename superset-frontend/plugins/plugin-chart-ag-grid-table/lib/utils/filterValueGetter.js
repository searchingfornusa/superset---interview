const filterValueGetter = (params) => {
    const raw = params.data[params.colDef.field];
    const formatter = params.colDef.valueFormatter;
    if (!raw || !formatter)
        return null;
    const formatted = formatter({
        value: raw,
    });
    const numeric = parseFloat(String(formatted).replace('%', '').trim());
    return Number.isNaN(numeric) ? null : numeric;
};
export default filterValueGetter;
//# sourceMappingURL=filterValueGetter.js.map