/// <reference types="ace-builds/types/ace-modules" />
/// <reference types="ace-builds" />
/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { ComponentType } from 'react';
import type { Editor as OrigEditor, TextMode as OrigTextMode } from 'brace';
import type AceEditor from 'react-ace';
import type { IAceEditorProps } from 'react-ace';
import { PlaceholderProps } from '@superset-ui/core/components/AsyncEsmComponent';
export { getTooltipHTML } from './Tooltip';
export { useJsonValidation } from './useJsonValidation';
export type { JsonValidationAnnotation, UseJsonValidationOptions, } from './useJsonValidation';
export interface AceCompleterKeywordData {
    name: string;
    value: string;
    score: number;
    meta: string;
    docText?: string;
    docHTML?: string;
}
export type TextMode = OrigTextMode & {
    $id: string;
};
export interface AceCompleter {
    insertMatch: (data?: Editor | {
        value: string;
    } | string, options?: AceCompleterKeywordData) => void;
}
export type Editor = OrigEditor & {
    completer: AceCompleter;
    completers: AceCompleter[];
};
export interface AceCompleterKeyword extends AceCompleterKeywordData {
    completer?: AceCompleter;
}
/**
 * Async loaders to import brace modules. Must manually create call `import(...)`
 * promises because webpack can only analyze async imports statically.
 */
export declare const aceModuleLoaders: {
    'mode/sql': () => Promise<any>;
    'mode/markdown': () => Promise<any>;
    'mode/css': () => Promise<any>;
    'mode/json': () => Promise<any>;
    'mode/yaml': () => Promise<any>;
    'mode/html': () => Promise<any>;
    'mode/javascript': () => Promise<any>;
    'theme/textmate': () => Promise<any>;
    'theme/github': () => Promise<any>;
    'ext/language_tools': () => Promise<any>;
    'ext/searchbox': () => Promise<any>;
};
export type AceModule = keyof typeof aceModuleLoaders;
export type AsyncAceEditorProps = IAceEditorProps & {
    keywords?: AceCompleterKeyword[];
};
export type AceEditorMode = 'sql';
export type AceEditorTheme = 'textmate' | 'github';
export type AsyncAceEditorOptions = {
    defaultMode?: AceEditorMode;
    defaultTheme?: AceEditorTheme;
    defaultTabSize?: number;
    fontFamily?: string;
    placeholder?: ComponentType<PlaceholderProps & Partial<IAceEditorProps>> | null;
};
/**
 * Get an async AceEditor with automatical loading of specified ace modules.
 */
export declare function AsyncAceEditor(aceModules: AceModule[], { defaultMode, defaultTheme, defaultTabSize, fontFamily, placeholder, }?: AsyncAceEditorOptions): import("react").ForwardRefExoticComponent<Omit<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}, "ref"> & import("react").RefAttributes<ComponentType<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>) | undefined;
} & {
    preload: () => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>;
};
export declare const SQLEditor: import("react").ForwardRefExoticComponent<Omit<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}, "ref"> & import("react").RefAttributes<ComponentType<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>) | undefined;
} & {
    preload: () => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>;
};
export declare const FullSQLEditor: import("react").ForwardRefExoticComponent<Omit<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}, "ref"> & import("react").RefAttributes<ComponentType<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>) | undefined;
} & {
    preload: () => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>;
};
export declare const MarkdownEditor: import("react").ForwardRefExoticComponent<Omit<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}, "ref"> & import("react").RefAttributes<ComponentType<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>) | undefined;
} & {
    preload: () => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>;
};
export declare const TextAreaEditor: import("react").ForwardRefExoticComponent<Omit<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}, "ref"> & import("react").RefAttributes<ComponentType<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>) | undefined;
} & {
    preload: () => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>;
};
export declare const CssEditor: import("react").ForwardRefExoticComponent<Omit<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}, "ref"> & import("react").RefAttributes<ComponentType<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>) | undefined;
} & {
    preload: () => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>;
};
export declare const JsonEditor: import("react").ForwardRefExoticComponent<Omit<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}, "ref"> & import("react").RefAttributes<ComponentType<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>) | undefined;
} & {
    preload: () => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>;
};
/**
 * JSON or Yaml config editor.
 */
export declare const ConfigEditor: import("react").ForwardRefExoticComponent<Omit<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}, "ref"> & import("react").RefAttributes<ComponentType<{
    name: string;
    style: import("react").CSSProperties;
    mode: string | object;
    theme: string;
    height: string;
    width: string;
    className: string;
    fontSize: string | number;
    lineHeight: string | number;
    showGutter: boolean;
    showPrintMargin: boolean;
    highlightActiveLine: boolean;
    focus: boolean;
    cursorStart: number;
    wrapEnabled: boolean;
    readOnly: boolean;
    minLines: number;
    maxLines: number;
    navigateToFileEnd: boolean;
    debounceChangePeriod: number;
    enableBasicAutocompletion: boolean | string[];
    enableLiveAutocompletion: boolean | string[];
    enableMobileMenu: boolean;
    tabSize: number;
    value: string;
    placeholder: string;
    defaultValue: string;
    scrollMargin: number[];
    enableSnippets: boolean;
    onSelectionChange: (value: any, event?: any) => void;
    onCursorChange: (value: any, event?: any) => void;
    onInput: (event?: any) => void;
    onLoad: (editor: import("ace-builds").Editor) => void;
    onValidate: (annotations: import("ace-builds").Ace.Annotation[]) => void;
    onBeforeLoad: (ace: typeof import("ace-builds")) => void;
    onChange: (value: string, event?: any) => void;
    onSelection: (selectedText: string, event?: any) => void;
    onCopy: (value: string) => void;
    onPaste: (value: string) => void;
    onFocus: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onBlur: (event: any, editor?: import("ace-builds").Editor | undefined) => void;
    onScroll: (editor: import("react-ace").IEditorProps) => void;
    editorProps: import("react-ace").IEditorProps;
    setOptions: import("react-ace").IAceOptions;
    keyboardHandler: string;
    commands: import("react-ace").ICommand[];
    annotations: import("ace-builds").Ace.Annotation[];
    markers: import("react-ace").IMarker[];
} & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>) | undefined;
} & {
    preload: () => Promise<import("react").ForwardRefExoticComponent<IAceEditorProps & {
        keywords?: AceCompleterKeyword[] | undefined;
    } & import("react").RefAttributes<AceEditor>>>;
};
//# sourceMappingURL=index.d.ts.map