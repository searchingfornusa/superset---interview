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
import { ControlPanelState, ControlState, ControlStateMapping } from '../types';
export declare const aggregationChoices: {
    readonly raw: {
        readonly label: "Overall value";
        readonly compute: (data: number[]) => number | null;
    };
    readonly LAST_VALUE: {
        readonly label: "Last Value";
        readonly compute: (data: number[]) => number | null;
    };
    readonly sum: {
        readonly label: "Total (Sum)";
        readonly compute: (data: number[]) => number | null;
    };
    readonly mean: {
        readonly label: "Average (Mean)";
        readonly compute: (data: number[]) => number | null;
    };
    readonly min: {
        readonly label: "Minimum";
        readonly compute: (data: number[]) => number | null;
    };
    readonly max: {
        readonly label: "Maximum";
        readonly compute: (data: number[]) => number | null;
    };
    readonly median: {
        readonly label: "Median";
        readonly compute: (data: number[]) => number | null;
    };
};
export declare const contributionModeControl: {
    name: string;
    config: {
        type: string;
        label: string;
        default: null;
        choices: (string | null)[][];
        description: string;
    };
};
export declare const aggregationControl: {
    name: string;
    config: {
        type: string;
        label: string;
        default: string;
        clearable: boolean;
        renderTrigger: boolean;
        choices: string[][];
        description: string;
        provideFormDataToProps: boolean;
        mapStateToProps: ({ form_data }: ControlPanelState) => {
            value: any;
        };
    };
};
export declare const xAxisSortControl: {
    name: string;
    config: {
        type: string;
        label: (state: ControlPanelState) => string;
        description: string;
        shouldMapStateToProps: () => boolean;
        mapStateToProps: (state: ControlPanelState, controlState: ControlState) => {
            shouldReset: boolean;
            options: {
                value: string;
                label: string;
            }[];
        };
        visibility: ({ controls }: {
            controls: ControlStateMapping;
        }) => boolean;
    };
};
export declare const xAxisSortAscControl: {
    name: string;
    config: {
        type: string;
        label: (state: ControlPanelState) => string;
        default: boolean;
        description: string;
        visibility: ({ controls }: {
            controls: ControlStateMapping;
        }) => boolean;
    };
};
export declare const xAxisForceCategoricalControl: {
    name: string;
    config: {
        type: string;
        label: () => string;
        default: boolean;
        description: string;
        initialValue: (control: ControlState, state: ControlPanelState | null) => import("@superset-ui/core").JsonValue | undefined;
        renderTrigger: boolean;
        visibility: ({ controls }: {
            controls: ControlStateMapping;
        }) => boolean;
        shouldMapStateToProps: () => boolean;
    };
};
//# sourceMappingURL=customControls.d.ts.map