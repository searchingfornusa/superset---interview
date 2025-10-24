export class TableRenderer extends Component<any, any, any> {
    constructor(props: any);
    state: {
        collapsedRows: {};
        collapsedCols: {};
    };
    clickHeaderHandler(pivotData: any, values: any, attrs: any, attrIdx: any, callback: any, isSubtotal?: boolean, isGrandTotal?: boolean): (e: any) => any;
    clickHandler(pivotData: any, rowValues: any, colValues: any): (e: any) => any;
    getBasePivotSettings(): {
        pivotData: PivotData;
        colAttrs: any;
        rowAttrs: any;
        colKeys: any[];
        rowKeys: any[];
        rowTotals: any;
        colTotals: any;
        arrowCollapsed: any;
        arrowExpanded: any;
        colSubtotalDisplay: any;
        rowSubtotalDisplay: any;
        cellCallbacks: {};
        rowTotalCallbacks: {};
        colTotalCallbacks: {};
        grandTotalCallback: ((e: any) => any) | null;
        namesMapping: any;
        allowRenderHtml: any;
    };
    collapseAttr(rowOrCol: any, attrIdx: any, allKeys: any): (e: any) => void;
    expandAttr(rowOrCol: any, attrIdx: any, allKeys: any): (e: any) => void;
    toggleRowKey(flatRowKey: any): (e: any) => void;
    toggleColKey(flatColKey: any): (e: any) => void;
    calcAttrSpans(attrArr: any, numAttrs: any): number[][];
    renderColHeaderRow(attrName: any, attrIdx: any, pivotSettings: any): import("@emotion/react/jsx-runtime").JSX.Element;
    renderRowHeaderRow(pivotSettings: any): import("@emotion/react/jsx-runtime").JSX.Element;
    renderTableRow(rowKey: any, rowIdx: any, pivotSettings: any): import("@emotion/react/jsx-runtime").JSX.Element;
    renderTotalsRow(pivotSettings: any): import("@emotion/react/jsx-runtime").JSX.Element;
    visibleKeys(keys: any, collapsed: any, numAttrs: any, subtotalDisplay: any): any;
    isDashboardEditMode(): boolean;
    render(): import("@emotion/react/jsx-runtime").JSX.Element;
    cachedProps: any;
    cachedBasePivotSettings: {
        pivotData: PivotData;
        colAttrs: any;
        rowAttrs: any;
        colKeys: any[];
        rowKeys: any[];
        rowTotals: any;
        colTotals: any;
        arrowCollapsed: any;
        arrowExpanded: any;
        colSubtotalDisplay: any;
        rowSubtotalDisplay: any;
        cellCallbacks: {};
        rowTotalCallbacks: {};
        colTotalCallbacks: {};
        grandTotalCallback: ((e: any) => any) | null;
        namesMapping: any;
        allowRenderHtml: any;
    } | undefined;
}
export namespace TableRenderer {
    let propTypes: {
        tableOptions: PropTypes.Requireable<object>;
        onContextMenu: PropTypes.Requireable<(...args: any[]) => any>;
        data: PropTypes.Validator<object>;
        aggregatorName: PropTypes.Requireable<string>;
        cols: PropTypes.Requireable<(string | null | undefined)[]>;
        rows: PropTypes.Requireable<(string | null | undefined)[]>;
        vals: PropTypes.Requireable<(string | null | undefined)[]>;
        valueFilter: PropTypes.Requireable<{
            [x: string]: {
                [x: string]: boolean | null | undefined;
            } | null | undefined;
        }>;
        sorters: PropTypes.Requireable<NonNullable<((...args: any[]) => any) | {
            [x: string]: ((...args: any[]) => any) | null | undefined;
        } | null | undefined>>;
        derivedAttributes: PropTypes.Requireable<{
            [x: string]: ((...args: any[]) => any) | null | undefined;
        }>;
        rowOrder: PropTypes.Requireable<string>;
        colOrder: PropTypes.Requireable<string>;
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
import { Component } from 'react';
import { PivotData } from './utilities';
import PropTypes from 'prop-types';
//# sourceMappingURL=TableRenderers.d.ts.map