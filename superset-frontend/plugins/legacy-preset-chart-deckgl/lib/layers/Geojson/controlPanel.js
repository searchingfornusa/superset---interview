import { t, legacyValidateInteger } from '@superset-ui/core';
import { formatSelectOptions } from '../../utilities/utils';
import { filterNulls, jsColumns, jsDataMutator, jsTooltip, jsOnclickHref, fillColorPicker, strokeColorPicker, filled, stroked, extruded, viewport, mapboxStyle, autozoom, lineWidth, tooltipContents, tooltipTemplate, } from '../../utilities/Shared_DeckGL';
import { dndGeojsonColumn } from '../../utilities/sharedDndControls';
const config = {
    controlPanelSections: [
        {
            label: t('Query'),
            expanded: true,
            controlSetRows: [
                [dndGeojsonColumn],
                ['row_limit'],
                [filterNulls],
                ['adhoc_filters'],
                [tooltipContents],
                [tooltipTemplate],
            ],
        },
        {
            label: t('Map'),
            controlSetRows: [[mapboxStyle, viewport], [autozoom]],
        },
        {
            label: t('GeoJson Settings'),
            controlSetRows: [
                [fillColorPicker, strokeColorPicker],
                [filled, stroked],
                [extruded],
                [lineWidth],
                [
                    {
                        name: 'line_width_unit',
                        config: {
                            type: 'SelectControl',
                            label: t('Line width unit'),
                            default: 'pixels',
                            choices: [
                                ['meters', t('meters')],
                                ['pixels', t('pixels')],
                            ],
                            renderTrigger: true,
                        },
                    },
                ],
                [
                    {
                        name: 'point_radius_scale',
                        config: {
                            type: 'SelectControl',
                            freeForm: true,
                            label: t('Point Radius Scale'),
                            validators: [legacyValidateInteger],
                            default: null,
                            choices: formatSelectOptions([0, 100, 200, 300, 500]),
                        },
                    },
                ],
            ],
        },
        {
            label: t('Advanced'),
            controlSetRows: [
                [jsColumns],
                [jsDataMutator],
                [jsTooltip],
                [jsOnclickHref],
            ],
        },
    ],
};
export default config;
//# sourceMappingURL=controlPanel.js.map