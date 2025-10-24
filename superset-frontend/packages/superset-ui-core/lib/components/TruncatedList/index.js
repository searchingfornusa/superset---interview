import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "@emotion/react/jsx-runtime";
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
import { styled, t, useTruncation } from '@superset-ui/core';
import { Tooltip } from '@superset-ui/core/components';
const StyledTruncatedList = styled.div `
  & > span {
    width: 100%;
    display: flex;

    .ant-tooltip-open {
      display: inline;
    }
  }
`;
const StyledVisibleItems = styled.span `
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block;
  width: 100%;
  vertical-align: bottom;
`;
const StyledVisibleItem = styled.span `
  &:not(:last-child)::after {
    content: ', ';
  }
`;
const StyledTooltipItem = styled.div `
  .link {
    color: ${({ theme }) => theme.colorTextTertiary};
    display: block;
    text-decoration: underline;
  }
`;
const StyledPlus = styled.span `
  ${({ theme }) => `
  cursor: pointer;
  color: ${theme.colorPrimaryText};
  font-weight: ${theme.fontWeightNormal};
  `}
`;
export default function TruncatedList({ items, renderVisibleItem = item => item, renderTooltipItem = item => item, getKey = item => item, maxLinks = 20, }) {
    const [itemsNotInTooltipRef, plusRef, elementsTruncated, hasHiddenElements] = useTruncation();
    const nMoreItems = useMemo(() => (items.length > maxLinks ? items.length - maxLinks : undefined), [items, maxLinks]);
    const itemsNotInTooltip = useMemo(() => (_jsx(StyledVisibleItems, { ref: itemsNotInTooltipRef, "data-test": "crosslinks", children: items.map(item => (_jsx(StyledVisibleItem, { children: renderVisibleItem(item) }, getKey(item)))) })), [getKey, items, renderVisibleItem]);
    const itemsInTooltip = useMemo(() => items
        .slice(0, maxLinks)
        .map(item => (_jsx(StyledTooltipItem, { children: renderTooltipItem(item) }, getKey(item)))), [getKey, items, maxLinks, renderTooltipItem]);
    return (_jsx(StyledTruncatedList, { children: _jsxs(Tooltip, { placement: "top", title: elementsTruncated ? (_jsxs(_Fragment, { children: [itemsInTooltip, nMoreItems && _jsx("span", { children: t('+ %s more', nMoreItems) })] })) : null, children: [itemsNotInTooltip, hasHiddenElements && (_jsxs(StyledPlus, { ref: plusRef, children: ["+", elementsTruncated] }))] }) }));
}
//# sourceMappingURL=index.js.map