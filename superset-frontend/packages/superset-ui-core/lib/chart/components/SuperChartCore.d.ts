import { PureComponent } from 'react';
import ChartProps from '../models/ChartProps';
import { PreTransformProps, TransformProps, PostTransformProps } from '../types/TransformFunction';
import { HandlerFunction } from '../types/Base';
declare function IDENTITY<T>(x: T): T;
export type Props = {
    id?: string;
    className?: string;
    chartProps?: ChartProps | null;
    chartType: string;
    preTransformProps?: PreTransformProps;
    overrideTransformProps?: TransformProps;
    postTransformProps?: PostTransformProps;
    onRenderSuccess?: HandlerFunction;
    onRenderFailure?: HandlerFunction;
};
export default class SuperChartCore extends PureComponent<Props, {}> {
    /**
     * The HTML element that wraps all chart content
     */
    container?: HTMLElement | null;
    /**
     * memoized function so it will not recompute and return previous value
     * unless one of
     * - preTransformProps
     * - chartProps
     * is changed.
     */
    preSelector: ((state: any) => any) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ChartProps<import("@superset-ui/core").PlainObject>, resultFuncArgs_1: any) => any;
        memoizedResultFunc: ((resultFuncArgs_0: ChartProps<import("@superset-ui/core").PlainObject>, resultFuncArgs_1: any) => any) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => any;
        dependencies: [(input: {
            chartProps: ChartProps;
            preTransformProps?: PreTransformProps;
        }) => ChartProps<import("@superset-ui/core").PlainObject>, (input: any) => any];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    };
    /**
     * memoized function so it will not recompute and return previous value
     * unless one of the input arguments have changed.
     */
    transformSelector: ((state: any) => any) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ChartProps<import("@superset-ui/core").PlainObject>, resultFuncArgs_1: any) => any;
        memoizedResultFunc: ((resultFuncArgs_0: ChartProps<import("@superset-ui/core").PlainObject>, resultFuncArgs_1: any) => any) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => any;
        dependencies: [(input: {
            chartProps: ChartProps;
            transformProps?: TransformProps;
        }) => ChartProps<import("@superset-ui/core").PlainObject>, (input: any) => any];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    };
    /**
     * memoized function so it will not recompute and return previous value
     * unless one of the input arguments have changed.
     */
    postSelector: ((state: any) => any) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ChartProps<import("@superset-ui/core").PlainObject>, resultFuncArgs_1: any) => any;
        memoizedResultFunc: ((resultFuncArgs_0: ChartProps<import("@superset-ui/core").PlainObject>, resultFuncArgs_1: any) => any) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => any;
        dependencies: [(input: {
            chartProps: ChartProps;
            postTransformProps?: PostTransformProps;
        }) => ChartProps<import("@superset-ui/core").PlainObject>, (input: any) => any];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    };
    /**
     * Using each memoized function to retrieve the computed chartProps
     */
    processChartProps: ({ chartProps, preTransformProps, transformProps, postTransformProps, }: {
        chartProps: ChartProps;
        preTransformProps?: PreTransformProps;
        transformProps?: TransformProps;
        postTransformProps?: PostTransformProps;
    }) => any;
    /**
     * memoized function so it will not recompute
     * and return previous value
     * unless one of
     * - chartType
     * - overrideTransformProps
     * is changed.
     */
    private createLoadableRenderer;
    static defaultProps: {
        id: string;
        className: string;
        preTransformProps: typeof IDENTITY;
        overrideTransformProps: undefined;
        postTransformProps: typeof IDENTITY;
        onRenderSuccess(): void;
        onRenderFailure(): void;
    };
    private renderChart;
    private renderLoading;
    private setRef;
    render(): import("@emotion/react/jsx-runtime").JSX.Element | null;
}
export {};
//# sourceMappingURL=SuperChartCore.d.ts.map