import { defaultSchema } from 'rehype-sanitize';
interface SafeMarkdownProps {
    source: string;
    htmlSanitization?: boolean;
    htmlSchemaOverrides?: typeof defaultSchema;
}
export declare function getOverrideHtmlSchema(originalSchema: typeof defaultSchema, htmlSchemaOverrides: SafeMarkdownProps['htmlSchemaOverrides']): import("node_modules/hast-util-sanitize/lib").Schema;
export declare function SafeMarkdown({ source, htmlSanitization, htmlSchemaOverrides, }: SafeMarkdownProps): import("@emotion/react/jsx-runtime").JSX.Element | null;
export {};
//# sourceMappingURL=SafeMarkdown.d.ts.map