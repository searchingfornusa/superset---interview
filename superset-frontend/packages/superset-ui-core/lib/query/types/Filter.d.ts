import { UnaryOperator, BinaryOperator, SetOperator } from './Operator';
import { TimeGranularity } from '../../time-format';
interface BaseAdhocFilter {
    clause: 'WHERE' | 'HAVING';
    timeGrain?: TimeGranularity;
    isExtra?: boolean;
}
interface BaseSimpleAdhocFilter extends BaseAdhocFilter {
    expressionType: 'SIMPLE';
    subject: string;
}
export type UnaryAdhocFilter = BaseSimpleAdhocFilter & {
    operator: UnaryOperator;
};
export type BinaryAdhocFilter = BaseSimpleAdhocFilter & {
    operator: BinaryOperator;
    comparator: string;
};
export type SetAdhocFilter = BaseSimpleAdhocFilter & {
    operator: SetOperator;
    comparator: string[];
};
export type SimpleAdhocFilter = UnaryAdhocFilter | BinaryAdhocFilter | SetAdhocFilter;
export interface FreeFormAdhocFilter extends BaseAdhocFilter {
    expressionType: 'SQL';
    sqlExpression: string;
}
export interface LatestPartitionAdhocFilter extends BaseAdhocFilter {
    datasource?: {
        schema?: string;
        datasource_name?: string;
    };
}
export type AdhocFilter = SimpleAdhocFilter | FreeFormAdhocFilter;
export declare function isSimpleAdhocFilter(filter: AdhocFilter): filter is SimpleAdhocFilter;
export declare function isFreeFormAdhocFilter(filter: AdhocFilter): filter is FreeFormAdhocFilter;
export declare function isUnaryAdhocFilter(filter: SimpleAdhocFilter): filter is UnaryAdhocFilter;
export declare function isBinaryAdhocFilter(filter: SimpleAdhocFilter): filter is BinaryAdhocFilter;
export declare function isSetAdhocFilter(filter: SimpleAdhocFilter): filter is SetAdhocFilter;
export {};
//# sourceMappingURL=Filter.d.ts.map