/// <reference types="react" />
import { Color } from '@deck.gl/core';
export type LegendProps = {
    format: string | null;
    forceCategorical?: boolean;
    position?: null | 'tl' | 'tr' | 'bl' | 'br';
    categories: Record<string, {
        enabled: boolean;
        color: Color | undefined;
    }>;
    toggleCategory?: (key: string) => void;
    showSingleCategory?: (key: string) => void;
};
declare const _default: import("react").MemoExoticComponent<({ format: d3Format, forceCategorical, position, categories: categoriesObject, toggleCategory, showSingleCategory, }: LegendProps) => import("@emotion/react/jsx-runtime").JSX.Element | null>;
export default _default;
//# sourceMappingURL=Legend.d.ts.map