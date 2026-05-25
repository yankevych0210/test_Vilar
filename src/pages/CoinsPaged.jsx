import { useState } from "react";
import { Typography } from "antd";
import CoinsTable from "../components/CoinsTable.jsx";
import { useCoins } from "../hooks/useCoins.js";

const { Title } = Typography;

function CoinsPaged() {
    const [page, setPage] = useState(1);
    const perPage = 20;
    
    const { data, isLoading, isFetching } = useCoins(page, perPage);

    return (
        <div>
            <Title level={2}>Криптовалюти (Пагінація)</Title>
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
                    position: ["bottomCenter"]
                }}
            />
        </div>
    );
}

export default CoinsPaged;
