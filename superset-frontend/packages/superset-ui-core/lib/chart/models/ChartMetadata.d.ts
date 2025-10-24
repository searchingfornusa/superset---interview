import { Behavior, ChartLabel } from '../types/Base';
import { ParseMethod } from '../../connection';
interface LookupTable {
    [key: string]: boolean;
}
export interface ExampleImage {
    url: string;
    urlDark?: string;
    caption?: string;
}
export interface ChartMetadataConfig {
    name: string;
    canBeAnnotationTypes?: string[];
    credits?: string[];
    description?: string;
    datasourceCount?: number;
    enableNoResults?: boolean;
    supportedAnnotationTypes?: string[];
    thumbnail: string;
    thumbnailDark?: string;
    useLegacyApi?: boolean;
    behaviors?: Behavior[];
    exampleGallery?: ExampleImage[];
    tags?: string[];
    category?: string | null;
    deprecated?: boolean;
    label?: ChartLabel | null;
    labelExplanation?: string | null;
    queryObjectCount?: number;
    dynamicQueryObjectCount?: boolean;
    parseMethod?: ParseMethod;
    suppressContextMenu?: boolean;
}
export default class ChartMetadata {
    name: string;
    canBeAnnotationTypes?: string[];
    canBeAnnotationTypesLookup: LookupTable;
    credits: string[];
    description: string;
    supportedAnnotationTypes: string[];
    thumbnail: string;
    thumbnailDark?: string;
    useLegacyApi: boolean;
    behaviors: Behavior[];
    datasourceCount: number;
    enableNoResults: boolean;
    exampleGallery: ExampleImage[];
    tags: string[];
    category: string | null;
    deprecated?: boolean;
    label?: ChartLabel | null;
    labelExplanation?: string | null;
    queryObjectCount: number;
    dynamicQueryObjectCount: boolean;
    parseMethod: ParseMethod;
    suppressContextMenu?: boolean;
    constructor(config: ChartMetadataConfig);
    canBeAnnotationType(type: string): boolean;
    clone(): ChartMetadata;
}
export {};
//# sourceMappingURL=ChartMetadata.d.ts.map