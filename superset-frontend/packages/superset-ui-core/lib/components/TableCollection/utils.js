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
const COLUMN_SIZE_MAP = {
    xs: 25,
    sm: 50,
    md: 75,
    lg: 100,
    xl: 150,
    xxl: 200,
};
function getSortingInfo(headerGroups, headerId) {
    for (const headerGroup of headerGroups) {
        const header = headerGroup.headers.find(h => h.id === headerId);
        if (header) {
            return {
                isSorted: header.isSorted ?? false,
                isSortedDesc: header.isSortedDesc ?? false,
            };
        }
    }
    return { isSorted: false, isSortedDesc: false };
}
export function mapColumns(columns, headerGroups, columnsForWrapText) {
    return columns.map(column => {
        const { isSorted, isSortedDesc } = getSortingInfo(headerGroups, column.id);
        return {
            title: column.Header,
            dataIndex: column.id?.includes('.') ? column.id.split('.') : column.id,
            hidden: column.hidden,
            key: column.id,
            width: column.size ? COLUMN_SIZE_MAP[column.size] : undefined,
            ellipsis: !columnsForWrapText?.includes(column.id),
            defaultSortOrder: (isSorted
                ? isSortedDesc
                    ? 'descend'
                    : 'ascend'
                : undefined),
            sorter: !column.disableSortBy,
            render: (val, record) => {
                if (column.Cell) {
                    const cellRenderer = column.Cell;
                    return cellRenderer({
                        value: val,
                        row: { original: record, id: record.rowId },
                        column,
                    });
                }
                return val;
            },
            className: column.className,
        };
    });
}
export function mapRows(rows, prepareRow) {
    return rows.map(row => {
        prepareRow(row);
        return { rowId: row.id, ...row.original, ...row.getRowProps() };
    });
}
//# sourceMappingURL=utils.js.map