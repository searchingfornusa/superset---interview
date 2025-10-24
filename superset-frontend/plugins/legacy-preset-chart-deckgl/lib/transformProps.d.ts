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
import { ChartProps } from '@superset-ui/core';
export default function transformProps(chartProps: ChartProps): {
    datasource: import("@superset-ui/core").Datasource;
    emitCrossFilters: boolean | undefined;
    formData: import("@superset-ui/core").PlainObject;
    height: number;
    onAddFilter: (newFilters: import("@superset-ui/core").DataRecordFilters, merge?: boolean | undefined) => void;
    onContextMenu: import("@superset-ui/core").HandlerFunction;
    payload: import("@superset-ui/core").QueryData;
    setControlValue: import("@superset-ui/core").HandlerFunction;
    filterState: import("@superset-ui/core").FilterState;
    viewport: any;
    width: number;
    setDataMask: import("@superset-ui/core").SetDataMaskHook;
};
//# sourceMappingURL=transformProps.d.ts.map