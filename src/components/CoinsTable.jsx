import { Table, Typography } from "antd";

const { Text } = Typography;

const formatCurrency = (val) => {
    if (val === null || val === undefined) return "-";
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);
};

const formatShortCurrency = (val) => {
    if (val === null || val === undefined) return "-";
    if (val >= 1e12) return `$${(val / 1e12).toFixed(2)}T`;
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(2)}M`;
    return formatCurrency(val);
};

const formatPercentage = (val) => {
    if (val === null || val === undefined) return "-";
    const color = val > 0 ? '#52c41a' : (val < 0 ? '#ff4d4f' : 'inherit');
    return <Text style={{ color }}>{val > 0 ? '+' : ''}{val.toFixed(2)}%</Text>;
};

const columns = [
    {
        title: '#',
        dataIndex: 'market_cap_rank',
        key: 'rank',
        sorter: (a, b) => a.market_cap_rank - b.market_cap_rank,
        width: 70,
    },
    {
        title: 'Назва',
        key: 'name',
        render: (_, record) => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
                <img src={record.image} alt={record.name} width={24} height={24} />
                <Text strong>{record.name}</Text>
                <Text type="secondary" style={{ textTransform: 'uppercase' }}>{record.symbol}</Text>
            </div>
        ),
    },
    {
        title: 'Ціна',
        dataIndex: 'current_price',
        key: 'price',
        render: formatCurrency,
        sorter: (a, b) => a.current_price - b.current_price,
    },
    {
        title: '24h %',
        dataIndex: 'price_change_percentage_24h',
        key: 'change',
        render: formatPercentage,
        sorter: (a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h,
    },
    {
        title: 'Market Cap',
        dataIndex: 'market_cap',
        key: 'marketCap',
        render: formatShortCurrency,
        sorter: (a, b) => a.market_cap - b.market_cap,
    },
    {
        title: 'Обʼєм 24h',
        dataIndex: 'total_volume',
        key: 'volume',
        render: formatShortCurrency,
        sorter: (a, b) => a.total_volume - b.total_volume,
    },
];

const CoinsTable = ({ data, isLoading, isFetching, pagination }) => {
    return (
        <Table
            columns={columns}
            dataSource={data}
            rowKey="id"
            loading={isLoading || isFetching}
            pagination={pagination || false}
            scroll={{ x: 800, y: 500 }}
            sticky={{ offsetHeader: 64 }}
        />
    );
};

export default CoinsTable;
