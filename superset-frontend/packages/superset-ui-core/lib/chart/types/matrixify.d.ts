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
import { AdhocMetric } from '../../query';
/**
 * Constants for Matrixify filter generation
 * These match the literal types used in Filter.ts
 */
export declare const MatrixifyFilterConstants: {
    ExpressionType: {
        SIMPLE: "SIMPLE";
        SQL: "SQL";
    };
    Clause: {
        WHERE: "WHERE";
        HAVING: "HAVING";
    };
    Operator: {
        EQUALS: "==";
        NOT_EQUALS: "!=";
        IN: "IN";
        NOT_IN: "NOT IN";
    };
};
/**
 * Mode for selecting matrix axis values
 */
export type MatrixifyMode = 'metrics' | 'dimensions';
/**
 * Selection method for dimension values
 */
export type MatrixifySelectionMode = 'members' | 'topn';
/**
 * Sort order for top N selection
 */
export type MatrixifySortOrder = 'asc' | 'desc';
/**
 * Dimension value selection containing both the dimension column and selected values
 */
export interface MatrixifyDimensionValue {
    dimension: string;
    values: any[];
}
/**
 * Configuration for a single axis (rows or columns) in the matrix
 */
export interface MatrixifyAxisConfig {
    /** Whether to use metrics or dimensions for this axis */
    mode: MatrixifyMode;
    /** Selected metrics when mode is 'metrics' */
    metrics?: AdhocMetric[];
    /** Dimension selection mode when mode is 'dimensions' */
    selectionMode?: MatrixifySelectionMode;
    /** Selected dimension and values when mode is 'dimensions' */
    dimension?: MatrixifyDimensionValue;
    /** Top N value when selectionMode is 'topn' */
    topnValue?: number;
    /** Metric for ordering top N values */
    topnMetric?: AdhocMetric;
    /** Sort order for top N values */
    topnOrder?: MatrixifySortOrder;
}
/**
 * Complete Matrixify configuration in form data
 */
export interface MatrixifyFormData {
    matrixify_enable_vertical_layout?: boolean;
    matrixify_enable_horizontal_layout?: boolean;
    matrixify_mode_rows?: MatrixifyMode;
    matrixify_rows?: AdhocMetric[];
    matrixify_dimension_selection_mode_rows?: MatrixifySelectionMode;
    matrixify_dimension_rows?: MatrixifyDimensionValue;
    matrixify_topn_value_rows?: number;
    matrixify_topn_metric_rows?: AdhocMetric;
    matrixify_topn_order_rows?: MatrixifySortOrder;
    matrixify_mode_columns?: MatrixifyMode;
    matrixify_columns?: AdhocMetric[];
    matrixify_dimension_selection_mode_columns?: MatrixifySelectionMode;
    matrixify_dimension_columns?: MatrixifyDimensionValue;
    matrixify_topn_value_columns?: number;
    matrixify_topn_metric_columns?: AdhocMetric;
    matrixify_topn_order_columns?: MatrixifySortOrder;
    matrixify_row_height?: number;
    matrixify_fit_columns_dynamically?: boolean;
    matrixify_charts_per_row?: number;
    matrixify_cell_title_template?: string;
    matrixify_show_row_labels?: boolean;
    matrixify_show_column_headers?: boolean;
}
/**
 * Processed matrix configuration after form data is transformed
 */
export interface MatrixifyConfig {
    rows: MatrixifyAxisConfig;
    columns: MatrixifyAxisConfig;
}
/**
 * Helper function to extract Matrixify configuration from form data
 */
export declare function getMatrixifyConfig(formData: MatrixifyFormData & any): MatrixifyConfig | null;
/**
 * Check if Matrixify is enabled and properly configured
 */
export declare function isMatrixifyEnabled(formData: MatrixifyFormData): boolean;
/**
 * Get validation errors for matrixify configuration
 */
export declare function getMatrixifyValidationErrors(formData: MatrixifyFormData): string[];
/**
 * Grid cell representing a single chart in the matrix
 */
export interface MatrixifyGridCell {
    /** Unique identifier for this cell */
    id: string;
    /** Row index in the grid */
    row: number;
    /** Column index in the grid */
    col: number;
    /** Row label (metric name or dimension value) */
    rowLabel: string;
    /** Column label (metric name or dimension value) */
    colLabel: string;
    /** Computed title for the cell (from template or default) */
    title?: string;
    /** Form data for this specific cell's chart */
    formData: any;
}
/**
 * Complete grid structure for rendering
 */
export interface MatrixifyGrid {
    /** Row headers */
    rowHeaders: string[];
    /** Column headers */
    colHeaders: string[];
    /** 2D array of cells [row][col] */
    cells: (MatrixifyGridCell | null)[][];
    /** Original form data used to generate the grid */
    baseFormData: MatrixifyFormData;
}
//# sourceMappingURL=matrixify.d.ts.map