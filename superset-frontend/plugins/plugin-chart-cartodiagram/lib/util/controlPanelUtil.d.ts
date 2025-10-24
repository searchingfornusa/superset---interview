import { ControlPanelConfig } from '@superset-ui/chart-controls';
/**
 * Get the layer configuration object from the control panel.
 *
 * @param controlPanel The control panel
 * @returns The layer configuration object or undefined if not found
 */
export declare const getLayerConfig: (controlPanel: ControlPanelConfig) => any;
/**
 * Mutates response of chart request into select options.
 *
 * If a currently selected value is not included in the response,
 * it will be added explicitly, in order to prevent antd from creating
 * a non-user-friendly select option.
 *
 * @param response Response json from resolved http request.
 * @param value The currently selected value of the select input.
 * @returns The list of options for the select input.
 */
export declare const selectedChartMutator: (response: Record<string, any>, value: any) => any[];
//# sourceMappingURL=controlPanelUtil.d.ts.map