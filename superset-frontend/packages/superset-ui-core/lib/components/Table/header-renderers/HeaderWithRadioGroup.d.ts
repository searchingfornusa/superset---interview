export interface HeaderWithRadioGroupProps {
    headerTitle: string;
    groupTitle: string;
    groupOptions: {
        label: string;
        value: string | number;
    }[];
    value?: string | number;
    onChange: (value: string) => void;
}
declare function HeaderWithRadioGroup(props: HeaderWithRadioGroupProps): import("@emotion/react/jsx-runtime").JSX.Element;
export default HeaderWithRadioGroup;
//# sourceMappingURL=HeaderWithRadioGroup.d.ts.map