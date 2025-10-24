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
/**
 * Constants for Matrixify filter generation
 * These match the literal types used in Filter.ts
 */
export const MatrixifyFilterConstants = {
    // Filter expression types
    ExpressionType: {
        SIMPLE: 'SIMPLE',
        SQL: 'SQL',
    },
    // Filter clauses
    Clause: {
        WHERE: 'WHERE',
        HAVING: 'HAVING',
    },
    // Filter operators
    Operator: {
        EQUALS: '==',
        NOT_EQUALS: '!=',
        IN: 'IN',
        NOT_IN: 'NOT IN',
    },
};
/**
 * Helper function to extract Matrixify configuration from form data
 */
export function getMatrixifyConfig(formData) {
    const hasRowConfig = formData.matrixify_mode_rows;
    const hasColumnConfig = formData.matrixify_mode_columns;
    if (!hasRowConfig && !hasColumnConfig) {
        return null;
    }
    return {
        rows: {
            mode: formData.matrixify_mode_rows || 'metrics',
            metrics: formData.matrixify_rows,
            selectionMode: formData.matrixify_dimension_selection_mode_rows,
            dimension: formData.matrixify_dimension_rows,
            topnValue: formData.matrixify_topn_value_rows,
            topnMetric: formData.matrixify_topn_metric_rows,
            topnOrder: formData.matrixify_topn_order_rows,
        },
        columns: {
            mode: formData.matrixify_mode_columns || 'metrics',
            metrics: formData.matrixify_columns,
            selectionMode: formData.matrixify_dimension_selection_mode_columns,
            dimension: formData.matrixify_dimension_columns,
            topnValue: formData.matrixify_topn_value_columns,
            topnMetric: formData.matrixify_topn_metric_columns,
            topnOrder: formData.matrixify_topn_order_columns,
        },
    };
}
/**
 * Check if Matrixify is enabled and properly configured
 */
export function isMatrixifyEnabled(formData) {
    // Check if either vertical or horizontal layout is enabled
    const hasVerticalLayout = formData.matrixify_enable_vertical_layout === true;
    const hasHorizontalLayout = formData.matrixify_enable_horizontal_layout === true;
    if (!hasVerticalLayout && !hasHorizontalLayout) {
        return false;
    }
    // Then validate that we have proper configuration
    const config = getMatrixifyConfig(formData);
    if (!config) {
        return false;
    }
    const hasRowData = config.rows.mode === 'metrics'
        ? config.rows.metrics && config.rows.metrics.length > 0
        : config.rows.dimension?.dimension &&
            (config.rows.selectionMode === 'topn' ||
                (config.rows.dimension.values &&
                    config.rows.dimension.values.length > 0));
    const hasColumnData = config.columns.mode === 'metrics'
        ? config.columns.metrics && config.columns.metrics.length > 0
        : config.columns.dimension?.dimension &&
            (config.columns.selectionMode === 'topn' ||
                (config.columns.dimension.values &&
                    config.columns.dimension.values.length > 0));
    return Boolean(hasRowData || hasColumnData);
}
/**
 * Get validation errors for matrixify configuration
 */
export function getMatrixifyValidationErrors(formData) {
    const errors = [];
    // Only validate if matrixify is enabled
    const hasVerticalLayout = formData.matrixify_enable_vertical_layout === true;
    const hasHorizontalLayout = formData.matrixify_enable_horizontal_layout === true;
    if (!hasVerticalLayout && !hasHorizontalLayout) {
        return errors;
    }
    const config = getMatrixifyConfig(formData);
    if (!config) {
        errors.push('Please configure at least one row or column axis');
        return errors;
    }
    // Check row configuration (only if explicitly set in form data)
    const hasRowMode = Boolean(formData.matrixify_mode_rows);
    if (hasRowMode) {
        const hasRowData = config.rows.mode === 'metrics'
            ? config.rows.metrics && config.rows.metrics.length > 0
            : config.rows.dimension?.dimension &&
                (config.rows.selectionMode === 'topn' ||
                    (config.rows.dimension.values &&
                        config.rows.dimension.values.length > 0));
        if (!hasRowData) {
            if (config.rows.mode === 'metrics') {
                errors.push('Please select at least one metric for rows');
            }
            else {
                errors.push('Please select a dimension and values for rows');
            }
        }
    }
    // Check column configuration (only if explicitly set in form data)
    const hasColumnMode = Boolean(formData.matrixify_mode_columns);
    if (hasColumnMode) {
        const hasColumnData = config.columns.mode === 'metrics'
            ? config.columns.metrics && config.columns.metrics.length > 0
            : config.columns.dimension?.dimension &&
                (config.columns.selectionMode === 'topn' ||
                    (config.columns.dimension.values &&
                        config.columns.dimension.values.length > 0));
        if (!hasColumnData) {
            if (config.columns.mode === 'metrics') {
                errors.push('Please select at least one metric for columns');
            }
            else {
                errors.push('Please select a dimension and values for columns');
            }
        }
    }
    // Must have at least one valid axis
    if (hasRowMode || hasColumnMode) {
        const hasRowData = config.rows.mode === 'metrics'
            ? config.rows.metrics && config.rows.metrics.length > 0
            : config.rows.dimension?.dimension &&
                (config.rows.selectionMode === 'topn' ||
                    (config.rows.dimension.values &&
                        config.rows.dimension.values.length > 0));
        const hasColumnData = config.columns.mode === 'metrics'
            ? config.columns.metrics && config.columns.metrics.length > 0
            : config.columns.dimension?.dimension &&
                (config.columns.selectionMode === 'topn' ||
                    (config.columns.dimension.values &&
                        config.columns.dimension.values.length > 0));
        if (!hasRowData && !hasColumnData) {
            errors.push('Configure at least one complete row or column axis');
        }
    }
    else {
        errors.push('Please configure at least one row or column axis');
    }
    return errors;
}
//# sourceMappingURL=matrixify.js.map