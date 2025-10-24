/// <reference types="react" />
import { ColumnInstance, HeaderGroup, Row, SortingRule, TableBodyPropGetter, TablePropGetter } from 'react-table';
import { TableSize } from '@superset-ui/core/components/Table';
interface TableCollectionProps<T extends object> {
    getTableProps: TablePropGetter<T>;
    getTableBodyProps: TableBodyPropGetter<T>;
    prepareRow: (row: Row<T>) => void;
    headerGroups: HeaderGroup<T>[];
    rows: Row<T>[];
    columns: ColumnInstance<T>[];
    loading: boolean;
    highlightRowId?: number;
    columnsForWrapText?: string[];
    setSortBy?: (updater: SortingRule<T>[]) => void;
    bulkSelectEnabled?: boolean;
    selectedFlatRows?: Row<T>[];
    toggleRowSelected?: (rowId: string, value: boolean) => void;
    toggleAllRowsSelected?: (value?: boolean) => void;
    sticky?: boolean;
    size?: TableSize;
    pageIndex?: number;
    pageSize?: number;
    totalCount?: number;
    onPageChange?: (page: number, pageSize: number) => void;
    isPaginationSticky?: boolean;
    showRowCount?: boolean;
}
declare function TableCollection<T extends object>({ columns, rows, loading, setSortBy, headerGroups, columnsForWrapText, bulkSelectEnabled, selectedFlatRows, toggleRowSelected, toggleAllRowsSelected, prepareRow, sticky, size, pageIndex, pageSize, totalCount, onPageChange, isPaginationSticky, showRowCount, }: TableCollectionProps<T>): import("@emotion/react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof TableCollection>;
export default _default;
//# sourceMappingURL=index.d.ts.map