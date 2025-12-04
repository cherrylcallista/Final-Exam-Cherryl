"use client";
import { useEffect, useState } from "react";
import { RandomProduct, TotalProducts, CategoriesList } from "./exportComponents";
import { CategoryType, ProductType } from "@/utils/types";

type DashboardLayoutProps = {
    categories: CategoryType[];
    products: ProductType[];
};

export default function DashboardLayout({ categories, products }: DashboardLayoutProps) {
    const [ randomProduct, setRandomProduct ] = useState<ProductType | null>(null);

    useEffect(() => {
        if (products.length > 0) {
            const randomIndex = Math.floor(Math.random() * products.length);
            setRandomProduct(products[randomIndex]);
        }
    }, []);

    if (!randomProduct) return

    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
            <TotalProducts totalProducts={products.length} />
            <RandomProduct product={randomProduct} />  
            <CategoriesList categories={categories} />
        </div>
    );
}
