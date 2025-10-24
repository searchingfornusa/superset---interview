/// <reference types="react" />
import { AgGridReact, type AgGridReactProps } from 'ag-grid-react';
export interface ThemedAgGridReactProps extends AgGridReactProps {
    /**
     * Optional theme parameter overrides to customize specific ag-grid theme values.
     * These will be merged with the default Superset theme values.
     *
     * @example
     * ```tsx
     * <ThemedAgGridReact
     *   rowData={data}
     *   columnDefs={columns}
     *   themeOverrides={{
     *     headerBackgroundColor: '#custom-color',
     *     fontSize: 14,
     *   }}
     * />
     * ```
     */
    themeOverrides?: Record<string, any>;
}
/**
 * ThemedAgGridReact - A wrapper around AgGridReact that applies Superset theming
 *
 * This component:
 * - Preserves the full AgGridReactProps interface for drop-in replacement
 * - Applies Superset theme variables via ag-grid's JavaScript theming API
 * - Supports automatic dark/light mode switching
 * - Allows custom theme parameter overrides
 *
 * @example
 * ```tsx
 * <ThemedAgGridReact
 *   rowData={data}
 *   columnDefs={columns}
 *   themeOverrides={{ fontSize: 14 }}
 *   // ... any other AgGridReactProps
 * />
 * ```
 */
export declare const ThemedAgGridReact: import("react").ForwardRefExoticComponent<ThemedAgGridReactProps & import("react").RefAttributes<AgGridReact<any>>>;
export type { CustomCellRendererProps } from 'ag-grid-react';
export type { ColDef, Column, GridOptions, GridState, GridReadyEvent, CellClickedEvent, CellClassParams, IMenuActionParams, IHeaderParams, SortModelItem, ValueFormatterParams, ValueGetterParams, } from 'ag-grid-community';
export { AllCommunityModule, ClientSideRowModelModule, ModuleRegistry, themeQuartz, colorSchemeDark, colorSchemeLight, } from 'ag-grid-community';
export { AgGridReact } from 'ag-grid-react';
export { setupAGGridModules } from './setupAGGridModules';
//# sourceMappingURL=index.d.ts.map