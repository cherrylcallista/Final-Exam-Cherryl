import DashboardLayout from './components/DashboardLayout'
import { serverFetchProducts, serverFetchCategories } from '@/utils/services'

export default async function Page() {
    const [products, categories] = await Promise.all([
        serverFetchProducts(),
        serverFetchCategories()
    ]);

    return (
        <DashboardLayout
            products={products}
            categories={categories}
        />
    );
}
