import { ReactElement } from 'react';
import { Menu as AntdMenu } from 'antd';
import { MenuProps as AntdMenuProps } from 'antd/es/menu';
export type MenuProps = AntdMenuProps;
export type { ItemType, MenuItemType } from 'antd/es/menu/interface';
export declare enum MenuItemKeyEnum {
    MenuItem = "menu-item",
    SubMenu = "submenu",
    SubMenuItem = "submenu-item"
}
export type AntdMenuTypeRef = {
    current: {
        props: {
            parentMenu: typeof AntdMenu;
        };
    };
};
export type AntdMenuItemType = ReactElement & {
    ref: AntdMenuTypeRef;
    type: {
        displayName: string;
        isSubMenu: number;
    };
};
export type MenuItemChildType = AntdMenuItemType;
export type MenuMode = AntdMenuProps['mode'];
export type MenuItem = Required<AntdMenuProps>['items'][number];
export declare const Menu: import("@emotion/styled").StyledComponent<Omit<AntdMenuProps & import("react").RefAttributes<import("antd").MenuRef>, "items"> & {
    items?: import("antd/es/menu/interface").ItemType<import("antd/es/menu/interface").MenuItemType>[] | undefined;
} & {
    theme?: import("@emotion/react").Theme | undefined;
}, {}, {}> & {
    Item: import("@emotion/styled").StyledComponent<import("antd").MenuItemProps & {
        theme?: import("@emotion/react").Theme | undefined;
    }, {}, {}>;
    SubMenu: import("@emotion/styled").StyledComponent<import("antd").SubMenuProps & {
        children?: import("react").ReactNode;
    } & {
        theme?: import("@emotion/react").Theme | undefined;
    }, {}, {}>;
    Divider: import("react").FC<import("antd/es/menu").MenuDividerProps>;
    ItemGroup: import("react").ForwardRefExoticComponent<Omit<import("rc-menu/lib/MenuItemGroup").MenuItemGroupProps, "ref"> & import("react").RefAttributes<HTMLLIElement>>;
};
export declare const MainNav: import("@emotion/styled").StyledComponent<Omit<AntdMenuProps & import("react").RefAttributes<import("antd").MenuRef>, "items"> & {
    items?: import("antd/es/menu/interface").ItemType<import("antd/es/menu/interface").MenuItemType>[] | undefined;
} & {
    theme?: import("@emotion/react").Theme | undefined;
}, {}, {}> & {
    Item: import("@emotion/styled").StyledComponent<import("antd").MenuItemProps & {
        theme?: import("@emotion/react").Theme | undefined;
    }, {}, {}>;
    SubMenu: import("@emotion/styled").StyledComponent<import("antd").SubMenuProps & {
        children?: import("react").ReactNode;
    } & {
        theme?: import("@emotion/react").Theme | undefined;
    }, {}, {}>;
    Divider: import("react").FC<import("antd/es/menu").MenuDividerProps>;
    ItemGroup: import("react").ForwardRefExoticComponent<Omit<import("rc-menu/lib/MenuItemGroup").MenuItemGroupProps, "ref"> & import("react").RefAttributes<HTMLLIElement>>;
};
//# sourceMappingURL=index.d.ts.map