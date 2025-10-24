/// <reference types="react" />
export type SupportedLanguage = 'sql' | 'htmlbars' | 'markdown' | 'json';
export interface CodeSyntaxHighlighterProps {
    children: string;
    language?: SupportedLanguage;
    customStyle?: React.CSSProperties;
    showLineNumbers?: boolean;
    wrapLines?: boolean;
    style?: any;
}
/**
 * A themed syntax highlighter component that automatically adapts to Superset's current theme.
 * Supports light/dark mode switching and provides consistent styling across the application.
 * Languages are loaded lazily to improve initial page load performance.
 * Uses ultra-neutral themes for professional, consistent appearance.
 */
export declare const CodeSyntaxHighlighter: React.FC<CodeSyntaxHighlighterProps>;
/**
 * Utility function to preload specific languages if needed
 * This can be called strategically in components that know they'll need certain languages
 */
export declare const preloadLanguages: (languages: SupportedLanguage[]) => Promise<void>;
export default CodeSyntaxHighlighter;
//# sourceMappingURL=index.d.ts.map