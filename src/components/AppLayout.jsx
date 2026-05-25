import { Layout, Menu, theme, Grid, Button, Drawer } from "antd";
import { Link, Outlet, useLocation } from "react-router-dom";
import { MenuOutlined } from "@ant-design/icons";
import { useState } from "react";
import { routes } from "../routes.jsx";

const { Header, Sider, Content, Footer } = Layout;
const { useBreakpoint } = Grid;

const menuItems = routes.map((r) => ({
    key: r.path,
    icon: r.icon,
    label: <Link to={r.path}>{r.label}</Link>,
}));

function AppLayout() {
    const { pathname } = useLocation();
    const screens = useBreakpoint();
    const [drawerVisible, setDrawerVisible] = useState(false);
    const isMobile = screens.lg === false;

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
                width: "100%",
                padding: isMobile ? "0 16px" : "0 50px",
                background: "#ffffff"
            }}>
                {isMobile && (
                    <Button 
                        type="text" 
                        icon={<MenuOutlined />} 
                        onClick={() => setDrawerVisible(true)}
                        style={{ fontSize: 18, marginRight: 16 }}
                    />
                )}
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
                {!isMobile && (
                    <Sider 
                        width={240} 
                        style={{ borderRight: "1px solid #f0f0f0", background: "#ffffff" }}
                    >
                        <Menu
                            mode="inline"
                            selectedKeys={[pathname]}
                            items={menuItems}
                            style={{ height: "100%", borderRight: 0, padding: "16px 8px" }}
                        />
                    </Sider>
                )}
                <Drawer
                    title="Меню"
                    placement="left"
                    onClose={() => setDrawerVisible(false)}
                    open={drawerVisible && isMobile}
                    styles={{ body: { padding: 0 } }}
                >
                    <Menu
                        mode="inline"
                        selectedKeys={[pathname]}
                        items={menuItems}
                        style={{ borderRight: 0, padding: "16px 8px" }}
                        onClick={() => setDrawerVisible(false)}
                    />
                </Drawer>
                <Layout style={{ padding: isMobile ? "16px" : "32px" }}>
                    <Content
                        style={{
                            margin: 0,
                            padding: isMobile ? 16 : 24,
                            minHeight: 280,
                            background: "#ffffff",
                            borderRadius: 12,
                            minWidth: 0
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
