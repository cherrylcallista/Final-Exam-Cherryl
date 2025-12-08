import { Card, Image, Spin, Tag, Typography } from 'antd';
const { Title, Text } = Typography;
import { ProductType } from '@/utils/types';
import { formatCurrecy, IMAGE_FALLBACK } from '@/utils/function';

function RandomProduct({ product }: { product: ProductType }) {
    return (
        <Card title={`Product of the Day - ID ${product.id}`} variant='outlined'>
            {product ? (
                <div style={{ textAlign: 'center' }}>
                    <Image 
                        width={128} 
                        height={128} 
                        src={product.image || IMAGE_FALLBACK} 
                        style={{ marginBottom: 16, backgroundColor: "white" }} 
                    />

                    <Title level={4}>{product.name || 'N/A'}</Title>

                    <Text type="secondary" style={{ fontSize: "1rem", fontWeight: "bold" }}>
                        { product.price ? `Rp. ${ formatCurrecy(product.price) }` : 0 }
                    </Text><br />

                    <Tag color="blue" style={{ marginTop: "1rem" }}>{ product.category || 'N/A' }</Tag>
                </div>
            ) : (
                <Spin />
            )}
        </Card>
    )
}

export default RandomProduct
