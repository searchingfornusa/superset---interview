import { ButtonStyle, ButtonSize } from '../../../Button/types';
type onClickFunction = (row: object, index: number) => void;
export interface ButtonCellProps {
    label: string;
    onClick: onClickFunction;
    row: object;
    index: number;
    tooltip?: string;
    buttonStyle?: ButtonStyle;
    buttonSize?: ButtonSize;
}
export declare function ButtonCell(props: ButtonCellProps): import("@emotion/react/jsx-runtime").JSX.Element;
export default ButtonCell;
//# sourceMappingURL=index.d.ts.map