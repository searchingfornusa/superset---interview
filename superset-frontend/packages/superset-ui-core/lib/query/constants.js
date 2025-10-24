export const DTTM_ALIAS = '__timestamp';
export const NO_TIME_RANGE = 'No filter';
export const EXTRA_FORM_DATA_OVERRIDE_EXTRA_KEYS = ['relative_start', 'relative_end', 'time_grain_sqla'];
export const EXTRA_FORM_DATA_APPEND_KEYS = [
    'adhoc_filters',
    'filters',
    'interactive_groupby',
    'interactive_highlight',
    'interactive_drilldown',
    'custom_form_data',
];
export const EXTRA_FORM_DATA_OVERRIDE_REGULAR_MAPPINGS = {
    granularity: 'granularity',
    granularity_sqla: 'granularity',
    time_column: 'time_column',
    time_grain: 'time_grain',
    time_range: 'time_range',
    time_compare: 'time_compare',
};
export const EXTRA_FORM_DATA_OVERRIDE_REGULAR_KEYS = Object.keys(EXTRA_FORM_DATA_OVERRIDE_REGULAR_MAPPINGS);
export const EXTRA_FORM_DATA_OVERRIDE_KEYS = [
    ...EXTRA_FORM_DATA_OVERRIDE_REGULAR_KEYS,
    ...EXTRA_FORM_DATA_OVERRIDE_EXTRA_KEYS,
];
//# sourceMappingURL=constants.js.map