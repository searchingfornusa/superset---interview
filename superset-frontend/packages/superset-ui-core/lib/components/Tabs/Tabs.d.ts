/// <reference types="react" />
import { TabsProps as AntdTabsProps } from 'antd';
export interface TabsProps extends AntdTabsProps {
    allowOverflow?: boolean;
}
declare const Tabs: (({ animated, allowOverflow, tabBarStyle, ...props }: TabsProps) => import("@emotion/react/jsx-runtime").JSX.Element) & {
    TabPane: import("@emotion/styled").StyledComponent<import("antd").TabPaneProps & {
        children?: import("react").ReactNode;
    } & {
        theme?: import("@emotion/react").Theme | undefined;
    }, {}, {}>;
};
export declare const EditableTabs: import("@emotion/styled").StyledComponent<TabsProps & {
    theme?: import("@emotion/react").Theme | undefined;
}, {}, {}> & {
    TabPane: import("@emotion/styled").StyledComponent<import("antd").TabPaneProps & {
        children?: import("react").ReactNode;
    } & {
        theme?: import("@emotion/react").Theme | undefined;
    }, {}, {}>;
};
export declare const StyledLineEditableTabs: import("@emotion/styled").StyledComponent<TabsProps & {
    theme?: import("@emotion/react").Theme | undefined;
} & {
    children?: import("react").ReactNode;
}, {}, {}>;
export declare const LineEditableTabs: import("@emotion/styled").StyledComponent<TabsProps & {
    theme?: import("@emotion/react").Theme | undefined;
} & {
    children?: import("react").ReactNode;
}, {}, {}> & {
    TabPane: import("@emotion/styled").StyledComponent<import("antd").TabPaneProps & {
        children?: import("react").ReactNode;
    } & {
        theme?: import("@emotion/react").Theme | undefined;
    }, {}, {}>;
};
export default Tabs;
//# sourceMappingURL=Tabs.d.ts.map