import { Dispatch, SetStateAction } from "react";

type ProductType = {
    id: number,
    name: string,
    description: string,
    price: number,
    stock: number,
    category: string,
    image: string,
    created_at: string,
    updated_at: string,
    is_deleted?: boolean
}

type CategoryType = {
    name: string,
    slug: string
}

type AppContextType = {
    theme: "light" | "dark",
    selectedCategory: string[] | null,
    toggleTheme: () => void,
    addSelectedCategory: (newCat: string) => void,
    setSelectedCategory: Dispatch<SetStateAction<string[] | null>>,
}

export type { ProductType, AppContextType, CategoryType }