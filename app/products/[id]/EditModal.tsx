import { ProductType } from '@/utils/types'
import { Modal, Form, Input, Row, Col, InputNumber, Space, Button, FormInstance } from 'antd'
import { Dispatch, SetStateAction } from 'react'

type EditModalType = {
    product: ProductType,
    isModalVisible: boolean,
    setIsModalVisible: Dispatch<SetStateAction<boolean>>
    form: FormInstance,
    handleModalSubmit: (values: any) => Promise<void>,
    editLoading: boolean
}

function EditModal({ product,isModalVisible, setIsModalVisible, form, handleModalSubmit, editLoading }: EditModalType) {
    return (
        <Modal
            title={`Edit: ${product.name}`}
            open={isModalVisible}
            onCancel={() => setIsModalVisible(false)}
            footer={null}
            afterClose={() => form.resetFields()}
        >
            <Form form={form} layout="vertical" onFinish={handleModalSubmit}>
                <Form.Item name="name" label="Title" rules={[{ required: true, message: "Please enter product name" }]}>
                    <Input />
                </Form.Item>

                <Form.Item name="description" label="Description" rules={[{ required: true, message: "Please enter description" }]}>
                    <Input.TextArea rows={4} />
                </Form.Item>

                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item name="price" label="Price" rules={[{ required: true, message: "Please enter price" }]}>
                            <InputNumber min={0.01} style={{ width: "100%" }} />
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="stock"
                            label="Stock"
                            rules={[{ required: true, message: "Please enter stock" }]}
                        >
                            <InputNumber min={0} style={{ width: "100%" }} />
                        </Form.Item>
                    </Col>
                </Row>

                <Form.Item name="category" label="Category" rules={[{ required: true, message: "Please enter category" }]}>
                    <Input />
                </Form.Item>

                <Form.Item name="image" label="Image URL">
                    <Input />
                </Form.Item>

                <Form.Item style={{ textAlign: "right", marginTop: 24 }}>
                    <Space>
                        <Button onClick={() => setIsModalVisible(false)}>Cancel</Button>
                        <Button type="primary" htmlType="submit" loading={editLoading}>Save Changes</Button>
                    </Space>
                </Form.Item>
            </Form>
        </Modal>
    )
}

export default EditModal
