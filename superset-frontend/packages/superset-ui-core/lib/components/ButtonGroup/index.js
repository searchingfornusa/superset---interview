import { jsx as _jsx } from "@emotion/react/jsx-runtime";
export function ButtonGroup(props) {
    const { className, children } = props;
    return (_jsx("div", { role: "group", className: className, css: {
            display: 'flex',
            '& > :nth-of-type(1):not(:nth-last-of-type(1))': {
                borderTopRightRadius: 0,
                borderBottomRightRadius: 0,
                borderRight: 0,
                marginLeft: 0,
            },
            '& > :not(:nth-of-type(1)):not(:nth-last-of-type(1))': {
                borderRadius: 0,
                borderRight: 0,
                marginLeft: 0,
            },
            '& > :nth-last-of-type(1):not(:nth-of-type(1))': {
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                marginLeft: 0,
            },
            ...(props.expand && {
                '& .superset-button': {
                    flexGrow: 1,
                },
            }),
        }, children: children }));
}
//# sourceMappingURL=index.js.map