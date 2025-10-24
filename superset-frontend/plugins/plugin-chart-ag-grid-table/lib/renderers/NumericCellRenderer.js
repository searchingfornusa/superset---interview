import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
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
import { styled } from '@superset-ui/core';
import { useIsDark } from '../utils/useTableTheme';
const StyledTotalCell = styled.div `
  ${() => `
    font-weight: bold;
  `}
`;
const CellContainer = styled.div `
  display: flex;
  background-color: ${({ backgroundColor }) => backgroundColor || 'transparent'};
  justify-content: ${({ align }) => align || 'left'};
`;
const ArrowContainer = styled.div `
  margin-right: 10px;
  color: ${({ arrowColor }) => arrowColor || 'inherit'};
`;
const Bar = styled.div `
  position: absolute;
  left: ${({ offset }) => `${offset}%`};
  top: 0;
  height: 100%;
  width: ${({ percentage }) => `${percentage}%`};
  background-color: ${({ background }) => background};
  z-index: 1;
`;
/**
 * Cell background width calculation for horizontal bar chart
 */
function cellWidth({ value, valueRange, alignPositiveNegative, }) {
    const [minValue, maxValue] = valueRange;
    if (alignPositiveNegative) {
        const perc = Math.abs(Math.round((value / maxValue) * 100));
        return perc;
    }
    const posExtent = Math.abs(Math.max(maxValue, 0));
    const negExtent = Math.abs(Math.min(minValue, 0));
    const tot = posExtent + negExtent;
    const perc2 = Math.round((Math.abs(value) / tot) * 100);
    return perc2;
}
/**
 * Cell left margin (offset) calculation for horizontal bar chart elements
 * when alignPositiveNegative is not set
 */
function cellOffset({ value, valueRange, alignPositiveNegative, }) {
    if (alignPositiveNegative) {
        return 0;
    }
    const [minValue, maxValue] = valueRange;
    const posExtent = Math.abs(Math.max(maxValue, 0));
    const negExtent = Math.abs(Math.min(minValue, 0));
    const tot = posExtent + negExtent;
    return Math.round((Math.min(negExtent + value, negExtent) / tot) * 100);
}
/**
 * Cell background color calculation for horizontal bar chart
 */
function cellBackground({ value, colorPositiveNegative = false, isDarkTheme = false, }) {
    if (!colorPositiveNegative) {
        return isDarkTheme ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'; // transparent or neutral
    }
    const r = value < 0 ? 150 : 0;
    const g = value >= 0 ? 150 : 0;
    return `rgba(${r},${g},0,0.2)`;
}
export const NumericCellRenderer = (params) => {
    const { value, valueFormatted, node, hasBasicColorFormatters, col, basicColorFormatters, valueRange, alignPositiveNegative, colorPositiveNegative, } = params;
    const isDarkTheme = useIsDark();
    if (node?.rowPinned === 'bottom') {
        return _jsx(StyledTotalCell, { children: valueFormatted ?? value });
    }
    let arrow = '';
    let arrowColor = '';
    if (hasBasicColorFormatters && col?.metricName) {
        arrow =
            basicColorFormatters?.[node?.rowIndex]?.[col.metricName]
                ?.mainArrow;
        arrowColor =
            basicColorFormatters?.[node?.rowIndex]?.[col.metricName]?.arrowColor?.toLowerCase();
    }
    const alignment = col?.config?.horizontalAlign || (col?.isNumeric ? 'right' : 'left');
    if (!valueRange) {
        return (_jsxs(CellContainer, { align: alignment, children: [arrow && (_jsx(ArrowContainer, { arrowColor: arrowColor, children: arrow })), _jsx("div", { children: valueFormatted ?? value })] }));
    }
    const CellWidth = cellWidth({
        value: value,
        valueRange,
        alignPositiveNegative,
    });
    const CellOffset = cellOffset({
        value: value,
        valueRange,
        alignPositiveNegative,
    });
    const background = cellBackground({
        value: value,
        colorPositiveNegative,
        isDarkTheme,
    });
    return (_jsxs("div", { children: [_jsx(Bar, { offset: CellOffset, percentage: CellWidth, background: background }), valueFormatted ?? value] }));
};
//# sourceMappingURL=NumericCellRenderer.js.map