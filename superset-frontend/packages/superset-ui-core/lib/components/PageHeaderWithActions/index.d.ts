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
import { ReactNode, ReactElement } from 'react';
import { SupersetTheme } from '@superset-ui/core';
import type { DropdownProps } from '../Dropdown/types';
import type { TooltipPlacement } from '../Tooltip/types';
import type { CertifiedBadgeProps } from '../CertifiedBadge/types';
import type { DynamicEditableTitleProps } from '../DynamicEditableTitle/types';
import type { FaveStarProps } from '../FaveStar/types';
export declare const menuTriggerStyles: (theme: SupersetTheme) => import("@emotion/utils").SerializedStyles;
export type PageHeaderWithActionsProps = {
    editableTitleProps: DynamicEditableTitleProps;
    showTitlePanelItems: boolean;
    certificatiedBadgeProps?: CertifiedBadgeProps;
    showFaveStar: boolean;
    showMenuDropdown?: boolean;
    faveStarProps: FaveStarProps;
    titlePanelAdditionalItems: ReactNode;
    rightPanelAdditionalItems: ReactNode;
    additionalActionsMenu: ReactElement;
    menuDropdownProps: Omit<DropdownProps, 'overlay'>;
    tooltipProps?: {
        text?: string;
        placement?: TooltipPlacement;
    };
};
export declare const PageHeaderWithActions: ({ editableTitleProps, showTitlePanelItems, certificatiedBadgeProps, showFaveStar, faveStarProps, titlePanelAdditionalItems, rightPanelAdditionalItems, additionalActionsMenu, menuDropdownProps, showMenuDropdown, tooltipProps, }: PageHeaderWithActionsProps) => import("@emotion/react/jsx-runtime").JSX.Element;
//# sourceMappingURL=index.d.ts.map