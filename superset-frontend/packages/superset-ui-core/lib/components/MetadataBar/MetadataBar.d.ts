import { TooltipPlacement } from '../Tooltip/types';
import { ContentType } from './ContentType';
export interface MetadataBarProps {
    /**
     * Array of content type configurations. To see the available properties
     * for each content type, check {@link ContentType}
     */
    items: ContentType[];
    /**
     * Antd tooltip placement. To see available values, check {@link TooltipPlacement}.
     * Defaults to "top".
     */
    tooltipPlacement?: TooltipPlacement;
}
/**
 * The metadata bar component is used to display additional information about an entity.
 * Content types are predefined and consistent across the whole app. This means that
 * they will be displayed and behave in a consistent manner, keeping the same ordering,
 * information formatting, and interactions.
 * To extend the list of content types, a developer needs to request the inclusion of the new type in the design system.
 * This process is important to make sure the new type is reviewed by the design team, improving Superset consistency.
 */
declare const MetadataBar: ({ items, tooltipPlacement }: MetadataBarProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export default MetadataBar;
//# sourceMappingURL=MetadataBar.d.ts.map