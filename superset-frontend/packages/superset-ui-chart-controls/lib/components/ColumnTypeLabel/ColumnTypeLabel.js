import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { css, styled, t } from '@superset-ui/core';
import { GenericDataType } from '@apache-superset/core/api/core';
import { ClockCircleOutlined, QuestionOutlined, FunctionOutlined, FieldBinaryOutlined, FieldStringOutlined, NumberOutlined, } from '@ant-design/icons';
const TypeIconWrapper = styled.div `
  ${({ theme }) => css `
    display: flex;
    justify-content: center;
    align-items: center;
    width: ${theme.sizeUnit * 6}px;
    height: ${theme.sizeUnit * 6}px;
    margin-right: ${theme.sizeUnit}px;

    && svg {
      margin-right: 0;
      margin-left: 0;
      width: 100%;
      height: 100%;
    }
  `};
`;
export function ColumnTypeLabel({ type }) {
    let typeIcon = (_jsx(QuestionOutlined, { "aria-label": t('unknown type icon') }));
    if (type === '' || type === 'expression') {
        typeIcon = _jsx(FunctionOutlined, { "aria-label": t('function type icon') });
    }
    else if (type === GenericDataType.String) {
        typeIcon = _jsx(FieldStringOutlined, { "aria-label": t('string type icon') });
    }
    else if (type === GenericDataType.Numeric) {
        typeIcon = _jsx(NumberOutlined, { "aria-label": t('numeric type icon') });
    }
    else if (type === GenericDataType.Boolean) {
        typeIcon = _jsx(FieldBinaryOutlined, { "aria-label": t('boolean type icon') });
    }
    else if (type === GenericDataType.Temporal) {
        typeIcon = _jsx(ClockCircleOutlined, { "aria-label": t('temporal type icon') });
    }
    return _jsx(TypeIconWrapper, { children: typeIcon });
}
export default ColumnTypeLabel;
//# sourceMappingURL=ColumnTypeLabel.js.map