import { useState } from "react";
import { Typography, Segmented, Button, Spin, Space } from "antd";
import { SyncOutlined } from "@ant-design/icons";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useCoinChart } from "../hooks/useCoinChart.js";

const { Title } = Typography;

const coinOptions = [
    { label: 'Bitcoin', value: 'bitcoin' },
    { label: 'Ethereum', value: 'ethereum' },
    { label: 'Dogecoin', value: 'dogecoin' },
];

function ChartPage() {
    const [coin, setCoin] = useState('bitcoin');
    const { data, isLoading, refetch } = useCoinChart(coin);
    const [isManualRefetching, setIsManualRefetching] = useState(false);

    const handleRefetch = async () => {
        setIsManualRefetching(true);
        await refetch();
        setIsManualRefetching(false);
    };

    const showLoaderOnChart = isLoading || isManualRefetching;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={2} style={{ margin: 0 }}>Графік ціни (7 днів)</Title>
                <Space>
                    <Segmented 
                        options={coinOptions} 
                        value={coin} 
                        onChange={setCoin} 
                    />
                    <Button 
                        icon={<SyncOutlined spin={isManualRefetching} />} 
                        onClick={handleRefetch}
                        disabled={isLoading}
                    >
                        Оновити
                    </Button>
                </Space>
            </div>

            <div style={{ height: 400, position: 'relative' }}>
                {showLoaderOnChart && (
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(255,255,255,0.7)', zIndex: 10 }}>
                        <Spin size="large" />
                    </div>
                )}
                
                {data && (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                dataKey="date" 
                                tick={{ fontSize: 12 }} 
                                minTickGap={30} 
                            />
                            <YAxis 
                                domain={['auto', 'auto']} 
                                tickFormatter={(val) => `$${val.toLocaleString()}`}
                                tick={{ fontSize: 12 }}
                            />
                            <Tooltip 
                                formatter={(value) => [`$${value.toLocaleString()}`, 'Ціна']}
                            />
                            <Line type="monotone" dataKey="price" stroke="#1677ff" dot={false} strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
}

export default ChartPage;
