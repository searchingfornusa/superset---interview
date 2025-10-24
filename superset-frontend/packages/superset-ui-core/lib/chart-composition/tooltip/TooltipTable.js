import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { Table } from 'antd';
const VALUE_CELL_STYLE = { paddingLeft: 8, textAlign: 'right' };
const TooltipTable = ({ className = '', data }) => {
    const columns = [
        {
            title: '',
            dataIndex: 'keyColumn',
            key: 'keyColumn',
            render: (text, record) => (_jsx("div", { style: record.keyStyle, children: record.keyColumn ?? record.key })),
        },
        {
            title: '',
            dataIndex: 'valueColumn',
            key: 'valueColumn',
            align: 'right',
            render: (text, record) => (_jsx("div", { style: record.valueStyle
                    ? { ...VALUE_CELL_STYLE, ...record.valueStyle }
                    : VALUE_CELL_STYLE, children: record.valueColumn })),
        },
    ];
    return (_jsx(Table, { className: className, columns: columns, dataSource: data, pagination: false, showHeader: false, bordered: false }));
};
export default TooltipTable;
//# sourceMappingURL=TooltipTable.js.map