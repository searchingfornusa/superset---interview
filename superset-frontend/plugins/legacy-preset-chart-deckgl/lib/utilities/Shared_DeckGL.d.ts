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
import { validateNonEmpty, validateMapboxStylesUrl } from '@superset-ui/core';
import { ControlPanelState, CustomControlItem } from '@superset-ui/chart-controls';
import { ColorSchemeType } from './utils';
import { TooltipTemplateControl } from './TooltipTemplateControl';
export declare const DEFAULT_DECKGL_COLOR: {
    r: number;
    g: number;
    b: number;
    a: number;
};
export declare const DEFAULT_DECKGL_TILES: string[][];
export declare const filterNulls: {
    name: string;
    config: {
        type: string;
        label: string;
        default: boolean;
        description: string;
    };
};
export declare const autozoom: {
    name: string;
    config: {
        type: string;
        label: string;
        default: boolean;
        renderTrigger: boolean;
        description: string;
    };
};
export declare const dimension: CustomControlItem;
export declare const jsColumns: {
    name: string;
    config: {
        label: string;
        default: never[];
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
        initialValue?: import("@superset-ui/core").JsonValue | undefined;
        renderTrigger?: boolean | undefined;
        validators?: import("@superset-ui/chart-controls").ControlValueValidator<any, import("@superset-ui/chart-controls").SelectOption, import("@superset-ui/core").JsonValue>[] | undefined;
        warning?: import("react").ReactNode;
        error?: import("react").ReactNode;
        shouldMapStateToProps?: ((prevState: ControlPanelState, state: ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => boolean) | undefined;
        mapStateToProps?: ((state: ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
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
        default: never[];
        description: string;
        type: any;
        initialValue?: import("@superset-ui/core").JsonValue | undefined;
        renderTrigger?: boolean | undefined;
        validators?: import("@superset-ui/chart-controls").ControlValueValidator<any, import("@superset-ui/chart-controls").SelectOption, import("@superset-ui/core").JsonValue>[] | undefined;
        warning?: import("react").ReactNode;
        error?: import("react").ReactNode;
        shouldMapStateToProps?: ((prevState: ControlPanelState, state: ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
            [x: string]: any;
        } | undefined) => boolean) | undefined;
        mapStateToProps?: ((state: ControlPanelState, controlState: import("@superset-ui/chart-controls").ControlState<import("@superset-ui/chart-controls").ControlType, import("@superset-ui/chart-controls").SelectOption>, chartState?: {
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
export declare const jsDataMutator: {
    name: string;
    config: {
        type: string;
        language: string;
        label: string;
        description: string;
        height: number;
        default: string;
        aboveEditorSection: import("@emotion/react/jsx-runtime").JSX.Element;
        warning: string | null;
        readOnly: boolean;
    };
};
export declare const jsTooltip: {
    name: string;
    config: {
        type: string;
        language: string;
        label: string;
        description: string;
        height: number;
        default: string;
        aboveEditorSection: import("@emotion/react/jsx-runtime").JSX.Element;
        warning: string | null;
        readOnly: boolean;
    };
};
export declare const jsOnclickHref: {
    name: string;
    config: {
        type: string;
        language: string;
        label: string;
        description: string;
        height: number;
        default: string;
        aboveEditorSection: import("@emotion/react/jsx-runtime").JSX.Element;
        warning: string | null;
        readOnly: boolean;
    };
};
export declare const legendFormat: {
    name: string;
    config: {
        label: string;
        description: string;
        type: string;
        clearable: boolean;
        default: string;
        choices: [string, string][];
        renderTrigger: boolean;
        freeForm: boolean;
    };
};
export declare const legendPosition: {
    name: string;
    config: {
        label: string;
        description: string;
        type: string;
        clearable: boolean;
        default: string;
        choices: (string | null)[][];
        renderTrigger: boolean;
    };
};
export declare const lineColumn: {
    name: string;
    config: {
        type: string;
        label: string;
        default: null;
        description: string;
        mapStateToProps: (state: ControlPanelState) => {
            choices: string[][];
        };
        validators: (typeof validateNonEmpty)[];
    };
};
export declare const lineWidth: {
    name: string;
    config: {
        type: string;
        label: string;
        renderTrigger: boolean;
        isInt: boolean;
        default: number;
        description: string;
    };
};
export declare const fillColorPicker: CustomControlItem;
export declare const strokeColorPicker: CustomControlItem;
export declare const filled: {
    name: string;
    config: {
        type: string;
        label: string;
        renderTrigger: boolean;
        description: string;
        default: boolean;
    };
};
export declare const stroked: {
    name: string;
    config: {
        type: string;
        label: string;
        renderTrigger: boolean;
        description: string;
        default: boolean;
    };
};
export declare const extruded: {
    name: string;
    config: {
        type: string;
        label: string;
        renderTrigger: boolean;
        default: boolean;
        description: string;
    };
};
export declare const gridSize: {
    name: string;
    config: {
        type: string;
        label: string;
        renderTrigger: boolean;
        default: number;
        isInt: boolean;
        description: string;
    };
};
export declare const viewport: {
    name: string;
    config: {
        type: string;
        label: string;
        renderTrigger: boolean;
        description: string;
        default: {
            longitude: number;
            latitude: number;
            zoom: number;
            bearing: number;
            pitch: number;
        };
        dontRefreshOnChange: boolean;
    };
};
export declare const spatial: {
    name: string;
    config: {
        type: string;
        label: string;
        validators: (typeof validateNonEmpty)[];
        description: string;
        mapStateToProps: (state: ControlPanelState) => {
            choices: string[][];
        };
    };
};
export declare const pointRadiusFixed: {
    name: string;
    config: {
        type: string;
        label: string;
        default: {
            type: string;
            value: number;
        };
        description: string;
        mapStateToProps: (state: ControlPanelState) => {
            datasource: import("@superset-ui/chart-controls").Dataset | import("@superset-ui/core").QueryResponse | null;
        };
    };
};
export declare const multiplier: {
    name: string;
    config: {
        type: string;
        label: string;
        isFloat: boolean;
        renderTrigger: boolean;
        default: number;
        description: string;
    };
};
export declare const lineType: {
    name: string;
    config: {
        type: string;
        label: string;
        clearable: boolean;
        default: string;
        description: string;
        choices: string[][];
    };
};
export declare const reverseLongLat: {
    name: string;
    config: {
        type: string;
        label: string;
        default: boolean;
    };
};
export declare const mapboxStyle: {
    name: string;
    config: {
        type: string;
        label: string;
        clearable: boolean;
        renderTrigger: boolean;
        freeForm: boolean;
        validators: (typeof validateMapboxStylesUrl)[];
        choices: string[][];
        default: string;
        description: string;
    };
};
export declare const geojsonColumn: {
    name: string;
    config: {
        type: string;
        label: string;
        validators: (typeof validateNonEmpty)[];
        description: string;
        mapStateToProps: (state: ControlPanelState) => {
            choices: string[][];
        };
    };
};
export declare const tooltipContents: {
    name: string;
    config: {
        type: string;
        label: string;
        multi: boolean;
        freeForm: boolean;
        clearable: boolean;
        default: never[];
        description: string;
        ghostButtonText: string;
        disabledTabs: Set<string>;
        mapStateToProps: (state: any) => {
            columns: any;
            savedMetrics: any;
            datasource: any;
            selectedMetrics: string[];
            disabledTabs: Set<string>;
            formData: any;
        };
    };
};
export declare const tooltipTemplate: {
    name: string;
    config: {
        type: typeof TooltipTemplateControl;
        label: string;
        renderTrigger: boolean;
        debounceDelay: number;
        default: string;
        description: string;
        placeholder: string;
        mapStateToProps: (state: any, control: any) => {
            value: any;
        };
    };
};
export declare const deckGLCategoricalColorSchemeTypeSelect: CustomControlItem;
export declare const deckGLFixedColor: CustomControlItem;
export declare const deckGLCategoricalColor: CustomControlItem;
export declare const deckGLCategoricalColorSchemeSelect: CustomControlItem;
export declare const deckGLLinearColorSchemeSelect: CustomControlItem;
export declare const deckGLColorBreakpointsSelect: CustomControlItem;
export declare const breakpointsDefaultColor: CustomControlItem;
export declare const deckGLCategoricalColorSchemeControls: CustomControlItem[][];
export declare const generateDeckGLColorSchemeControls: ({ defaultSchemeType, disableCategoricalColumn, }: {
    defaultSchemeType?: ColorSchemeType;
    disableCategoricalColumn?: boolean;
}) => CustomControlItem[][];
//# sourceMappingURL=Shared_DeckGL.d.ts.map