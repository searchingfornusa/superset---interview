/// <reference types="react" />
import type { ListProps, ListItemProps, ListItemMetaProps } from './types';
export interface CompactListItemProps extends ListItemProps {
    compact?: boolean;
}
export declare const List: (<T>(props: ListProps<T> & {
    ref?: import("react").ForwardedRef<HTMLDivElement> | undefined;
}) => import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>>) & Pick<import("react").FC<{}>, "displayName"> & {
    Item: import("antd/es/list/Item").ListItemTypeProps;
} & {
    Item: import("@emotion/styled").StyledComponent<ListItemProps & import("react").RefAttributes<HTMLDivElement> & {
        theme?: import("@emotion/react").Theme | undefined;
    } & CompactListItemProps, {}, {}>;
};
export type { ListProps, ListItemProps, ListItemMetaProps };
//# sourceMappingURL=index.d.ts.map