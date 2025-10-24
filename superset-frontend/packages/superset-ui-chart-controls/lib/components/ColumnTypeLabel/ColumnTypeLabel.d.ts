import { GenericDataType } from '@apache-superset/core/api/core';
export type ColumnLabelExtendedType = 'expression' | '';
export type ColumnTypeLabelProps = {
    type?: ColumnLabelExtendedType | GenericDataType;
};
export declare function ColumnTypeLabel({ type }: ColumnTypeLabelProps): import("@emotion/react/jsx-runtime").JSX.Element;
export default ColumnTypeLabel;
//# sourceMappingURL=ColumnTypeLabel.d.ts.map