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
/// <reference types="react" />
import { QueryFormData, QueryData, SupersetClientInterface } from '../..';
export interface StatefulChartProps {
    chartId?: number;
    formData?: QueryFormData;
    formDataOverrides?: Partial<QueryFormData>;
    chartType?: string;
    width?: number | string;
    height?: number | string;
    onLoad?: (data: QueryData[]) => void;
    onError?: (error: Error) => void;
    onRenderSuccess?: () => void;
    onRenderFailure?: (error: Error) => void;
    force?: boolean;
    timeout?: number;
    showLoading?: boolean;
    loadingComponent?: React.ComponentType;
    errorComponent?: React.ComponentType<{
        error: Error;
    }>;
    noDataComponent?: React.ComponentType;
    client?: SupersetClientInterface;
    disableErrorBoundary?: boolean;
    enableNoResults?: boolean;
    id?: string;
    className?: string;
    hooks?: any;
}
export default function StatefulChart(props: StatefulChartProps): import("@emotion/react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=StatefulChart.d.ts.map