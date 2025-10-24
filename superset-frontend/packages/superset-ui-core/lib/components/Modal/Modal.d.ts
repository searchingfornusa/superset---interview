import { ModalProps as AntdModalProps } from 'antd';
import type { ModalProps, StyledModalProps } from './types';
export declare const BaseModal: (props: AntdModalProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export declare const StyledModal: import("@emotion/styled").StyledComponent<AntdModalProps & {
    theme?: import("@emotion/react").Theme | undefined;
} & StyledModalProps, {}, {}>;
export declare const Modal: {
    ({ children, disablePrimaryButton, primaryTooltipMessage, primaryButtonLoading, onHide, onHandledPrimaryAction, primaryButtonName, primaryButtonStyle, show, name, title, width, maxWidth, responsive, centered, footer, hideFooter, wrapProps, draggable, resizable, resizableConfig, draggableConfig, destroyOnHidden, openerRef, ...rest }: ModalProps): import("@emotion/react/jsx-runtime").JSX.Element;
    displayName: string;
} & {
    error: import("antd/es/modal/confirm").ModalFunc;
    warning: import("antd/es/modal/confirm").ModalFunc;
    confirm: import("antd/es/modal/confirm").ModalFunc;
    useModal: typeof import("antd/es/modal/useModal").default;
};
//# sourceMappingURL=Modal.d.ts.map