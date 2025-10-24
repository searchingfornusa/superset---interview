import { t } from '@superset-ui/core';
import { filterNulls, autozoom, jsColumns, jsDataMutator, jsTooltip, jsOnclickHref, viewport, lineWidth, lineType, reverseLongLat, mapboxStyle, tooltipContents, tooltipTemplate, } from '../../utilities/Shared_DeckGL';
import { dndLineColumn } from '../../utilities/sharedDndControls';
const config = {
    controlPanelSections: [
        {
            label: t('Query'),
            expanded: true,
            controlSetRows: [
                [dndLineColumn],
                [
                    {
                        ...lineType,
                        config: {
                            ...lineType.config,
                            choices: [
                                ['polyline', t('Polyline')],
                                ['json', t('JSON')],
                            ],
                        },
                    },
                ],
                ['row_limit'],
                [filterNulls],
                ['adhoc_filters'],
                [tooltipContents],
                [tooltipTemplate],
            ],
        },
        {
            label: t('Map'),
            expanded: true,
            controlSetRows: [
                [mapboxStyle],
                [viewport],
                ['color_picker'],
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
                [reverseLongLat],
                [autozoom],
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