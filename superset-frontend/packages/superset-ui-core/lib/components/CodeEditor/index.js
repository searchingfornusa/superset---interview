import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import AceEditor from 'react-ace';
import ace from 'ace-builds/src-noconflict/ace';
// Disable workers to avoid localhost loading issues
ace.config.set('useWorker', false);
// Import required modes and themes after ace is loaded
import 'ace-builds/src-min-noconflict/mode-handlebars';
import 'ace-builds/src-min-noconflict/mode-css';
import 'ace-builds/src-min-noconflict/mode-json';
import 'ace-builds/src-min-noconflict/mode-sql';
import 'ace-builds/src-min-noconflict/mode-markdown';
import 'ace-builds/src-min-noconflict/mode-javascript';
import 'ace-builds/src-min-noconflict/mode-html';
import 'ace-builds/src-noconflict/theme-github';
import 'ace-builds/src-noconflict/theme-monokai';
export const CodeEditor = ({ mode = 'handlebars', theme = 'dark', name, width = '100%', height = '300px', value, fontSize = 14, showPrintMargin = true, focus = true, wrapEnabled = true, highlightActiveLine = true, editorProps = { $blockScrolling: true }, setOptions, ...rest }) => {
    const editorName = name || Math.random().toString(36).substring(7);
    const aceTheme = theme === 'light' ? 'github' : 'monokai';
    return (_jsx(AceEditor, { mode: mode, theme: aceTheme, name: editorName, height: height, width: width, value: value, fontSize: fontSize, showPrintMargin: showPrintMargin, focus: focus, editorProps: editorProps, wrapEnabled: wrapEnabled, highlightActiveLine: highlightActiveLine, setOptions: {
            enableBasicAutocompletion: true,
            enableLiveAutocompletion: true,
            enableSnippets: true,
            showLineNumbers: true,
            tabSize: 2,
            showGutter: true,
            fontFamily: 'Menlo, Consolas, Courier New, Ubuntu Mono, source-code-pro, Lucida Console, monospace',
            ...setOptions,
        }, ...rest }));
};
export default CodeEditor;
//# sourceMappingURL=index.js.map