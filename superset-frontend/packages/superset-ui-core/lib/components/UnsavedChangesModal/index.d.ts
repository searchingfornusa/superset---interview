import type { FC } from 'react';
export type UnsavedChangesModalProps = {
    showModal: boolean;
    onHide: () => void;
    handleSave: () => void;
    onConfirmNavigation: () => void;
    title?: string;
    body?: string;
};
export declare const UnsavedChangesModal: FC<UnsavedChangesModalProps>;
//# sourceMappingURL=index.d.ts.map