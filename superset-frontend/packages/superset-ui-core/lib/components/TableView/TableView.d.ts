/// <reference types="react" />
import { TableSize } from '@superset-ui/core/components/Table';
import { SortByType, ServerPagination } from './types';
export declare enum EmptyWrapperType {
    Default = "Default",
    Small = "Small"
}
export interface TableViewProps {
    columns: any[];
    data: any[];
    pageSize?: number;
    totalCount?: number;
    serverPagination?: boolean;
    onServerPagination?: (args: ServerPagination) => void;
    initialPageIndex?: number;
    initialSortBy?: SortByType;
    loading?: boolean;
    withPagination?: boolean;
    emptyWrapperType?: EmptyWrapperType;
    noDataText?: string;
    className?: string;
    isPaginationSticky?: boolean;
    showRowCount?: boolean;
    scrollTable?: boolean;
    scrollTopOnPagination?: boolean;
    small?: boolean;
    columnsForWrapText?: string[];
    size?: TableSize;
}
export declare const TableView: import("react").MemoExoticComponent<({ columns, data, pageSize: initialPageSize, totalCount, initialPageIndex, initialSortBy, loading, withPagination, emptyWrapperType, noDataText, showRowCount, serverPagination, columnsForWrapText, onServerPagination, scrollTopOnPagination, size, ...props }: TableViewProps) => import("@emotion/react/jsx-runtime").JSX.Element>;
//# sourceMappingURL=TableView.d.ts.map