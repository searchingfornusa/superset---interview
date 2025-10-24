import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { antdEnhancedIcons } from './AntdEnhanced';
import AsyncIcon from './AsyncIcon';
/**
 * Filename is going to be inferred from the icon name.
 * i.e. BigNumberChartTile => assets/images/icons/big_number_chart_tile
 */
const customIcons = [
    'Ballot',
    'BigNumberChartTile',
    'Binoculars',
    'Category',
    'Certified',
    'CheckboxHalf',
    'CheckboxOff',
    'CheckboxOn',
    'CircleSolid',
    'Drag',
    'ErrorSolidSmallRed',
    'Error',
    'Full',
    'Layers',
    'Queued',
    'Redo',
    'Running',
    'Slack',
    'Square',
    'SortAsc',
    'SortDesc',
    'Sort',
    'Transparent',
    'TriangleDown',
    'Undo',
];
const iconOverrides = {};
customIcons.forEach(customIcon => {
    const fileName = customIcon
        .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
        .toLowerCase();
    iconOverrides[customIcon] = (props) => (_jsx(AsyncIcon, { customIcons: true, fileName: fileName, ...props }));
});
export const Icons = {
    ...antdEnhancedIcons,
    ...iconOverrides,
};
//# sourceMappingURL=index.js.map