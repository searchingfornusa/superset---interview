import { SerializedStyles, CSSObject } from '@emotion/react';
import { TooltipProps, TooltipPlacement } from '../Tooltip';
export interface InfoTooltipProps {
    label?: string;
    tooltip?: TooltipProps['title'];
    onClick?: () => void;
    placement?: TooltipPlacement;
    className?: string;
    iconStyle?: CSSObject | SerializedStyles;
    type?: 'info' | 'warning' | 'notice' | 'error' | 'question';
    iconSize?: 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl';
}
export declare const InfoTooltip: ({ type, iconSize, label, tooltip, onClick, className, placement, iconStyle, }: InfoTooltipProps) => import("@emotion/react/jsx-runtime").JSX.Element;
//# sourceMappingURL=index.d.ts.map