import { Button, Col, Form, FormInstance, Input, InputNumber, Modal, Row, Space } from 'antd'

type ProductAddModalType = {
    isAddModalOpen: boolean,
    closeAddModal: () => void,
    addForm: FormInstance
    handleAddSubmit: (values: any) => Promise<void>,
    addLoading: boolean
}

function AddProductModal({ isAddModalOpen, closeAddModal, addForm, handleAddSubmit, addLoading }: ProductAddModalType) {
    return (
        <Modal
            title="Add Product"
            open={isAddModalOpen}
            onCancel={closeAddModal}
            footer={null}
            width={600}
        >
            <Form
                form={addForm}
                layout="vertical"
                onFinish={handleAddSubmit}
                autoComplete="off"
            >
                <Form.Item 
                    name="name" 
                    label="Product Name" 
                    rules={[{ required: true, message: "Please enter product name" }]}
                >
                    <Input placeholder="Enter product name" />
                </Form.Item>

                <Form.Item 
                    name="description" 
                    label="Description" 
                    rules={[{ required: true, message: "Please enter description" }]}
                >
                    <Input.TextArea rows={4} placeholder="Enter product description" />
                </Form.Item>

                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item 
                            name="price" 
                            label="Price (Rp)" 
                            rules={[{ required: true, message: "Please enter price" }]}
                        >
                            <InputNumber 
                                min={0} 
                                style={{ width: "100%" }}
                                placeholder="0"
                            />
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="stock"
                            label="Stock"
                            rules={[{ required: true, message: "Please enter stock" }]}
                        >
                            <InputNumber 
                                min={0} 
                                precision={0}
                                style={{ width: "100%" }}
                                placeholder="0"
                            />
                        </Form.Item>
                    </Col>
                </Row>

                <Form.Item 
                    name="category" 
                    label="Category" 
                    rules={[{ required: true, message: "Please enter category" }]}
                >
                    <Input placeholder="e.g., Electronics, Fashion" />
                </Form.Item>

                <Form.Item 
                    name="image" 
                    label="Image URL"
                    rules={[{ type: "url", message: "Please enter a valid URL" }]}
                >
                    <Input placeholder="https://example.com/image.jpg" />
                </Form.Item>
                
                <Form.Item style={{ marginBottom: 0, textAlign: "right" }}>
                    <Space>
                        <Button onClick={closeAddModal}>
                            Cancel
                        </Button>
                        <Button 
                            type="primary" 
                            htmlType="submit" 
                            loading={addLoading}
                        >
                            Add Product
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </Modal>
    )
}

export default AddProductModal
