/// <reference types="react" />
import { ImageLoader } from './ImageLoader';
import type { ListViewCardProps } from './types';
declare function ListViewCard({ title, subtitle, url, linkComponent, titleRight, imgURL, imgFallbackURL, description, coverLeft, coverRight, actions, avatar, loading, imgPosition, cover, certifiedBy, certificationDetails, }: ListViewCardProps): import("@emotion/react/jsx-runtime").JSX.Element;
declare namespace ListViewCard {
    var Actions: import("@emotion/styled").StyledComponent<{
        theme?: import("@emotion/react").Theme | undefined;
        as?: import("react").ElementType<any> | undefined;
    }, import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, {}>;
}
export { ListViewCard, ImageLoader };
export type { ListViewCardProps };
//# sourceMappingURL=index.d.ts.map