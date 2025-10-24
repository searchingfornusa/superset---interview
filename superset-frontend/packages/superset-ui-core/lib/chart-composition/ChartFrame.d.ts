import { PureComponent, ReactNode } from 'react';
type Props = {
    contentWidth?: number;
    contentHeight?: number;
    height: number;
    renderContent: ({ height, width, }: {
        height: number;
        width: number;
    }) => ReactNode;
    width: number;
};
export default class ChartFrame extends PureComponent<Props, {}> {
    static defaultProps: {
        renderContent(): void;
    };
    render(): ReactNode;
}
export {};
//# sourceMappingURL=ChartFrame.d.ts.map