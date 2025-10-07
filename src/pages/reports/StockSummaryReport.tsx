import { useMemo } from 'react';
import { MOCK_PRODUCTS, MOCK_INVOICES, MOCK_PURCHASE_BILLS } from '../../data/mockData';
import { StockItemSummary } from '../../types';
import StockSummaryTable from '../../components/reports/StockSummaryTable';

const StockSummaryReport = () => {
    const stockSummaryData: StockItemSummary[] = useMemo(() => {
        const stockMap = new Map<string, { in: number; out: number }>();

        MOCK_INVOICES.forEach(invoice => {
            invoice.items.forEach(item => {
                const current = stockMap.get(item.productId) || { in: 0, out: 0 };
                current.out += item.quantity;
                stockMap.set(item.productId, current);
            });
        });

        MOCK_PURCHASE_BILLS.forEach(bill => {
            bill.items.forEach(item => {
                const current = stockMap.get(item.productId) || { in: 0, out: 0 };
                current.in += item.quantity;
                stockMap.set(item.productId, current);
            });
        });

        return MOCK_PRODUCTS.map(product => {
            const movements = stockMap.get(product.id) || { in: 0, out: 0 };
            const currentStock = product.stock + movements.in - movements.out;
            return {
                id: product.id,
                name: product.name,
                buyingPrice: product.buyingPrice,
                sellingPrice: product.sellingPrice,
                initialStock: product.stock,
                stockIn: movements.in,
                stockOut: movements.out,
                currentStock: currentStock,
                stockValue: currentStock * product.buyingPrice,
            };
        });
    }, []);

    const { totalStockValue, itemsInStock, lowStockItems, outOfStockItems } = useMemo(() => {
        let value = 0;
        let inStock = 0;
        let lowStock = 0;
        let outOfStock = 0;

        stockSummaryData.forEach(item => {
            value += item.stockValue;
            if (item.currentStock > 0) {
                inStock++;
            }
            if (item.currentStock > 0 && item.currentStock <= 10) {
                lowStock++;
            }
            if (item.currentStock <= 0) {
                outOfStock++;
            }
        });

        return {
            totalStockValue: value,
            itemsInStock: inStock,
            lowStockItems: lowStock,
            outOfStockItems: outOfStock,
        };
    }, [stockSummaryData]);

    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800">Stock Summary Report</h1>
                <p className="text-gray-500">An overview of your current inventory levels and value.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Stock Value" value={formatCurrency(totalStockValue)} />
                <StatCard title="Items in Stock" value={itemsInStock.toString()} />
                <StatCard title="Low Stock Items" value={lowStockItems.toString()} />
                <StatCard title="Out of Stock Items" value={outOfStockItems.toString()} />
            </div>

            <StockSummaryTable items={stockSummaryData} />
        </div>
    );
};

const StatCard = ({ title, value }: { title: string; value: string }) => (
    <div className="bg-white p-4 rounded-xl border shadow-sm">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
);

export default StockSummaryReport;
