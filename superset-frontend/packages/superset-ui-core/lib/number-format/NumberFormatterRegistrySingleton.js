import { makeSingleton } from '../utils';
import NumberFormatterRegistry from './NumberFormatterRegistry';
const getInstance = makeSingleton(NumberFormatterRegistry);
export default getInstance;
export function getNumberFormatter(format) {
    return getInstance().get(format);
}
export function setD3Format(d3Format) {
    getInstance().setD3Format(d3Format);
}
export function formatNumber(format, value) {
    return getInstance().format(format, value);
}
//# sourceMappingURL=NumberFormatterRegistrySingleton.js.map