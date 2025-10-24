export namespace aggregatorTemplates {
    export function countUnique(f: any): ([attr]: [any]) => () => {
        uniq: never[];
        push(record: any): void;
        value(): any;
        format: (x: any) => any;
        numInputs: number;
    };
    export function listUnique(s: any, f: any): ([attr]: [any]) => () => {
        uniq: never[];
        push(record: any): void;
        value(): any;
        format: (x: any) => any;
        numInputs: number;
    };
    export function max(f: any): ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    export function min(f: any): ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    export function first(f: any): ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    export function last(f: any): ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    export function median(f: any): ([attr]: [any]) => () => {
        vals: never[];
        strMap: {};
        push(record: any): void;
        value(): string | number | null;
        format: (x: any) => any;
        numInputs: number;
    };
    export function average(f: any): ([attr]: [any]) => () => {
        n: number;
        m: number;
        s: number;
        strValue: null;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    function _var(ddof: any, f: any): ([attr]: [any]) => () => {
        n: number;
        m: number;
        s: number;
        strValue: null;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    export { _var as var };
    export function stdev(ddof: any, f: any): ([attr]: [any]) => () => {
        n: number;
        m: number;
        s: number;
        strValue: null;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    export function count(formatter?: (x: any) => string): () => () => {
        count: number;
        push(): void;
        value(): number;
        format: (x: any) => string;
    };
    export function uniques(fn: any, formatter?: (x: any) => string): ([attr]: [any]) => () => {
        uniq: never[];
        push(record: any): void;
        value(): any;
        format: (x: any) => any;
        numInputs: number;
    };
    export function sum(formatter?: (x: any) => string): ([attr]: [any]) => () => {
        sum: number;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    export function extremes(mode: any, formatter?: (x: any) => string): ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    export function quantile(q: any, formatter?: (x: any) => string): ([attr]: [any]) => () => {
        vals: never[];
        strMap: {};
        push(record: any): void;
        value(): string | number | null;
        format: (x: any) => any;
        numInputs: number;
    };
    export function runningStat(mode?: string, ddof?: number, formatter?: (x: any) => string): ([attr]: [any]) => () => {
        n: number;
        m: number;
        s: number;
        strValue: null;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    export function sumOverSum(formatter?: (x: any) => string): ([num, denom]: [any, any]) => () => {
        sumNum: number;
        sumDenom: number;
        push(record: any): void;
        value(): number;
        format: (x: any) => string;
        numInputs: number;
    };
    export function fractionOf(wrapped: any, type?: string, formatter?: (x: any) => string): (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
        selector: any[] | never[][] | undefined;
        inner: any;
        push(record: any): void;
        format: (x: any) => any;
        value(): string | number;
        numInputs: any;
    };
}
export const aggregators: {
    Count: () => () => {
        count: number;
        push(): void;
        value(): number;
        format: (x: any) => string;
    };
    'Count Unique Values': ([attr]: [any]) => () => {
        uniq: never[];
        push(record: any): void;
        value(): any;
        format: (x: any) => any;
        numInputs: number;
    };
    'List Unique Values': ([attr]: [any]) => () => {
        uniq: never[];
        push(record: any): void;
        value(): any;
        format: (x: any) => any;
        numInputs: number;
    };
    Sum: ([attr]: [any]) => () => {
        sum: number;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    'Integer Sum': ([attr]: [any]) => () => {
        sum: number;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    Average: ([attr]: [any]) => () => {
        n: number;
        m: number;
        s: number;
        strValue: null;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    Median: ([attr]: [any]) => () => {
        vals: never[];
        strMap: {};
        push(record: any): void;
        value(): string | number | null;
        format: (x: any) => any;
        numInputs: number;
    };
    'Sample Variance': ([attr]: [any]) => () => {
        n: number;
        m: number;
        s: number;
        strValue: null;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    'Sample Standard Deviation': ([attr]: [any]) => () => {
        n: number;
        m: number;
        s: number;
        strValue: null;
        push(record: any): void;
        value(): number;
        format: (x: any) => any;
        numInputs: number;
    };
    Minimum: ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    Maximum: ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    First: ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    Last: ([attr]: [any]) => (data: any) => {
        val: null;
        sorter: any;
        push(record: any): void;
        value(): null;
        format(x: any): any;
        numInputs: number;
    };
    'Sum over Sum': ([num, denom]: [any, any]) => () => {
        sumNum: number;
        sumDenom: number;
        push(record: any): void;
        value(): number;
        format: (x: any) => string;
        numInputs: number;
    };
    'Sum as Fraction of Total': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
        selector: any[] | never[][] | undefined;
        inner: any;
        push(record: any): void;
        format: (x: any) => any;
        value(): string | number;
        numInputs: any;
    };
    'Sum as Fraction of Rows': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
        selector: any[] | never[][] | undefined;
        inner: any;
        push(record: any): void;
        format: (x: any) => any;
        value(): string | number;
        numInputs: any;
    };
    'Sum as Fraction of Columns': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
        selector: any[] | never[][] | undefined;
        inner: any;
        push(record: any): void;
        format: (x: any) => any;
        value(): string | number;
        numInputs: any;
    };
    'Count as Fraction of Total': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
        selector: any[] | never[][] | undefined;
        inner: any;
        push(record: any): void;
        format: (x: any) => any;
        value(): string | number;
        numInputs: any;
    };
    'Count as Fraction of Rows': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
        selector: any[] | never[][] | undefined;
        inner: any;
        push(record: any): void;
        format: (x: any) => any;
        value(): string | number;
        numInputs: any;
    };
    'Count as Fraction of Columns': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
        selector: any[] | never[][] | undefined;
        inner: any;
        push(record: any): void;
        format: (x: any) => any;
        value(): string | number;
        numInputs: any;
    };
};
export namespace derivers {
    function bin(col: any, binWidth: any): (record: any) => number;
    function dateFormat(col: any, formatString: any, utcOutput?: boolean, mthNames?: string[], dayNames?: string[]): (record: any) => any;
}
export namespace locales {
    namespace en {
        export { aggregators };
        export namespace localeStrings {
            let renderError: string;
            let computeError: string;
            let uiRenderError: string;
            let selectAll: string;
            let selectNone: string;
            let tooMany: string;
            let filterResults: string;
            let apply: string;
            let cancel: string;
            let totals: string;
            let vs: string;
            let by: string;
        }
    }
}
export function naturalSort(as: any, bs: any): number;
export function numberFormat(optsIn: any): (x: any) => string;
export function getSort(sorters: any, attr: any): any;
export function sortAs(order: any): (a: any, b: any) => number;
export function flatKey(attrVals: any): any;
export class PivotData {
    constructor(inputProps?: {}, subtotals?: {});
    props: {
        aggregators: {
            Count: () => () => {
                count: number;
                push(): void;
                value(): number;
                format: (x: any) => string;
            };
            'Count Unique Values': ([attr]: [any]) => () => {
                uniq: never[];
                push(record: any): void;
                value(): any;
                format: (x: any) => any;
                numInputs: number;
            };
            'List Unique Values': ([attr]: [any]) => () => {
                uniq: never[];
                push(record: any): void;
                value(): any;
                format: (x: any) => any;
                numInputs: number;
            };
            Sum: ([attr]: [any]) => () => {
                sum: number;
                push(record: any): void;
                value(): number;
                format: (x: any) => any;
                numInputs: number;
            };
            'Integer Sum': ([attr]: [any]) => () => {
                sum: number;
                push(record: any): void;
                value(): number;
                format: (x: any) => any;
                numInputs: number;
            };
            Average: ([attr]: [any]) => () => {
                n: number;
                m: number;
                s: number;
                strValue: null;
                push(record: any): void;
                value(): number;
                format: (x: any) => any;
                numInputs: number;
            };
            Median: ([attr]: [any]) => () => {
                vals: never[];
                strMap: {};
                push(record: any): void;
                value(): string | number | null;
                format: (x: any) => any;
                numInputs: number;
            };
            'Sample Variance': ([attr]: [any]) => () => {
                n: number;
                m: number;
                s: number;
                strValue: null;
                push(record: any): void;
                value(): number;
                format: (x: any) => any;
                numInputs: number;
            };
            'Sample Standard Deviation': ([attr]: [any]) => () => {
                n: number;
                m: number;
                s: number;
                strValue: null;
                push(record: any): void;
                value(): number;
                format: (x: any) => any;
                numInputs: number;
            };
            Minimum: ([attr]: [any]) => (data: any) => {
                val: null;
                sorter: any;
                push(record: any): void;
                value(): null;
                format(x: any): any;
                numInputs: number;
            };
            Maximum: ([attr]: [any]) => (data: any) => {
                val: null;
                sorter: any;
                push(record: any): void;
                value(): null;
                format(x: any): any;
                numInputs: number;
            };
            First: ([attr]: [any]) => (data: any) => {
                val: null;
                sorter: any;
                push(record: any): void;
                value(): null;
                format(x: any): any;
                numInputs: number;
            };
            Last: ([attr]: [any]) => (data: any) => {
                val: null;
                sorter: any;
                push(record: any): void;
                value(): null;
                format(x: any): any;
                numInputs: number;
            };
            'Sum over Sum': ([num, denom]: [any, any]) => () => {
                sumNum: number;
                sumDenom: number;
                push(record: any): void;
                value(): number;
                format: (x: any) => string;
                numInputs: number;
            };
            'Sum as Fraction of Total': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
                selector: any[] | never[][] | undefined;
                inner: any;
                push(record: any): void;
                format: (x: any) => any;
                value(): string | number;
                numInputs: any;
            };
            'Sum as Fraction of Rows': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
                selector: any[] | never[][] | undefined;
                inner: any;
                push(record: any): void;
                format: (x: any) => any;
                value(): string | number;
                numInputs: any;
            };
            'Sum as Fraction of Columns': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
                selector: any[] | never[][] | undefined;
                inner: any;
                push(record: any): void;
                format: (x: any) => any;
                value(): string | number;
                numInputs: any;
            };
            'Count as Fraction of Total': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
                selector: any[] | never[][] | undefined;
                inner: any;
                push(record: any): void;
                format: (x: any) => any;
                value(): string | number;
                numInputs: any;
            };
            'Count as Fraction of Rows': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
                selector: any[] | never[][] | undefined;
                inner: any;
                push(record: any): void;
                format: (x: any) => any;
                value(): string | number;
                numInputs: any;
            };
            'Count as Fraction of Columns': (...x: any[]) => (data: any, rowKey: any, colKey: any) => {
                selector: any[] | never[][] | undefined;
                inner: any;
                push(record: any): void;
                format: (x: any) => any;
                value(): string | number;
                numInputs: any;
            };
        };
        cols: never[];
        rows: never[];
        vals: never[];
        aggregatorName: string;
        sorters: {};
        rowOrder: string;
        colOrder: string;
    };
    processRecord(record: any): void;
    aggregator: any;
    formattedAggregators: any;
    tree: {};
    rowKeys: any[];
    colKeys: any[];
    rowTotals: {};
    colTotals: {};
    allTotal: any;
    subtotals: {};
    sorted: boolean;
    getFormattedAggregator(record: any, totalsKeys: any): any;
    arrSort(attrs: any, partialOnTop: any, reverse?: boolean): (a: any, b: any) => any;
    sortKeys(): void;
    getColKeys(): any[];
    getRowKeys(): any[];
    getAggregator(rowKey: any, colKey: any): any;
}
export namespace PivotData {
    function forEachRecord(input: any, processRecord: any): any[];
    namespace defaultProps {
        export { aggregators };
        export let cols: never[];
        export let rows: never[];
        export let vals: never[];
        export let aggregatorName: string;
        export let sorters: {};
        export let rowOrder: string;
        export let colOrder: string;
    }
    namespace propTypes {
        export let data: PropTypes.Validator<object>;
        let aggregatorName_1: PropTypes.Requireable<string>;
        export { aggregatorName_1 as aggregatorName };
        let cols_1: PropTypes.Requireable<(string | null | undefined)[]>;
        export { cols_1 as cols };
        let rows_1: PropTypes.Requireable<(string | null | undefined)[]>;
        export { rows_1 as rows };
        let vals_1: PropTypes.Requireable<(string | null | undefined)[]>;
        export { vals_1 as vals };
        export let valueFilter: PropTypes.Requireable<{
            [x: string]: {
                [x: string]: boolean | null | undefined;
            } | null | undefined;
        }>;
        let sorters_1: PropTypes.Requireable<NonNullable<((...args: any[]) => any) | {
            [x: string]: ((...args: any[]) => any) | null | undefined;
        } | null | undefined>>;
        export { sorters_1 as sorters };
        export let derivedAttributes: PropTypes.Requireable<{
            [x: string]: ((...args: any[]) => any) | null | undefined;
        }>;
        let rowOrder_1: PropTypes.Requireable<string>;
        export { rowOrder_1 as rowOrder };
        let colOrder_1: PropTypes.Requireable<string>;
        export { colOrder_1 as colOrder };
    }
}
import PropTypes from 'prop-types';
//# sourceMappingURL=utilities.d.ts.map