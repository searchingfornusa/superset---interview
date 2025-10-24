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
import { EChartsCoreOption } from 'echarts';
import { EchartsGanttChartProps, EchartsGanttFormData } from './types';
import { Refs } from '../types';
export default function transformProps(chartProps: EchartsGanttChartProps): {
    formData: EchartsGanttFormData;
    queriesData: import("@superset-ui/core").ChartDataResponseResult[];
    echartOptions: EChartsCoreOption;
    height: number;
    filterState: import("@superset-ui/core").FilterState;
    width: number;
    theme: import("@superset-ui/core").SupersetTheme;
    hooks: {
        onAddFilter?: ((newFilters: import("@superset-ui/core").DataRecordFilters, merge?: boolean | undefined) => void) | undefined;
        onContextMenu?: import("@superset-ui/core").HandlerFunction | undefined;
        onError?: import("@superset-ui/core").HandlerFunction | undefined;
        onLegendStateChanged?: import("@superset-ui/core").HandlerFunction | undefined;
        setControlValue?: import("@superset-ui/core").HandlerFunction | undefined;
        setDataMask?: import("@superset-ui/core").SetDataMaskHook | undefined;
        setTooltip?: import("@superset-ui/core").HandlerFunction | undefined;
        onLegendScroll?: import("@superset-ui/core").HandlerFunction | undefined;
    } & import("@superset-ui/core").PlainObject;
    emitCrossFilters: boolean | undefined;
    datasource: import("@superset-ui/core").Datasource;
    refs: Refs;
    setControlValue: import("@superset-ui/core").HandlerFunction | undefined;
    onLegendStateChanged: import("@superset-ui/core").HandlerFunction | undefined;
};
//# sourceMappingURL=transformProps.d.ts.map