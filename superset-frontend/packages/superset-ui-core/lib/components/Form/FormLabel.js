import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { styled } from '@superset-ui/core';
const Label = styled.label `
  ${({ required, theme }) => required &&
    `
      &::after {
        display: inline-block;
        margin-left: ${theme.sizeUnit}px;
        color: ${theme.colorError};
        font-size: ${theme.fontSize}px;
        content: '*';
      }
    `}
`;
export function FormLabel({ children, htmlFor, required = false, className, }) {
    return (_jsx(Label, { htmlFor: htmlFor, className: className, required: required, children: children }));
}
//# sourceMappingURL=FormLabel.js.map