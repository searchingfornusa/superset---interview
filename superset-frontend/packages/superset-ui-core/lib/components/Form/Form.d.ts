/// <reference types="react" />
import { FormProps } from './types';
declare function CustomForm(props: FormProps): import("@emotion/react/jsx-runtime").JSX.Element;
export declare const Form: typeof CustomForm & {
    useForm: typeof import("antd/es/form/Form").useForm;
    Item: (<Values = any>(props: import("antd").FormItemProps<Values>) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>) & {
        useStatus: () => {
            status?: "" | "error" | "warning" | "success" | "validating" | undefined;
            errors: import("react").ReactNode[];
            warnings: import("react").ReactNode[];
        };
    };
    List: import("react").FC<import("antd/es/form").FormListProps>;
    ErrorList: import("react").FC<import("antd/es/form").ErrorListProps>;
    Provider: import("react").FC<import("antd/es/form/context").FormProviderProps>;
};
export {};
//# sourceMappingURL=Form.d.ts.map