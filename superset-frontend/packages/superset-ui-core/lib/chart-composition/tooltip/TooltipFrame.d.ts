import { PureComponent, ReactNode } from 'react';
declare const defaultProps: {
    className: string;
};
type Props = {
    className?: string;
    children: ReactNode;
} & Readonly<typeof defaultProps>;
declare class TooltipFrame extends PureComponent<Props, {}> {
    static defaultProps: {
        className: string;
    };
    render(): import("@emotion/react/jsx-runtime").JSX.Element;
}
export default TooltipFrame;
//# sourceMappingURL=TooltipFrame.d.ts.map