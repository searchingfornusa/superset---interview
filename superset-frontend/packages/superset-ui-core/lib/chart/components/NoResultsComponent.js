import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import { css, styled } from '../../theme';
import { t } from '../../translation';
const MESSAGE_STYLES = { maxWidth: 800 };
const MIN_WIDTH_FOR_BODY = 250;
const Container = styled.div `
  ${({ theme, width, height }) => css `
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: center;
    height: ${height}px;
    width: ${width}px;
    padding: ${theme.sizeUnit * 4}px;

    & .no-results-title {
      font-size: ${theme.fontSizeLG}px;
      font-weight: ${theme.fontWeightStrong};
      padding-bottom: ${theme.sizeUnit * 2};
    }

    & .no-results-body {
      font-size: ${theme.fontSize}px;
    }
  `}
`;
const NoResultsComponent = ({ className, height, id, width }) => {
    // render the body if the width is auto/100% or greater than 250 pixels
    const shouldRenderBody = typeof width === 'string' || width > MIN_WIDTH_FOR_BODY;
    const BODY_STRING = t('No results were returned for this query. If you expected results to be returned, ensure any filters are configured properly and the datasource contains data for the selected time range.');
    return (_jsx(Container, { height: height, width: width, className: className, id: id, title: shouldRenderBody ? undefined : BODY_STRING, children: _jsxs("div", { style: MESSAGE_STYLES, children: [_jsx("div", { className: "no-results-title", children: t('No Results') }), shouldRenderBody && (_jsx("div", { className: "no-results-body", children: BODY_STRING }))] }) }));
};
export default NoResultsComponent;
//# sourceMappingURL=NoResultsComponent.js.map