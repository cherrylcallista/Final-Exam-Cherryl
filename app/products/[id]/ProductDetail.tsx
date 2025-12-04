"use client";
import { useEffect, useState } from "react";
import {
  Button, Card, Modal, Typography, Divider, Space,
  Row, Col, Image, Tag, Descriptions, Form, Input, InputNumber, Skeleton,
  App
} from "antd";
import { clientFetchProductById, clientUpdateProduct } from "@/utils/services";
import { ProductType } from "@/utils/types";
import { useRouter } from "next/navigation";
import Head from "next/head";
import { capitalize, formatCurrecy, IMAGE_FALLBACK } from "@/utils/function";
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons"

const { Title, Text } = Typography;

function ProductDetail({ id }: { id: number }) {
  const router = useRouter()
  const { message } = App.useApp();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (!id) return;

    async function load() {
      setLoading(true);
      const fetched = await clientFetchProductById(Number(id));
      console.log("Fetch", fetched);
      setProduct(fetched);
      setLoading(false);
    }

    load();
  }, [id]);

  // LOADING SKELETON
  if (loading || !product) {
    return (
      <Card>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={8}>
            <Skeleton.Image style={{ width: "100%", height: 300 }} active />
          </Col>
          <Col xs={24} md={16}>
            <Skeleton active paragraph={{ rows: 8 }} />
          </Col>
        </Row>
      </Card>
    );
  }

  // Check if the product is soft deleted
  if (product.is_deleted) {
    return (
      <Card>
        <Title level={2}>Product has been deleted</Title>
        <Button onClick={handleBack}>Back to Products</Button>
      </Card>
    );
  }

  function handleBack() {
    router.back();
  }

  async function handleModalSubmit(values: any) {
    if (!product) return;
    
    setEditLoading(true);
    try {
      console.log("[handleModalSubmit] Updating product", values);
      await clientUpdateProduct(product.id, values);
      message.success("Product updated successfully");
      setProduct({ ...product, ...values });
      setIsModalVisible(false);
      form.resetFields();
    } catch (error: any) {
      console.error("[handleModalSubmit] Error:", error);
      message.error(error.message || "Failed to update product");
    } finally {
      setEditLoading(false);
    }
  }

  return (
    <div>
      <Head>
        <title>{product?.name} | Product Details</title>
      </Head>

      <Space style={{ marginBottom: 16 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>Back</Button>
      </Space>

      <Card>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={8} style={{ textAlign: 'center' }}>
            <Image
              src={product.image || IMAGE_FALLBACK}
              alt={product.name}
              width="100%"
              style={{ maxHeight: 400, objectFit: 'contain' }}
            />
          </Col>

          <Col xs={24} md={16}>
            <Title level={2}>{product.name}</Title>

            <Tag color="blue" style={{ marginBottom: 8 }}>
              {product.category ? capitalize(product.category) : "N/A"}
            </Tag>

            <Divider />

            <Descriptions bordered column={1} size="small">
              <Descriptions.Item label="Price">
                <Text>{ product.price ? `Rp. ${formatCurrecy(product.price)}` : "N/A"}</Text>
              </Descriptions.Item>

              <Descriptions.Item label="Description">
                <Text strong>{product.description}</Text>
              </Descriptions.Item>

              <Descriptions.Item label="Stock">
                <Tag color={product.stock > 0 ? "blue" : "red"}>
                { product.stock > 0 ? `${product.stock} in stock` : "Out of Stock" }
                </Tag>
              </Descriptions.Item>
            </Descriptions>

            <Space style={{ marginTop: 16 }}>
              <Button 
                type="primary" 
                icon={<EditOutlined />}
                onClick={() => {
                  form.setFieldsValue(product);
                  setIsModalVisible(true);
                }}
              >
                Edit
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* EDIT MODAL */}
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
    </div>
  );
}

export default ProductDetail;
