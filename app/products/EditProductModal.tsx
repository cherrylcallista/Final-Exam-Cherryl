import { ProductType } from "@/utils/types"
import { Modal, Form, Input, Row, Col, InputNumber, Space, Button, FormInstance } from "antd"

type EditProductModalType = {
    selectedProduct: ProductType | null,
    isEditModalOpen: boolean,
    closeEditModal: () => void,
    editForm: FormInstance,
    handleEditSubmit: (values: any) => void,
    editLoading: boolean
}

function EditProductModal({ selectedProduct, isEditModalOpen, closeEditModal, editForm, handleEditSubmit, editLoading }: EditProductModalType) {
    return (
        <Modal
            title={`Edit Product: ${selectedProduct?.name}`}
            open={isEditModalOpen}
            onCancel={closeEditModal}
            footer={null}
            width={600}
        >
            <Form
                form={editForm}
                layout="vertical"
                onFinish={handleEditSubmit}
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
                        <Button onClick={closeEditModal}>
                            Cancel
                        </Button>
                        <Button 
                            type="primary" 
                            htmlType="submit" 
                            loading={editLoading}
                        >
                            Save Changes
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </Modal>
    )
}

export default EditProductModal
