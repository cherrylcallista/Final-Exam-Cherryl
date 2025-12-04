"use client"
import { Layout } from "antd"
import { usePathname } from "next/navigation"

function HeaderComponent() {
    const path = usePathname()
    
    function heading() {
        if ( path === "/dashboard" ) {
            return "Dashboard"
        } else if ( path.includes("products") ) {
            if ( path.split("/")[2] ) {
                return `Products Details - ID ${ path.split("/")[2] }`
            } else {
                return "Products"
            }
        }
    }

    return (
        <Layout.Header style={{ marginTop: "1rem" }}>
            <span className="font-bold text-2xl">{ heading() }</span>
        </Layout.Header>
    )
}

export default HeaderComponent
