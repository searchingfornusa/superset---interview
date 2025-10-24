import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import { styled, css, t } from '@superset-ui/core';
// Importing svg images
import FilterResultsImage from './svgs/filter-results.svg';
import ChartImage from '../assets/svgs/chart.svg';
import FilterImage from './svgs/filter.svg';
import EmptyChartsImage from './svgs/empty-charts.svg';
import EmptyDashboardImage from './svgs/empty-dashboard.svg';
import UnionImage from './svgs/union.svg';
import StarCircleImage from './svgs/star-circle.svg';
import VectorImage from './svgs/vector.svg';
import DocumentImage from './svgs/document.svg';
import DatasetImage from './svgs/empty-dataset.svg';
import EmptySqlChartImage from './svgs/empty_sql_chart.svg';
import EmptyQueryImage from './svgs/empty-query.svg';
import EmptyTableImage from './svgs/empty-table.svg';
import EmptyImage from './svgs/empty.svg';
import { Button, Empty } from '..';
export const imageMap = {
    'chart.svg': _jsx(ChartImage, {}),
    'document.svg': _jsx(DocumentImage, {}),
    'empty-charts.svg': _jsx(EmptyChartsImage, {}),
    'empty-dashboard.svg': _jsx(EmptyDashboardImage, {}),
    'empty-dataset.svg': _jsx(DatasetImage, {}),
    'empty-query.svg': _jsx(EmptyQueryImage, {}),
    'empty-table.svg': _jsx(EmptyTableImage, {}),
    'empty.svg': _jsx(EmptyImage, {}),
    'empty_sql_chart.svg': _jsx(EmptySqlChartImage, {}),
    'filter-results.svg': _jsx(FilterResultsImage, {}),
    'filter.svg': _jsx(FilterImage, {}),
    'star-circle.svg': _jsx(StarCircleImage, {}),
    'union.svg': _jsx(UnionImage, {}),
    'vector.svg': _jsx(VectorImage, {}),
};
const EmptyStateContainer = styled.div `
  ${({ theme }) => css `
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    color: ${theme.colorTextTertiary};
    align-items: center;
    justify-content: center;
    padding: ${theme.sizeUnit * 4}px;
    text-align: center;

    & .ant-empty-image svg {
      width: auto;
    }

    & a,
    & span[role='button'] {
      color: inherit;
      text-decoration: underline;
      &:hover {
        color: ${theme.colorText};
      }
    }
  `}
`;
const Title = styled.p `
  ${({ theme, size }) => css `
    font-size: ${size === 'large' ? theme.fontSizeLG : theme.fontSize}px;
    color: ${theme.colorTextTertiary};
    margin-top: ${size === 'large' ? theme.sizeUnit * 4 : theme.sizeUnit * 2}px;
    font-weight: ${theme.fontWeightStrong};
  `}
`;
const Description = styled.p `
  ${({ theme, size }) => css `
    font-size: ${size === 'large' ? theme.fontSize : theme.fontSizeSM}px;
    color: ${theme.colorTextTertiary};
    margin-top: ${theme.sizeUnit * 2}px;
  `}
`;
const getImageHeight = (size) => {
    switch (size) {
        case 'small':
            return { height: '50px' };
        case 'medium':
            return { height: '80px' };
        case 'large':
            return { height: '150px' };
        default:
            return { height: '80px' };
    }
};
const ImageContainer = ({ image, size, }) => {
    if (!image)
        return null;
    const mappedImage = typeof image === 'string'
        ? imageMap[image]
        : image;
    return (_jsx("div", { role: "img", "aria-label": "empty", children: _jsx(Empty, { description: false, image: mappedImage, styles: { image: getImageHeight(size) } }) }));
};
const handleMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
};
export const EmptyState = ({ title = t('No results'), description = t('There is currently no information to display.'), image = 'empty.svg', buttonText, buttonIcon, buttonAction, size = 'medium', children, }) => (_jsxs(EmptyStateContainer, { children: [image && _jsx(ImageContainer, { image: image, size: size }), _jsxs("div", { css: (theme) => css `
        max-width: ${size === 'large'
                ? theme.sizeUnit * 150
                : theme.sizeUnit * 100}px;
      `, children: [title && _jsx(Title, { size: size, children: title }), description && (_jsx(Description, { size: size, className: "ant-empty-description", children: description })), buttonText && buttonAction && (_jsx(Button, { icon: buttonIcon, buttonStyle: "primary", onClick: buttonAction, onMouseDown: handleMouseDown, css: (theme) => css `
            margin-top: ${theme.sizeUnit * 4}px;
            z-index: 1;
            box-shadow: none;
          `, children: buttonText })), children] })] }));
//# sourceMappingURL=index.js.map