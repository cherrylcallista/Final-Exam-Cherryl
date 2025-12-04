import ProductDetail from "./ProductDetail";

async function page({ params }: { params: { id: number }}) {
    const { id } = await params

    return (
        <ProductDetail id={id} />
    );
}

export default page