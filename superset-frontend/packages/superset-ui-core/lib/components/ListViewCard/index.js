import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "@emotion/react/jsx-runtime";
import { styled, useTheme, css } from '@superset-ui/core';
import { Skeleton } from '../Skeleton';
import { Card } from '../Card';
import { CertifiedBadge } from '../CertifiedBadge';
import { Tooltip } from '../Tooltip';
import { ImageLoader } from './ImageLoader';
const ActionsWrapper = styled.div `
  width: 64px;
  display: flex;
  justify-content: flex-end;
`;
// Styling part 2: Use CSS when necessary
const StyledCard = styled(Card) `
  ${({ theme }) => `
    overflow: hidden;

    .gradient-container {
      position: relative;
      height: 100%;
    }
    &:hover {
      box-shadow: ${theme.boxShadow};
      transition: box-shadow ${theme.motionDurationSlow} ease-in-out;

      .cover-footer {
        transform: translateY(0);
      }
    }
  `}
`;
const Cover = styled.div `
  height: 264px;
  border-bottom: 1px solid ${({ theme }) => theme.colorSplit};
  overflow: hidden;

  .cover-footer {
    transform: translateY(${({ theme }) => theme.sizeUnit * 9}px);
    transition: ${({ theme }) => theme.motionDurationMid} ease-out;
  }
`;
const TitleContainer = styled.div `
  display: flex;
  justify-content: flex-start;
  flex-direction: column;

  .card-actions {
    margin-left: auto;
    align-self: flex-end;
    padding-left: ${({ theme }) => theme.sizeUnit}px;
    span[role='img'] {
      display: flex;
      align-items: center;
    }
  }

  .titleRow {
    display: flex;
    justify-content: flex-start;
    flex-direction: row;
  }
`;
const TitleLink = styled.span `
  overflow: hidden;
  text-overflow: ellipsis;
  & a {
    color: ${({ theme }) => theme.colorText} !important;
  }
`;
const TitleRight = styled.span `
  ${({ theme }) => css `
    position: absolute;
    right: -1px;
    font-weight: 400;
    bottom: ${theme.sizeUnit * 3}px;
    right: ${theme.sizeUnit * 2}px;
  `}
`;
const CoverFooter = styled.div `
  display: flex;
  flex-wrap: nowrap;
  position: relative;
  top: -${({ theme }) => theme.sizeUnit * 9}px;
  padding: 0 8px;
`;
const CoverFooterLeft = styled.div `
  flex: 1;
  overflow: hidden;
`;
const CoverFooterRight = styled.div `
  align-self: flex-end;
  margin-left: auto;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
`;
const ThinSkeleton = styled(Skeleton) `
  h3 {
    margin: ${({ theme }) => theme.sizeUnit}px 0;
  }

  ul {
    margin-bottom: 0;
  }
`;
const paragraphConfig = { rows: 1, width: 150 };
const AnchorLink = ({ to, children }) => (_jsx("a", { href: to, children: children }));
function ListViewCard({ title, subtitle, url, linkComponent, titleRight, imgURL, imgFallbackURL, description, coverLeft, coverRight, actions, avatar, loading, imgPosition = 'top', cover, certifiedBy, certificationDetails, }) {
    const Link = url && linkComponent ? linkComponent : AnchorLink;
    const theme = useTheme();
    return (_jsxs(StyledCard, { "data-test": "styled-card", padded: true, cover: cover || (_jsxs(Cover, { children: [_jsx(Link, { to: url, children: _jsx("div", { className: "gradient-container", children: _jsx(ImageLoader, { src: imgURL || '', fallback: imgFallbackURL || '', isLoading: loading, position: imgPosition }) }) }), _jsxs(CoverFooter, { className: "cover-footer", children: [!loading && coverLeft && (_jsx(CoverFooterLeft, { children: coverLeft })), !loading && coverRight && (_jsx(CoverFooterRight, { children: coverRight }))] })] })), children: [loading && (_jsx(Card.Meta, { "data-test": "skeleton-card", title: _jsx(_Fragment, { children: _jsxs(TitleContainer, { children: [_jsx(Skeleton.Input, { active: true, size: "small", css: {
                                    width: Math.trunc(theme.sizeUnit * 62.5),
                                } }), _jsxs("div", { className: "card-actions", children: [_jsx(Skeleton.Button, { active: true, shape: "circle" }), ' ', _jsx(Skeleton.Button, { active: true, css: {
                                            width: theme.sizeUnit * 10,
                                        } })] })] }) }), description: _jsx(ThinSkeleton, { round: true, active: true, title: false, paragraph: paragraphConfig }) })), !loading && (_jsx(Card.Meta, { title: _jsxs(TitleContainer, { children: [subtitle || null, _jsxs("div", { className: "titleRow", children: [_jsx(Tooltip, { title: title, children: _jsxs(TitleLink, { children: [certifiedBy && (_jsxs(_Fragment, { children: [_jsx(CertifiedBadge, { certifiedBy: certifiedBy, details: certificationDetails }), ' '] })), title] }) }), titleRight && _jsx(TitleRight, { children: titleRight }), _jsx("div", { className: "card-actions", "data-test": "card-actions", children: actions })] })] }), description: description, avatar: avatar || null }))] }));
}
ListViewCard.Actions = ActionsWrapper;
export { ListViewCard, ImageLoader };
//# sourceMappingURL=index.js.map