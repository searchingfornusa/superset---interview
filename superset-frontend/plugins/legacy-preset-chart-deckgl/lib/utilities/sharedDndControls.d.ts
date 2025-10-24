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
export declare const dndLineColumn: {
    name: string;
    config: {
        label: string;
        description: string;
        clearable?: boolean | undefined;
        freeForm?: boolean | undefined;
        multi?: boolean | undefined;
        valueKey?: string | undefined;
        labelKey?: string | undefined;
        options?: import("@superset-ui/chart-controls").SelectOption[] | undefined;
        optionRenderer?: ((option: import("@superset-ui/chart-controls").SelectOption) => import("react").ReactNode) | undefined;
        valueRenderer?: ((option: import("@superset-ui/chart-controls").SelectOption) => import("react").ReactNode) | undefined;
        filterOption?: ((option: import("@superset-ui/chart-controls").FilterOption<import("@superset-ui/chart-controls").SelectOption>, rawInput: string) => Boolean) | null | undefined;
        type: any;
        default?: import("@superset-ui/core").JsonValue | undefined;
        initialValue?: import("@superset-ui/core").JsonValue | undefined;
        renderTrigger?: boolean | undefined;
        validators?: import("@superset-ui/chart-controls").ControlValueValidator<any, import("@superset-ui/chart-controls").SelectOption, import("@superset-ui/core").JsonValue>[] | undefined;
        warning?: import("react").ReactNode;
        error?: import("react").ReactNode;
        shouldMapStateToProps?: ((prevState: import("@superset-ui/chart-controls").ControlPanelState, state: import("@superset-ui/chart-controls").ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => boolean) | undefined;
        mapStateToProps?: ((state: import("@superset-ui/chart-controls").ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => import("@superset-ui/chart-controls").ExtraControlProps) | undefined;
        visibility?: ((props: import("@superset-ui/chart-controls").ControlPanelsContainerProps, controlData: {
            [x: string]: any;
        }) => boolean) | undefined;
        disableStash?: boolean | undefined;
        hidden?: boolean | ((props: import("@superset-ui/chart-controls").ControlPanelsContainerProps, controlData: {
            [x: string]: any;
        }) => boolean) | undefined;
    } | {
        label: string;
        description: string;
        type: any;
        default?: import("@superset-ui/core").JsonValue | undefined;
        initialValue?: import("@superset-ui/core").JsonValue | undefined;
        renderTrigger?: boolean | undefined;
        validators?: import("@superset-ui/chart-controls").ControlValueValidator<any, import("@superset-ui/chart-controls").SelectOption, import("@superset-ui/core").JsonValue>[] | undefined;
        warning?: import("react").ReactNode;
        error?: import("react").ReactNode;
        shouldMapStateToProps?: ((prevState: import("@superset-ui/chart-controls").ControlPanelState, state: import("@superset-ui/chart-controls").ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => boolean) | undefined;
        mapStateToProps?: ((state: import("@superset-ui/chart-controls").ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => import("@superset-ui/chart-controls").ExtraControlProps) | undefined;
        visibility?: ((props: import("@superset-ui/chart-controls").ControlPanelsContainerProps, controlData: {
            [x: string]: any;
        }) => boolean) | undefined;
        disableStash?: boolean | undefined;
        hidden?: boolean | ((props: import("@superset-ui/chart-controls").ControlPanelsContainerProps, controlData: {
            [x: string]: any;
        }) => boolean) | undefined;
    };
};
export declare const dndGeojsonColumn: {
    name: string;
    config: {
        label: string;
        description: string;
        clearable?: boolean | undefined;
        freeForm?: boolean | undefined;
        multi?: boolean | undefined;
        valueKey?: string | undefined;
        labelKey?: string | undefined;
        options?: import("@superset-ui/chart-controls").SelectOption[] | undefined;
        optionRenderer?: ((option: import("@superset-ui/chart-controls").SelectOption) => import("react").ReactNode) | undefined;
        valueRenderer?: ((option: import("@superset-ui/chart-controls").SelectOption) => import("react").ReactNode) | undefined;
        filterOption?: ((option: import("@superset-ui/chart-controls").FilterOption<import("@superset-ui/chart-controls").SelectOption>, rawInput: string) => Boolean) | null | undefined;
        type: any;
        default?: import("@superset-ui/core").JsonValue | undefined;
        initialValue?: import("@superset-ui/core").JsonValue | undefined;
        renderTrigger?: boolean | undefined;
        validators?: import("@superset-ui/chart-controls").ControlValueValidator<any, import("@superset-ui/chart-controls").SelectOption, import("@superset-ui/core").JsonValue>[] | undefined;
        warning?: import("react").ReactNode;
        error?: import("react").ReactNode;
        shouldMapStateToProps?: ((prevState: import("@superset-ui/chart-controls").ControlPanelState, state: import("@superset-ui/chart-controls").ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => boolean) | undefined;
        mapStateToProps?: ((state: import("@superset-ui/chart-controls").ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => import("@superset-ui/chart-controls").ExtraControlProps) | undefined;
        visibility?: ((props: import("@superset-ui/chart-controls").ControlPanelsContainerProps, controlData: {
            [x: string]: any;
        }) => boolean) | undefined;
        disableStash?: boolean | undefined;
        hidden?: boolean | ((props: import("@superset-ui/chart-controls").ControlPanelsContainerProps, controlData: {
            [x: string]: any;
        }) => boolean) | undefined;
    } | {
        label: string;
        description: string;
        type: any;
        default?: import("@superset-ui/core").JsonValue | undefined;
        initialValue?: import("@superset-ui/core").JsonValue | undefined;
        renderTrigger?: boolean | undefined;
        validators?: import("@superset-ui/chart-controls").ControlValueValidator<any, import("@superset-ui/chart-controls").SelectOption, import("@superset-ui/core").JsonValue>[] | undefined;
        warning?: import("react").ReactNode;
        error?: import("react").ReactNode;
        shouldMapStateToProps?: ((prevState: import("@superset-ui/chart-controls").ControlPanelState, state: import("@superset-ui/chart-controls").ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => boolean) | undefined;
        mapStateToProps?: ((state: import("@superset-ui/chart-controls").ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => import("@superset-ui/chart-controls").ExtraControlProps) | undefined;
        visibility?: ((props: import("@superset-ui/chart-controls").ControlPanelsContainerProps, controlData: {
            [x: string]: any;
        }) => boolean) | undefined;
        disableStash?: boolean | undefined;
        hidden?: boolean | ((props: import("@superset-ui/chart-controls").ControlPanelsContainerProps, controlData: {
            [x: string]: any;
        }) => boolean) | undefined;
    };
};
//# sourceMappingURL=sharedDndControls.d.ts.map