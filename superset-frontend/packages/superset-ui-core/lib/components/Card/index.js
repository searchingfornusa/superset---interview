import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { Card as AntdCard } from 'antd';
const CustomCard = ({ padded, ...props }) => (_jsx(AntdCard, { ...props, css: (theme) => ({
        '.ant-card-body': {
            padding: padded ? theme.sizeUnit * 4 : theme.sizeUnit,
        },
    }) }));
export const Card = Object.assign(CustomCard, {
    Meta: AntdCard.Meta,
});
//# sourceMappingURL=index.js.map