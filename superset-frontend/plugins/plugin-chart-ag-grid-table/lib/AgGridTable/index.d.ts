/// <reference types="react" />
import { GridReadyEvent, CellClickedEvent, IMenuActionParams } from '@superset-ui/core/components/ThemedAgGridReact';
import { JsonObject, DataRecordValue, DataRecord } from '@superset-ui/core';
import { SearchOption, SortByItem } from '../types';
export interface AgGridTableProps {
    gridTheme?: string;
    isDarkMode?: boolean;
    gridHeight?: number;
    updateInterval?: number;
    data?: any[];
    onGridReady?: (params: GridReadyEvent) => void;
    colDefsFromProps: any[];
    includeSearch: boolean;
    allowRearrangeColumns: boolean;
    pagination: boolean;
    pageSize: number;
    serverPagination?: boolean;
    rowCount?: number;
    onServerPaginationChange: (pageNumber: number, pageSize: number) => void;
    serverPaginationData: JsonObject;
    onServerPageSizeChange: (pageSize: number) => void;
    searchOptions: SearchOption[];
    onSearchColChange: (searchCol: string) => void;
    onSearchChange: (searchText: string) => void;
    onSortChange: (sortBy: SortByItem[]) => void;
    id: number;
    percentMetrics: string[];
    serverPageLength: number;
    hasServerPageLengthChanged: boolean;
    handleCrossFilter: (event: CellClickedEvent | IMenuActionParams) => void;
    isActiveFilterValue: (key: string, val: DataRecordValue) => boolean;
    renderTimeComparisonDropdown: () => JSX.Element | null;
    cleanedTotals: DataRecord;
    showTotals: boolean;
    width: number;
}
declare const _default: import("react").NamedExoticComponent<AgGridTableProps>;
export default _default;
//# sourceMappingURL=index.d.ts.map