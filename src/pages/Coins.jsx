import { Typography } from "antd";
import CoinsTable from "../components/CoinsTable.jsx";
import { useCoins } from "../hooks/useCoins.js";

const { Title } = Typography;

function Coins() {
    const { data, isLoading } = useCoins(1, 50);

    return (
        <div>
            <Title level={2}>Криптовалюти (Топ-50)</Title>
            <CoinsTable data={data} isLoading={isLoading} />
        </div>
    );
}

export default Coins;
