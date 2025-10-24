import { RegistryWithDefaultKey } from '../models';
export default class ColorSchemeRegistry<T> extends RegistryWithDefaultKey<T> {
    constructor();
    get(key?: string, strict?: boolean): T | undefined;
}
//# sourceMappingURL=ColorSchemeRegistry.d.ts.map