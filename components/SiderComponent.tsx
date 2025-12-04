"use client"
import { useApp } from "@/context/AppContext";
import { Avatar, Button, Divider, Layout, Menu, Typography } from "antd"
import { usePathname, useRouter } from "next/navigation";

function SiderComponent() {
    const router = useRouter()
    const pathname = usePathname()
    const { toggleTheme } = useApp()

    const items = [
        {
            key: '/products',
            label: 'Products',
        },
        {
            key: "/dashboard",
            label: "Dashboard"
        }
    ];

    return (
        <Layout.Sider>
            <div className="flex flex-col justify-between h-full p-4">
                <Menu
                    defaultSelectedKeys={[pathname]}
                    mode="inline"
                    items={items}
                    onClick={(e) => router.push(`${e.keyPath}`)}
                />

                <div className="flex flex-col gap-2">
                    <Button onClick={toggleTheme} type="default">Change theme</Button>
                </div>
            </div>
        </Layout.Sider>
    )
}

export default SiderComponent
