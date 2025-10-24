import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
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
import { useMemo } from 'react';
import { styled } from '../../../theme';
import { generateMatrixifyGrid } from './MatrixifyGridGenerator';
import MatrixifyGridCell from './MatrixifyGridCell';
// Layout constants
const HEADER_HEIGHT = 24; // Height for column headers and width for row headers (reduced from 32)
const HEADER_MIN_WIDTH = 20; // Minimum width for row headers (reduced from 24)
const HEADER_MAX_WIDTH = 24; // Maximum width for row headers (reduced from 32)
const GRID_GAP = 8; // Gap between grid cells (reduced from 16 for more density)
const GROUP_SPACING = 16; // Spacing between column groups when wrapping (reduced from 32)
const DEFAULT_ROW_HEIGHT = 300; // Default height for each row
const DEFAULT_CHARTS_PER_ROW = 3; // Default number of charts per row when not fitting dynamically
const GridContainer = styled.div `
  width: 100%;
  ${({ height }) => height && `height: ${height}px;`}
  padding: ${({ theme }) => theme.sizeUnit}px; /* Reduced padding for more density */
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`;
const GridScrollContainer = styled.div `
  flex: 1;
  overflow: auto;
  min-height: 0;
`;
const GridLayout = styled.div `
  display: grid;
  grid-template-columns: ${({ maxColumns, hasRowHeaders }) => hasRowHeaders
    ? `${HEADER_HEIGHT}px repeat(${maxColumns}, minmax(0, 1fr))`
    : `repeat(${maxColumns}, minmax(0, 1fr))`};
  ${({ hasColumnHeaders, rowHeight }) => hasColumnHeaders
    ? `grid-template-rows: ${HEADER_HEIGHT}px; grid-auto-rows: ${rowHeight}px;`
    : `grid-auto-rows: ${rowHeight}px;`}
  gap: ${GRID_GAP}px;
  width: 100%;
  min-width: 0;
  min-height: 0;
`;
const GridGroup = styled.div `
  margin-bottom: ${({ isLast }) => (isLast ? 0 : GROUP_SPACING)}px;
`;
const GridHeader = styled.div `
  background-color: ${({ theme }) => theme.colorFillAlter};
  padding: ${({ theme }) => theme.sizeUnit / 2}px; /* Reduced padding */
  font-weight: ${({ theme }) => theme.fontWeightStrong};
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colorBorder};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${({ theme }) => theme.fontSizeSM}px; /* Back to small (readable) font */

  &.matrixify-row-header {
    writing-mode: vertical-rl;
    transform: rotate(-180deg);
    padding: ${({ theme }) => theme.sizeUnit}px
      ${({ theme }) => theme.sizeUnit / 4}px; /* Tighter padding */
    min-width: ${HEADER_MIN_WIDTH}px;
    max-width: ${HEADER_MAX_WIDTH}px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &.matrixify-col-header {
    height: ${HEADER_HEIGHT}px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;
function MatrixifyGridRenderer({ formData, datasource, width, height, hooks, }) {
    // Generate grid structure from form data
    const grid = useMemo(() => generateMatrixifyGrid(formData), [formData]);
    // Determine layout parameters - only show headers/labels if layout is enabled
    const showRowLabels = formData.matrixify_enable_vertical_layout === true &&
        (formData.matrixify_show_row_labels ?? true);
    const showColumnHeaders = formData.matrixify_enable_horizontal_layout === true &&
        (formData.matrixify_show_column_headers ?? true);
    const rowHeight = formData.matrixify_row_height || DEFAULT_ROW_HEIGHT;
    const fitColumnsDynamically = formData.matrixify_fit_columns_dynamically ?? true;
    const chartsPerRow = formData.matrixify_charts_per_row || DEFAULT_CHARTS_PER_ROW;
    // Calculate column groups for wrapping - must be before conditional return
    const columnGroups = useMemo(() => {
        if (!grid) {
            return [];
        }
        const { colHeaders: headers } = grid;
        const totalCols = headers.length;
        const colsPerRow = fitColumnsDynamically
            ? totalCols
            : Math.min(chartsPerRow, totalCols);
        const groups = [];
        for (let i = 0; i < totalCols; i += colsPerRow) {
            groups.push({
                startIdx: i,
                endIdx: Math.min(i + colsPerRow, totalCols),
                headers: headers.slice(i, Math.min(i + colsPerRow, totalCols)),
            });
        }
        return groups;
    }, [grid, fitColumnsDynamically, chartsPerRow]);
    if (!grid) {
        return null;
    }
    const { rowHeaders, colHeaders, cells } = grid;
    // Calculate actual columns per row
    const totalColumns = colHeaders.length;
    const columnsPerRow = fitColumnsDynamically
        ? totalColumns
        : Math.min(chartsPerRow, totalColumns);
    const hasRowHeaders = showRowLabels && rowHeaders.length > 0;
    const hasColumnHeaders = showColumnHeaders && colHeaders.length > 0;
    return (_jsx(GridContainer, { height: height, children: _jsx(GridScrollContainer, { children: cells.map((row, rowIdx) => (_jsx("div", { children: columnGroups.map((colGroup, groupIdx) => {
                    const groupColumns = colGroup.endIdx - colGroup.startIdx;
                    const emptyColumns = columnsPerRow - groupColumns;
                    const isLastGroup = groupIdx === columnGroups.length - 1;
                    const isLastRow = rowIdx === cells.length - 1;
                    // Show headers: always when wrapping (multiple column groups), only first row when not wrapping
                    const showHeadersForThisGroup = hasColumnHeaders && (columnGroups.length > 1 || rowIdx === 0);
                    return (_jsx(GridGroup, { isLast: isLastGroup && isLastRow, children: _jsxs(GridLayout, { columns: groupColumns, maxColumns: columnsPerRow, hasRowHeaders: hasRowHeaders, rowHeight: rowHeight, hasColumnHeaders: showHeadersForThisGroup, children: [showHeadersForThisGroup && hasRowHeaders && _jsx("div", {}), showHeadersForThisGroup && (_jsxs(_Fragment, { children: [colGroup.headers.map((header, idx) => (_jsx(GridHeader, { className: "matrixify-col-header", title: header, children: header }, `col-header-${rowIdx}-${groupIdx}-${idx}`))), Array.from({ length: emptyColumns }).map((_, idx) => (_jsx("div", {}, `empty-header-${rowIdx}-${groupIdx}-${idx}`)))] })), hasRowHeaders && groupIdx === 0 && (_jsx(GridHeader, { className: "matrixify-row-header", title: rowHeaders[rowIdx], children: rowHeaders[rowIdx] }, `row-header-${rowIdx}`)), hasRowHeaders && groupIdx > 0 && _jsx("div", {}), row
                                    .slice(colGroup.startIdx, colGroup.endIdx)
                                    .map((cell, colIdx) => cell ? (_jsx(MatrixifyGridCell, { cell: cell, rowHeight: rowHeight, datasource: datasource, hooks: hooks }, cell.id)) : null), Array.from({ length: emptyColumns }).map((_, idx) => (_jsx("div", {}, `empty-cell-${rowIdx}-${groupIdx}-${idx}`)))] }) }, `row-${rowIdx}-col-group-${groupIdx}`));
                }) }, `row-${rowIdx}`))) }) }));
}
export default MatrixifyGridRenderer;
//# sourceMappingURL=MatrixifyGridRenderer.js.map