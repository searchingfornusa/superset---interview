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
import { ComponentType, ChangeEventHandler, Ref } from 'react';
import { Row, FilterValue } from 'react-table';
import { type InputRef } from '@superset-ui/core/components';
export interface SearchInputProps {
    count: number;
    value: string;
    onChange: ChangeEventHandler<HTMLInputElement>;
    onBlur?: () => void;
    inputRef?: Ref<InputRef>;
}
export interface GlobalFilterProps<D extends object> {
    preGlobalFilteredRows: Row<D>[];
    filterValue: string;
    setGlobalFilter: (filterValue: FilterValue) => void;
    searchInput?: ComponentType<SearchInputProps>;
    id?: string;
    serverPagination: boolean;
    rowCount: number;
}
declare const _default: <D extends object>({ preGlobalFilteredRows, filterValue, searchInput, setGlobalFilter, id, serverPagination, rowCount, }: GlobalFilterProps<D>) => import("@emotion/react/jsx-runtime").JSX.Element;
export default _default;
//# sourceMappingURL=GlobalFilter.d.ts.map