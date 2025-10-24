/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * License); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * AS IS BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { Key } from 'react';
import { ColumnsType, TableProps as AntTableProps } from 'antd/es/table';
export declare const SUPERSET_TABLE_COLUMN = "superset/table-column";
export declare enum SelectionType {
    Disabled = "disabled",
    Single = "single",
    Multi = "multi"
}
export type SortOrder = 'descend' | 'ascend' | null;
export declare enum ETableAction {
    Paginate = "paginate",
    Sort = "sort",
    Filter = "filter"
}
export type { ColumnsType };
export type { TablePaginationConfig } from 'antd/es/table';
export type { SorterResult } from 'antd/es/table/interface';
export type OnChangeFunction<RecordType> = AntTableProps<RecordType>['onChange'];
export declare enum TableSize {
    Small = "small",
    Middle = "middle",
    Large = "large"
}
export interface TableProps<RecordType> extends AntTableProps<RecordType> {
    /**
     * Data that will populate the each row and map to the column key.
     */
    data: RecordType[];
    /**
     * Whether to show all table borders
     */
    bordered?: boolean;
    /**
     * Table column definitions.
     */
    columns: ColumnsType<RecordType>;
    /**
     * Array of row keys to represent list of selected rows.
     */
    selectedRows?: Key[];
    /**
     * Callback function invoked when a row is selected by user.
     */
    handleRowSelection?: (newSelectedRowKeys: Key[]) => void;
    /**
     * Controls the size of the table.
     */
    size?: TableSize;
    /**
     * Controls if table rows are selectable and if multiple select is supported.
     */
    selectionType?: SelectionType;
    loading?: boolean;
    /**
     * Uses a sticky header which always displays when vertically scrolling the table.  Default: true
     */
    sticky?: boolean;
    /**
     * Controls if columns are resizable by user.
     */
    resizable?: boolean;
    /**
     * EXPERIMENTAL: Controls if columns are re-orderable by user drag drop.
     */
    reorderable?: boolean;
    /**
     * Controls if pagination is active or disabled.
     */
    usePagination?: boolean;
    /**
     * Default number of rows table will display per page of data.
     */
    defaultPageSize?: number;
    /**
     * Array of numeric options for the number of rows table will display per page of data.
     * The user can select from these options in the page size drop down menu.
     */
    pageSizeOptions?: string[];
    /**
     * Set table to display no data even if data has been provided
     */
    hideData?: boolean;
    /**
     * Enables setting the text displayed in various components and tooltips within the Table UI.
     */
    locale?: Partial<AntTableProps<RecordType>['locale']>;
    /**
     * Restricts the visible height of the table and allows for internal scrolling within the table
     * when the number of rows exceeds the visible space.
     */
    height?: number;
    /**
     * Sets the table to use react-window for scroll virtualization in cases where
     * there are unknown amount of columns, or many, many rows
     */
    virtualize?: boolean;
    /**
     * Used to override page controls total record count when using server-side paging.
     */
    recordCount?: number;
    /**
     * Invoked when the tables sorting, paging, or filtering is changed.
     */
    onChange?: OnChangeFunction<RecordType>;
    /**
     * Returns props that should be applied to each row component.
     */
    onRow?: AntTableProps<RecordType>['onRow'];
    /**
     * Will render html safely if set to true, anchor tags and such. Currently
     * only supported for virtualize == true
     */
    allowHTML?: boolean;
    /**
     * The column that contains children to display.
     * Check https://ant.design/components/table#table for more details.
     */
    childrenColumnName?: string;
}
export declare function Table<RecordType extends object>(props: TableProps<RecordType>): import("@emotion/react/jsx-runtime").JSX.Element;
export default Table;
//# sourceMappingURL=index.d.ts.map