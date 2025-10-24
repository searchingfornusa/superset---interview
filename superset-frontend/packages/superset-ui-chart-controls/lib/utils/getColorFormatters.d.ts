import { DataRecord } from '@superset-ui/core';
import { ColorFormatters, ConditionalFormattingConfig } from '../types';
export declare const round: (num: number, precision?: number) => number;
export declare const getOpacity: (value: number | string, cutoffPoint: number | string, extremeValue: number | string, minOpacity?: number, maxOpacity?: number) => number;
export declare const getColorFunction: ({ operator, targetValue, targetValueLeft, targetValueRight, colorScheme, }: ConditionalFormattingConfig, columnValues: number[] | string[], alpha?: boolean) => (value: number | string) => string | undefined;
export declare const getColorFormatters: (columnConfig: ConditionalFormattingConfig[] | undefined, data: DataRecord[], alpha?: boolean) => ColorFormatters;
//# sourceMappingURL=getColorFormatters.d.ts.map