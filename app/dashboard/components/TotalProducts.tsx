import { Card, Spin, Typography } from 'antd'

function TotalProducts({ totalProducts }: { totalProducts: number }) {
    return (
        <>
            <Card title="Total Products" variant='outlined'>
                {totalProducts ? (
                    <div>
                        <Typography.Text><span className="font-bold text-blue-600 text-2xl">{ totalProducts }</span></Typography.Text>
                    </div>
                ) : (
                    <Spin />
                )}
            </Card>
        </>
    )
}

export default TotalProducts
