import React from 'react'
import { Layout } from "antd"
import { HeaderComponent, SiderComponent } from './exportComponents'
import { Content } from 'antd/es/layout/layout'

function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <Layout style={{ minHeight: "100vh" }}>
            <SiderComponent />

            <Layout>
                <HeaderComponent />
                <Content style={{ padding: "2rem 3.25rem 0" }}>
                    { children }
                </Content>
            </Layout>
        </Layout>
    )
}

export default AppLayout
