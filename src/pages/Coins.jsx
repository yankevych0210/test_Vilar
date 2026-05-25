import { Typography, Result, Button } from "antd";
import CoinsTable from "../components/CoinsTable.jsx";
import { useCoins } from "../hooks/useCoins.js";

const { Title } = Typography;

function Coins() {
    const { data, isLoading, isError, refetch } = useCoins(1, 50);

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
            <Title level={2} style={{ marginTop: 0 }}>Криптовалюти (Топ-50)</Title>
            <CoinsTable data={data} isLoading={isLoading} />
        </div>
    );
}

export default Coins;
