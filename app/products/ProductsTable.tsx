"use client"
import { useApp as useAppContext } from '@/context/AppContext';
import { formatCurrecy, IMAGE_FALLBACK } from '@/utils/function';
import { CategoryType, ProductType } from '@/utils/types'
import { Button, Input, InputRef, Space, Table, Tag, Typography, Image, Skeleton, Form, App, Modal, Row, Col, InputNumber } from 'antd'
import { ColumnFilterItem, FilterConfirmProps, ColumnType , Key } from 'antd/es/table/interface';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SearchOutlined, DeleteFilled, EditFilled, EyeFilled } from '@ant-design/icons';
import Highlighter from 'react-highlight-words'; 
import { clientFetchCategories, clientFetchProducts, clientUpdateProduct, clientAddProduct, clientSoftDeleteProduct } from '@/utils/services';

type DataIndex = keyof ProductType;

function ProductsTable() {
    const { selectedCategory, setSelectedCategory } = useAppContext()
    const { modal, message } = App.useApp();
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const [avaiableCategories, setAvaiableCategories] = useState<ColumnFilterItem[]>([]); 
    const [productData, setProductData] = useState<ProductType[]>([]); 
    const [loading, setLoading] = useState<boolean>(false); 
    const searchInput = useRef<InputRef>(null);

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
    const [editLoading, setEditLoading] = useState(false);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [addLoading, setAddLoading] = useState(false);

    const [editForm] = Form.useForm();
    const [addForm] = Form.useForm();


    const handleSearch = (
        selectedKeys: string[],
        confirm: (param?: FilterConfirmProps) => void,
        dataIndex: DataIndex,
    ) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex as string);
    };

    const handleReset = (clearFilters: () => void) => {
        clearFilters();
        setSearchText('');
    };

    const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<ProductType> => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`Search Name`} 
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
                    style={{ marginBottom: 8, display: 'block' }}
                />
                <Space>
                    <Button type="primary" onClick={() => handleSearch(selectedKeys as string[], confirm, dataIndex)} icon={<SearchOutlined />} size="small" style={{ width: 90 }}>Search</Button>
                    <Button onClick={() => clearFilters && handleReset(clearFilters)} size="small" style={{ width: 90 }}>Reset</Button>
                    <Button type="link" size="small" onClick={() => { close(); }}>Close</Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => (
            <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
        ),
        onFilter: (value, record) => {
            if (dataIndex === 'name') { 
                const name = `${record.name}`.toLowerCase();
                return name.includes((value as string).toLowerCase());
            }

            return String(record[dataIndex]).toLowerCase().includes((value as string).toLowerCase());
        },
        filterDropdownProps: {
            onOpenChange(open) {
                if (open) {
                    setTimeout(() => searchInput.current?.focus(), 100);
                }
            },
        },
        render: (_, record) => {
            const text = `${record.name}`;
            return (
                searchedColumn === 'name' ? (
                    <Highlighter highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }} searchWords={[searchText]} autoEscape textToHighlight={text} />
                ) : (
                    <Typography.Text>{text}</Typography.Text>
                )
            );
        },
    });

    const loadProducts = useCallback(async () => {
        setLoading(true);
        try {
            const products: ProductType[] = await clientFetchProducts(); 
            setProductData(products);
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    const handleTableChange = (
        pagination: any,
        filters: Record<string, (Key | boolean)[] | null>,
        sorter: any
    ) => {
        const categoryFilters = filters.category as string[] | null;
        setSelectedCategory(categoryFilters);
    };

    async function handleDelete(id: number) {
        modal.confirm({
            title: "Delete Product?",
            content: "This will permanently delete the product.",
            okType: "danger",
            onOk: async () => {
                try {
                    await clientSoftDeleteProduct(id); // Ensure this calls the soft delete endpoint
                    message.success("Product soft deleted successfully");
                    loadProducts(); // Reload products after deletion
                } catch (error: any) {
                    message.error(error.message || "Failed to delete product");
                }
            }
        });
    }

    async function handleEditSubmit(values: any) {
        if (!selectedProduct) return;
        
        setEditLoading(true);
        try {
            console.log(`[handleEditSubmit] Updating product ${selectedProduct.id}`, values);
            await clientUpdateProduct(selectedProduct.id, values);
            message.success("Product updated successfully");
            setIsEditModalOpen(false);
            editForm.resetFields();
            loadProducts();
        } catch (error: any) {
            console.error(`[handleEditSubmit] Error:`, error);
            message.error(error.message || "Failed to update product");
        } finally {
            setEditLoading(false);
        }
    }

    async function handleAddSubmit(values: any) {
        setAddLoading(true);
        try {
            await clientAddProduct(values);
            message.success("Product added successfully");
            setIsAddModalOpen(false);
            addForm.resetFields();
            loadProducts();
        } catch (error: any) {
            message.error(error.message || "Failed to add product");
        } finally {
            setAddLoading(false);
        }
    }

    function openEditModal(product: ProductType) {
        setSelectedProduct(product);
        editForm.setFieldsValue(product);
        setIsEditModalOpen(true);
    }

    function closeEditModal() {
        setIsEditModalOpen(false);
        editForm.resetFields();
        setSelectedProduct(null);
    }

    function openAddModal() {
        setIsAddModalOpen(true);
        addForm.resetFields();
    }

    function closeAddModal() {
        setIsAddModalOpen(false);
        addForm.resetFields();
    }

    useEffect(() => {
        loadProducts()
    }, []);

    useEffect(() => {
        const getCategories = async () => {
            try {
                const categories: CategoryType[] = await clientFetchCategories(); 
                const filterOptions: ColumnFilterItem[] = categories.map(cat => ({
                    text: cat.name, 
                    value: cat.name, 
                }));

                setAvaiableCategories(filterOptions);
            } catch (error) {
                console.error("Failed to fetch majors data:", error);
            }
        };

        getCategories();
    }, []); 

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
        },
        {
            title: 'Image',
            dataIndex: 'image',
            width: "15%",
            render: (href: string) => (
                <>
                    <Image 
                        width={100}
                        height={100}
                        src={href || "/"}
                        fallback={IMAGE_FALLBACK}
                    />
                </>
            ),
        },
        {
            title: 'Name',
            width: "20%",
            dataIndex: 'name', 
            ...getColumnSearchProps('name' as DataIndex)
        },
        {
            title: 'Category',
            dataIndex: "category", 
            filters: avaiableCategories, 
            ...(selectedCategory && selectedCategory.length > 0 && { 
                defaultFilteredValue: selectedCategory 
            }),
            onFilter: (value: Key | boolean, record: ProductType) => { 
                const filterValue = (value as string).toLocaleLowerCase().trim();
                const productCategory = record.category?.toLocaleLowerCase().trim();
                
                return productCategory === filterValue; 
            },
            render: (cat: string) => (
                <Typography.Text>{ cat || "N/A" }</Typography.Text>
            )
        },
        {
            title: "Price",
            dataIndex: "price",
            render: (price: number) => (
                <Typography.Text>{ price ? `Rp. ${ formatCurrecy(price) }` : "N/A"}</Typography.Text>
            )
        },
        {
            title: "Stock",
            dataIndex: "stock",
            render: (stock: number) => (
                <Tag color={stock ? "blue" : "red"}>{ stock || "N/A" }</Tag>
            )
        },
        {
            title: "Actions",
            render: (_: ProductType, product: ProductType) => (
                <Space>
                    <Button type="default" href={`/products/${product.id}`}><EyeFilled /></Button>
                    <Button 
                        type="primary"
                        onClick={() => openEditModal(product)}
                    >
                        <EditFilled />
                    </Button>
                    <Button 
                        type="primary" 
                        danger
                        onClick={() => handleDelete(product.id)}
                    >
                        <DeleteFilled />
                    </Button>
                </Space>
            ),
            width: "20%"
        }
    ];

    const filteredProducts = productData.filter(p => p.is_deleted !== true)

    return (
        <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
            <div className='flex justify-between items-center'>
                <Space>
                    <Button type="primary" onClick={() => loadProducts()}>Refresh Table</Button>
                    <Typography.Text>
                    {
                        selectedCategory ?
                        `Current category: ${selectedCategory.map(s => " " + s)}` : `No category selected`
                    }
                    </Typography.Text>
                </Space>
                <Button type="primary" onClick={openAddModal}>+ Add Product</Button>
            </div>
            {
                loading ?
                <Skeleton active />
                :
                <Table 
                    dataSource={filteredProducts} 
                    columns={columns} 
                    rowKey="id" 
                    pagination={{ pageSize: 3 }}
                    onChange={handleTableChange}
                />
            }

            {/* ADD PRODUCT MODAL */}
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

            {/* EDIT MODAL WITH FORM */}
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
        </Space>
    )
}

export default ProductsTable
