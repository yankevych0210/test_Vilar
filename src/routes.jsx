import { HomeOutlined, DollarOutlined, TableOutlined, LineChartOutlined, FormOutlined } from "@ant-design/icons";
import Home from "./pages/Home.jsx";
import Coins from "./pages/Coins.jsx";
import CoinsPaged from "./pages/CoinsPaged.jsx";
import ChartPage from "./pages/ChartPage.jsx";
import Wizard from "./pages/Wizard.jsx";

export const routes = [
    { path: "/", label: "Home", icon: <HomeOutlined />, element: <Home /> },
    { path: "/coins", label: "Coins", icon: <DollarOutlined />, element: <Coins /> },
    { path: "/coins-paged", label: "Paged Coins", icon: <TableOutlined />, element: <CoinsPaged /> },
    { path: "/chart", label: "Chart", icon: <LineChartOutlined />, element: <ChartPage /> },
    { path: "/wizard", label: "Wizard Form", icon: <FormOutlined />, element: <Wizard /> },
];
