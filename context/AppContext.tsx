"use client";
import { createContext, useState, useContext, ReactNode } from "react";
import { ConfigProvider, Layout, theme as antdTheme } from "antd";
import { AppContextType } from "@/utils/types"; // Assuming this is defined correctly

const defaultContext: AppContextType = {
    theme: "dark",
    selectedCategory: ["Fashion"],
    toggleTheme: () => {},
    addSelectedCategory: () => {}, // Include in default context
    setSelectedCategory: () => {}, // Include in default context
};

export const AppContext = createContext<AppContextType>(defaultContext);

export function AppProvider({ children }: { children: ReactNode }) {
    const [ theme, setTheme ] = useState<'light' | 'dark'>(defaultContext.theme);
    const [ selectedCategory, setSelectedCategory ] = useState<string[] | null>(defaultContext.selectedCategory);

    // Corrected function for adding a new category
    const addSelectedCategory = (newCat: string) => {
        // Use functional update or a temporary variable to ensure you're working with the latest state
        setSelectedCategory(currentCategories => {
            // If currentCategories is null or the new category is already included, return the current state
            if (!currentCategories || currentCategories.includes(newCat)) {
                return currentCategories;
            }
            // Return a new array with the new category added
            return [...currentCategories, newCat];
        });
    }

    const toggleTheme = () => {
        setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
    };

    const contextValue = {
        theme,
        selectedCategory,
        toggleTheme,
        setSelectedCategory, 
        addSelectedCategory, 
    };

    const algorithm = theme === 'dark' 
        ? antdTheme.darkAlgorithm 
        : antdTheme.defaultAlgorithm;
    
    const antdThemeConfig = {
        algorithm: algorithm,
        // ... Ant Design Theme Configuration (omitted for brevity)
        token: {},
        components: {
            Layout: {
                bodyBg: theme === "light" ? "white" : "#44444e",
                headerBg: "transparent",
                siderBg: theme === "light" ? "#e2e2e2" : "#37363e"
            },
            Menu: {
                itemBg: "", 
                itemSelectedBg: theme === "light" ? "white" : "#1e1d21", 
                itemSelectedColor: theme === "light" ? "black" : "#f9f8f6",
                activeBarBorderWidth: 0
            },
            Card: {
                colorBgContainer: theme === "light" ? "#f5f6f7" : "#37363e" 
            },
            Button: {
                defaultColor: theme === "light" ? "#705b5a" : "#f9f8f6"
            },
            Table: {
                colorBgContainer: theme === "light" ? "white" : "#302f38",
                borderColor: theme === "light" ? "" : "black"
            }
        }
    };


    return (
        <AppContext.Provider value={contextValue}>
            <ConfigProvider theme={antdThemeConfig}> 
                { children }
            </ConfigProvider>
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);