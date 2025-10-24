/// <reference types="react" />
import { ContentType } from '.';
declare const config: (contentType: ContentType) => {
    icon: import("react").FC<import("@superset-ui/core/components/Icons").IconType>;
    title: string;
    tooltip: import("@emotion/react/jsx-runtime").JSX.Element | undefined;
} | {
    icon: import("react").FC<import("@superset-ui/core/components/Icons").IconType>;
    title: string;
    tooltip?: undefined;
} | {
    icon: import("react").FC<import("@superset-ui/core/components/Icons").IconType>;
    title: string;
    tooltip: string;
};
export { config };
//# sourceMappingURL=ContentConfig.d.ts.map