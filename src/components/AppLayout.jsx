import { Layout, Menu, theme } from "antd";
import { Link, Outlet, useLocation } from "react-router-dom";
import { routes } from "../routes.jsx";

const { Header, Sider, Content, Footer } = Layout;

const menuItems = routes.map((r) => ({
    key: r.path,
    icon: r.icon,
    label: <Link to={r.path}>{r.label}</Link>,
}));

function AppLayout() {
    const { pathname } = useLocation();
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Header style={{ 
                display: "flex", 
                alignItems: "center", 
                borderBottom: "1px solid #f0f0f0",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                position: "sticky",
                top: 0,
                zIndex: 10,
                width: "100%"
            }}>
                <div
                    style={{
                        background: "linear-gradient(90deg, #1677ff 0%, #aa3bff 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        fontSize: 22,
                        fontWeight: 700,
                        marginRight: 32,
                        letterSpacing: "-0.5px"
                    }}
                >
                    CryptoDash
                </div>
            </Header>
            <Layout>
                <Sider 
                    width={240} 
                    breakpoint="lg" 
                    collapsedWidth="0"
                    style={{ borderRight: "1px solid #f0f0f0" }}
                >
                    <Menu
                        mode="inline"
                        selectedKeys={[pathname]}
                        items={menuItems}
                        style={{ height: "100%", borderRight: 0, padding: "16px 8px" }}
                    />
                </Sider>
                <Layout style={{ padding: "32px" }}>
                    <Content
                        style={{
                            margin: 0,
                            minHeight: 280,
                        }}
                    >
                        <Outlet />
                    </Content>
                </Layout>
            </Layout>
            <Footer style={{ textAlign: "center", color: "#888" }}>
                CryptoDash ©{new Date().getFullYear()} Created with Ant Design
            </Footer>
        </Layout>
    );
}

export default AppLayout;
