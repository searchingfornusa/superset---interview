import { Collapse as AntdCollapse } from 'antd';
import type { CollapseProps } from './types';
declare const StyledCollapse: import("@emotion/styled").StyledComponent<CollapseProps & {
    theme?: import("@emotion/react").Theme | undefined;
}, {}, {}>;
type CollapseWithPanel = typeof StyledCollapse & {
    Panel: typeof AntdCollapse.Panel;
};
export declare const Collapse: CollapseWithPanel;
export type { CollapseProps };
//# sourceMappingURL=Collapse.d.ts.map