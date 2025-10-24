export default PivotTable;
declare class PivotTable extends PureComponent<any, any, any> {
    constructor(props: any);
    constructor(props: any, context: any);
    render(): import("@emotion/react/jsx-runtime").JSX.Element;
}
declare namespace PivotTable {
    let propTypes: {
        tableOptions: import("prop-types").Requireable<object>;
        onContextMenu: import("prop-types").Requireable<(...args: any[]) => any>;
        data: import("prop-types").Validator<object>;
        aggregatorName: import("prop-types").Requireable<string>;
        cols: import("prop-types").Requireable<(string | null | undefined)[]>;
        rows: import("prop-types").Requireable<(string | null | undefined)[]>;
        vals: import("prop-types").Requireable<(string | null | undefined)[]>;
        valueFilter: import("prop-types").Requireable<{
            [x: string]: {
                [x: string]: boolean | null | undefined;
            } | null | undefined;
        }>;
        sorters: import("prop-types").Requireable<NonNullable<((...args: any[]) => any) | {
            [x: string]: ((...args: any[]) => any) | null | undefined;
        } | null | undefined>>;
        derivedAttributes: import("prop-types").Requireable<{
            [x: string]: ((...args: any[]) => any) | null | undefined;
        }>;
        rowOrder: import("prop-types").Requireable<string>;
        colOrder: import("prop-types").Requireable<string>;
    };
    let defaultProps: {
        tableOptions: {};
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
}
import { PureComponent } from 'react';
//# sourceMappingURL=PivotTable.d.ts.map