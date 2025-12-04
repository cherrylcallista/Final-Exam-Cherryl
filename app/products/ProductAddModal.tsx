// File: components/AddProductModal.tsx
"use client";
import React, { useState } from 'react';
import { Button, Modal, Form, Input, InputNumber, message, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { ProductType } from '@/utils/types';
import { formatCurrecy } from '@/utils/function';

// Define props to receive the function that refreshes the parent table
interface AddProductModalProps {
    onProductAdded: () => void; 
}

export function AddProductModal({ onProductAdded }: AddProductModalProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const showModal = () => setIsModalOpen(true);
    const handleCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
    };

    const handleOk = async (values: ProductType) => {
        setLoading(true);
        try {
            // 💡 POST Request to your Next.js API route
            const response = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to create product.');
            }

            // Success handling
            message.success(`Product "${values.name}" added successfully!`);
            handleCancel(); // Close modal and reset form
            onProductAdded(); // Refresh the table in the parent component

        } catch (error: any) {
            console.error("Submission error:", error);
            message.error(`Error: ${error.message || 'Could not add product.'}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Button type="primary" icon={<PlusOutlined />} onClick={showModal}>
                Add Product
            </Button>

            <Modal
                title="Create New Product"
                open={isModalOpen}
                onCancel={handleCancel}
                footer={[
                    <Button key="back" onClick={handleCancel}>
                        Cancel
                    </Button>,
                    <Button 
                        key="submit" 
                        type="primary" 
                        loading={loading} 
                        onClick={() => form.submit()} // Triggers form submission
                    >
                        Create
                    </Button>,
                ]}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleOk}
                    initialValues={{ price: 0, stock: 0 }}
                >
                    <Form.Item
                        name="name"
                        label="Name"
                        rules={[{ required: true, message: 'Please enter the product name!' }]}
                    >
                        <Input placeholder="Product Name" />
                    </Form.Item>

                    <Form.Item
                        name="description"
                        label="Description"
                    >
                        <Input.TextArea rows={3} placeholder="Detailed product description" />
                    </Form.Item>

                    <Space>
                        <Form.Item
                            name="price"
                            label="Price (Rp.)"
                            rules={[{ required: true, message: 'Required' }]}
                        >
                            <InputNumber min={0} style={{ width: 150 }} />
                        </Form.Item>

                        <Form.Item
                            name="stock"
                            label="Stock"
                            rules={[{ required: true, message: 'Required' }]}
                        >
                            <InputNumber min={0} precision={0} style={{ width: 150 }} />
                        </Form.Item>
                    </Space>
                    
                    <Form.Item
                        name="category"
                        label="Category"
                        rules={[{ required: true, message: 'Please specify a category!' }]}
                    >
                        <Input placeholder="e.g., Electronics, Fashion" />
                    </Form.Item>

                    <Form.Item
                        name="image"
                        label="Image URL"
                    >
                        <Input placeholder="https://example.com/image.jpg" />
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
}