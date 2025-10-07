import { StockItemSummary } from '../../types';
import { Badge } from '../ui/Badge';

type StockSummaryTableProps = {
    items: StockItemSummary[];
};

const StockSummaryTable = ({ items }: StockSummaryTableProps) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
        }).format(amount);
    };

    const getStatusBadge = (stock: number) => {
        if (stock <= 0) return 'danger';
        if (stock <= 10) return 'warning';
        return 'success';
    };

    const getStatusText = (stock: number) => {
        if (stock <= 0) return 'Out of Stock';
        if (stock <= 10) return 'Low Stock';
        return 'In Stock';
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Item Name</th>
                            <th scope="col" className="px-6 py-3 text-right">Current Stock</th>
                            <th scope="col" className="px-6 py-3 text-right">Stock Value</th>
                            <th scope="col" className="px-6 py-3 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                <td className="px-6 py-4 text-right font-semibold">{item.currentStock} units</td>
                                <td className="px-6 py-4 text-right">{formatCurrency(item.stockValue)}</td>
                                <td className="px-6 py-4 text-center">
                                    <Badge variant={getStatusBadge(item.currentStock)}>
                                        {getStatusText(item.currentStock)}
                                    </Badge>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {items.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    <p className="font-semibold">No items found</p>
                    <p className="text-sm mt-1">Add items to your inventory to see them here.</p>
                </div>
            )}
        </div>
    );
};

export default StockSummaryTable;
