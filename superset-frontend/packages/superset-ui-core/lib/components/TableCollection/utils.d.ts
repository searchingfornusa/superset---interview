/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
/**
 * This file contains utility functions for mapping columns and rows.
 * These functions act as a compatibility layer between Ant Design Table and react-table.
 */
import { ReactNode } from 'react';
import { CellValue, Row, ColumnInstance as RTColumnInstance, HeaderGroup as RTHeaderGroup, UseSortByColumnOptions, UseSortByColumnProps, UseResizeColumnsColumnOptions, UseResizeColumnsColumnProps } from 'react-table';
import { SortOrder } from '../Table';
type TableSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
type RowWithId<T extends object> = Row<T> & {
    rowId: string;
};
declare const COLUMN_SIZE_MAP: Record<TableSize, number>;
type EnhancedColumnInstance<T extends object = any> = RTColumnInstance<T> & Partial<UseSortByColumnOptions<T>> & Partial<UseSortByColumnProps<T>> & Partial<UseResizeColumnsColumnOptions<T>> & Partial<UseResizeColumnsColumnProps<T>> & {
    hidden?: boolean;
    size?: keyof typeof COLUMN_SIZE_MAP;
    className?: string;
};
type EnhancedHeaderGroup<T extends object = any> = RTHeaderGroup<T> & {
    isSorted?: boolean;
    isSortedDesc?: boolean;
};
export declare function mapColumns<T extends object>(columns: EnhancedColumnInstance<T>[], headerGroups: EnhancedHeaderGroup<T>[], columnsForWrapText?: string[]): {
    title: import("react-table").Renderer<import("react-table").HeaderProps<T>> | undefined;
    dataIndex: string | string[];
    hidden: boolean | undefined;
    key: import("react-table").IdType<T>;
    width: number | undefined;
    ellipsis: boolean;
    defaultSortOrder: SortOrder | undefined;
    sorter: boolean;
    render: (val: CellValue<T>, record: RowWithId<T>) => ReactNode;
    className: string | undefined;
}[];
export declare function mapRows<T extends object>(rows: Row<T>[], prepareRow: (row: Row<T>) => void): ({
    rowId: string;
} & T & import("react-table").TableRowProps)[];
export {};
//# sourceMappingURL=utils.d.ts.map