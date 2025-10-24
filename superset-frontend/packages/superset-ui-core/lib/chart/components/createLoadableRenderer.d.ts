import Loadable from 'react-loadable';
import { ComponentClass } from 'react';
export type LoadableRendererProps = {
    onRenderFailure?: Function;
    onRenderSuccess?: Function;
};
export interface LoadableRenderer<Props> extends ComponentClass<Props & LoadableRendererProps>, Loadable.LoadableComponent {
}
export default function createLoadableRenderer<Props, Exports extends {
    [key: string]: any;
}>(options: Loadable.OptionsWithMap<Props, Exports>): LoadableRenderer<Props>;
//# sourceMappingURL=createLoadableRenderer.d.ts.map