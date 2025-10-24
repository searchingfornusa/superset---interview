import { CustomCellRendererProps } from '@superset-ui/core/components/ThemedAgGridReact';
import { BasicColorFormatterType, InputColumn } from '../types';
export declare const NumericCellRenderer: (params: CustomCellRendererProps & {
    allowRenderHtml: boolean;
    columns: InputColumn[];
    hasBasicColorFormatters: boolean | undefined;
    col: InputColumn;
    basicColorFormatters: {
        [Key: string]: BasicColorFormatterType;
    }[];
    valueRange: any;
    alignPositiveNegative: boolean;
    colorPositiveNegative: boolean;
}) => import("@emotion/react/jsx-runtime").JSX.Element;
//# sourceMappingURL=NumericCellRenderer.d.ts.map