import { ColorSchemeGroup } from './types';
export interface ColorSchemeConfig {
    colors: string[];
    description?: string;
    id: string;
    label?: string;
    isDefault?: boolean;
    group?: ColorSchemeGroup;
}
export default class ColorScheme {
    colors: string[];
    description: string;
    id: string;
    label: string;
    isDefault?: boolean;
    group?: ColorSchemeGroup;
    constructor({ colors, description, id, label, isDefault, group, }: ColorSchemeConfig);
}
//# sourceMappingURL=ColorScheme.d.ts.map