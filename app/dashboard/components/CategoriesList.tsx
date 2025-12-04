import { Card, List,Typography } from "antd";
import { BulbOutlined } from "@ant-design/icons";
import { CategoryType } from "@/utils/types";

function CategoriesList({ categories }: { categories: CategoryType[] }) {
    return (
        <Card
            title={"List of Categories"}
        >
            <List
                dataSource={categories}            
                pagination={{ 
                    pageSize: 5, 
                    align: "start"
                }}
                renderItem={(item) => (
                    <List.Item key={item.name}>
                        <Typography.Text strong><BulbOutlined /> { item.name }</Typography.Text>
                    </List.Item>
                )}
            />
        </Card>
    )
}

export default CategoriesList
