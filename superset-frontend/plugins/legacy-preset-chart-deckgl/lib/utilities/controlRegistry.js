import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { TooltipTemplateControl } from './TooltipTemplateControl';
/**
 * Registry for custom control components used in DeckGL charts
 */
export const deckGLControlRegistry = {
    TooltipTemplateControl,
};
/**
 * Expand control type to include local DeckGL controls
 */
export function expandDeckGLControlType(controlType) {
    if (typeof controlType === 'string' && controlType in deckGLControlRegistry) {
        return deckGLControlRegistry[controlType];
    }
    return controlType;
}
/**
 * HOC to wrap control components with DeckGL-specific logic
 */
export function withDeckGLControls(Component) {
    return function DeckGLControlWrapper(props) {
        const { type, ...otherProps } = props;
        const ExpandedComponent = expandDeckGLControlType(type) || Component;
        if (typeof ExpandedComponent === 'string') {
            // If it's a string, it's a built-in control type, use the original Component
            return _jsx(Component, { ...otherProps });
        }
        return _jsx(ExpandedComponent, { ...otherProps });
    };
}
export default deckGLControlRegistry;
//# sourceMappingURL=controlRegistry.js.map