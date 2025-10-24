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
import { ColDef } from '@superset-ui/core/components/ThemedAgGridReact';
import { DataRecord } from '@superset-ui/core';
import { ColorFormatters } from '@superset-ui/chart-controls';
import { BasicColorFormatterType, InputColumn } from '../types';
interface InputData {
    [key: string]: any;
}
type UseColDefsProps = {
    columns: InputColumn[];
    data: InputData[];
    serverPagination: boolean;
    isRawRecords: boolean;
    defaultAlignPN: boolean;
    showCellBars: boolean;
    colorPositiveNegative: boolean;
    totals: DataRecord | undefined;
    columnColorFormatters: ColorFormatters;
    allowRearrangeColumns?: boolean;
    basicColorFormatters?: {
        [Key: string]: BasicColorFormatterType;
    }[];
    isUsingTimeComparison?: boolean;
    emitCrossFilters?: boolean;
    alignPositiveNegative: boolean;
    slice_id: number;
};
export declare const useColDefs: ({ columns, data, serverPagination, isRawRecords, defaultAlignPN, showCellBars, colorPositiveNegative, totals, columnColorFormatters, allowRearrangeColumns, basicColorFormatters, isUsingTimeComparison, emitCrossFilters, alignPositiveNegative, slice_id, }: UseColDefsProps) => ColDef<any, any>[];
export {};
//# sourceMappingURL=useColDefs.d.ts.map