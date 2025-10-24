export interface JsonValidationAnnotation {
    type: 'error' | 'warning' | 'info';
    row: number;
    column: number;
    text: string;
}
export interface UseJsonValidationOptions {
    /** Whether to enable JSON validation. Default: true */
    enabled?: boolean;
    /** Custom error message prefix. Default: 'Invalid JSON' */
    errorPrefix?: string;
}
/**
 * Hook for JSON validation that returns AceEditor-compatible annotations.
 * Based on the SQL Lab validation pattern.
 *
 * @param jsonValue - The JSON string to validate
 * @param options - Validation options
 * @returns Array of annotation objects for AceEditor
 */
export declare function useJsonValidation(jsonValue?: string, options?: UseJsonValidationOptions): JsonValidationAnnotation[];
//# sourceMappingURL=useJsonValidation.d.ts.map