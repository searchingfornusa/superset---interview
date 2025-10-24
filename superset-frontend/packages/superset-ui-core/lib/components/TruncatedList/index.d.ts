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
import { ReactNode, Key } from 'react';
export type TruncatedListProps<ListItemType> = {
    /**
     * Array of input items of type `ListItemType`.
     */
    items: ListItemType[];
    /**
     * Renderer for items not overflowed into the tooltip.
     * Required if `ListItemType` is not renderable by React.
     */
    renderVisibleItem?: (item: ListItemType) => ReactNode;
    /**
     * Renderer for items that are overflowed into the tooltip.
     * Required if `ListItemType` is not renderable by React.
     */
    renderTooltipItem?: (item: ListItemType) => ReactNode;
    /**
     * Returns the React key for an item.
     */
    getKey?: (item: ListItemType) => Key;
    /**
     * The max number of links that should appear in the tooltip.
     */
    maxLinks?: number;
};
export default function TruncatedList<ListItemType>({ items, renderVisibleItem, renderTooltipItem, getKey, maxLinks, }: TruncatedListProps<ListItemType>): import("@emotion/react/jsx-runtime").JSX.Element;
//# sourceMappingURL=index.d.ts.map