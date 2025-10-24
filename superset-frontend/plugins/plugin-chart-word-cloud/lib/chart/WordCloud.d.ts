/// <reference types="react" />
import { PlainObject, DeriveEncoding } from 'encodable';
import { SupersetTheme } from '@superset-ui/core';
export type Word = {
    text: string;
    size: number;
    x?: number;
    y?: number;
    rotate?: number;
    font?: string;
    weight?: string | number;
};
export declare const ROTATION: {
    flat: () => number;
    random: () => number;
    square: () => number;
};
export type RotationType = keyof typeof ROTATION;
export type WordCloudEncoding = DeriveEncoding<WordCloudEncodingConfig>;
type WordCloudEncodingConfig = {
    color: ['Color', string];
    fontFamily: ['Category', string];
    fontSize: ['Numeric', number];
    fontWeight: ['Category', string | number];
    text: ['Text', string];
};
export interface WordCloudVisualProps {
    encoding?: Partial<WordCloudEncoding>;
    rotation?: RotationType;
}
export interface WordCloudProps extends WordCloudVisualProps {
    data: PlainObject[];
    height: number;
    width: number;
    sliceId: number;
    colorScheme: string;
}
export interface WordCloudState {
    words: Word[];
    scaleFactor: number;
}
declare const _default: import("react").ForwardRefExoticComponent<Pick<Pick<WordCloudProps & Required<WordCloudVisualProps> & {
    theme: SupersetTheme;
}, "data" | "height" | "width" | "sliceId" | "colorScheme" | "theme"> & Partial<Pick<WordCloudProps & Required<WordCloudVisualProps> & {
    theme: SupersetTheme;
}, "encoding" | "rotation">> & Partial<Pick<Required<WordCloudVisualProps>, never>>, "data" | "height" | "width" | "sliceId" | "colorScheme" | "encoding" | "rotation"> & {
    theme?: import("@emotion/react").Theme | undefined;
}>;
export default _default;
//# sourceMappingURL=WordCloud.d.ts.map