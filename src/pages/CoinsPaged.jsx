import { useState } from "react";
import { Typography, Result, Button } from "antd";
import CoinsTable from "../components/CoinsTable.jsx";
import { useCoins } from "../hooks/useCoins.js";

const { Title } = Typography;

function CoinsPaged() {
    const [page, setPage] = useState(1);
    const perPage = 20;
    
    const { data, isLoading, isFetching, isError, refetch } = useCoins(page, perPage);

    if (isError) {
        return (
            <Result
                status="error"
                title="Помилка завантаження даних"
                subTitle="Можливо, перевищено ліміт запитів до CoinGecko API."
                extra={[
                    <Button type="primary" key="console" onClick={() => refetch()}>
                        Спробувати ще раз
                    </Button>
                ]}
            />
        );
    }

    return (
        <div>
            <Title level={2} style={{ marginTop: 0 }}>Криптовалюти (Пагінація)</Title>
            <CoinsTable 
                data={data} 
                isLoading={isLoading} 
                isFetching={isFetching}
                pagination={{
                    current: page,
                    pageSize: perPage,
                    total: 400,
                    onChange: (newPage) => setPage(newPage),
                    showSizeChanger: false,
                    placement: ["bottomCenter"]
                }}
            />
        </div>
    );
}

export default CoinsPaged;
