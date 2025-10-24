/**
 * Props interface for Action Cell Renderer
 */
export interface ActionCellProps {
    /**
     * The Menu option presented to user when menu displays
     */
    menuOptions: ActionMenuItem[];
    /**
     * Object representing the data rendering the Table row with attribute for each column
     */
    row: object;
}
export interface ActionMenuItem {
    /**
     * Click handler specific to the menu item
     * @param menuItem The definition of the menu item that was clicked
     * @returns ActionMenuItem
     */
    onClick: (menuItem: ActionMenuItem) => void;
    /**
     * Label user will see displayed in the list of menu options
     */
    label: string;
    /**
     * Optional tooltip user will see if they hover over the menu option to get more context
     */
    tooltip?: string;
    /**
     * Optional variable that can contain data relevant to the menu item that you
     * want easy access to in the callback function for the menu
     */
    payload?: any;
    /**
     * Object representing the data rendering the Table row with attribute for each column
     */
    row?: object;
}
/**
 * Props interface for ActionMenu
 */
export interface ActionMenuProps {
    menuOptions: ActionMenuItem[];
    setVisible: (visible: boolean) => void;
}
export declare const appendDataToMenu: (options: ActionMenuItem[], row: object) => ActionMenuItem[];
export declare function ActionCell(props: ActionCellProps): import("@emotion/react/jsx-runtime").JSX.Element;
export default ActionCell;
//# sourceMappingURL=index.d.ts.map