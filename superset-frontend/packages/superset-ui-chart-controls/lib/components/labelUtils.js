import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "@emotion/react/jsx-runtime";
import { css, styled, t } from '@superset-ui/core';
const TooltipSectionWrapper = styled.div `
  ${({ theme }) => css `
    display: -webkit-box;
    -webkit-line-clamp: 40;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;

    font-size: ${theme.fontSizeSM}px;
    line-height: 1.2;

    &:not(:last-of-type) {
      margin-bottom: ${theme.sizeUnit * 2}px;
    }
  `}
`;
const TooltipSectionLabel = styled.span `
  ${({ theme }) => css `
    font-weight: ${theme.fontWeightStrong};
  `}
`;
const TooltipSection = ({ label, text, }) => (_jsxs(TooltipSectionWrapper, { children: [_jsx(TooltipSectionLabel, { children: label }), ": ", _jsx("span", { children: text })] }));
export const isLabelTruncated = (labelRef) => !!(labelRef?.current?.scrollWidth > labelRef?.current?.clientWidth);
export const getColumnLabelText = (column) => column.verbose_name || column.column_name;
export const getColumnTypeTooltipNode = (column) => {
    if (!column.type) {
        return null;
    }
    return _jsx(TooltipSection, { label: t('Column type'), text: column.type });
};
export const getColumnTooltipNode = (column, labelRef) => {
    if ((!column.column_name || !column.verbose_name) &&
        !column.description &&
        !isLabelTruncated(labelRef)) {
        return null;
    }
    return (_jsxs(_Fragment, { children: [column.column_name && (_jsx(TooltipSection, { label: t('Column name'), text: column.column_name })), column.verbose_name && (_jsx(TooltipSection, { label: t('Label'), text: column.verbose_name })), column.description && (_jsx(TooltipSection, { label: t('Description'), text: column.description }))] }));
};
export const getMetricTooltipNode = (metric, labelRef) => {
    if (!metric.verbose_name &&
        !metric.description &&
        !metric.label &&
        !isLabelTruncated(labelRef)) {
        return null;
    }
    return (_jsxs(_Fragment, { children: [_jsx(TooltipSection, { label: t('Metric name'), text: metric.metric_name }), (metric.label || metric.verbose_name) && (_jsx(TooltipSection, { label: t('Label'), text: metric.label || metric.verbose_name })), metric.description && (_jsx(TooltipSection, { label: t('Description'), text: metric.description }))] }));
};
//# sourceMappingURL=labelUtils.js.map