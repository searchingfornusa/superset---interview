import { CSSProperties, ReactNode } from 'react';
interface TooltipRowData {
    key: string | number;
    keyColumn?: ReactNode;
    keyStyle?: CSSProperties;
    valueColumn: ReactNode;
    valueStyle?: CSSProperties;
}
interface TooltipTableProps {
    className?: string;
    data: TooltipRowData[];
}
declare const TooltipTable: ({ className, data }: TooltipTableProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export default TooltipTable;
//# sourceMappingURL=TooltipTable.d.ts.map