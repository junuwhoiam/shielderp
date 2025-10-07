import { MoreVertical } from 'lucide-react';
import { Product } from '../../types';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

type ItemsTableProps = {
    items: Product[];
};

const ItemsTable = ({ items }: ItemsTableProps) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
        }).format(amount);
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Item Name</th>
                            <th scope="col" className="px-6 py-3 text-right">Selling Price</th>
                            <th scope="col" className="px-6 py-3 text-right">Buying Price</th>
                            <th scope="col" className="px-6 py-3 text-center">Stock</th>
                            <th scope="col" className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    {item.name}
                                </th>
                                <td className="px-6 py-4 text-right font-medium">{formatCurrency(item.sellingPrice)}</td>
                                <td className="px-6 py-4 text-right text-gray-600">{formatCurrency(item.buyingPrice)}</td>
                                <td className="px-6 py-4 text-center">
                                    <Badge variant={item.stock === 0 ? 'danger' : item.stock <= 10 ? 'warning' : 'success'}>
                                        {item.stock} units
                                    </Badge>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {items.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    <p className="font-semibold">No items found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filters, or add a new item.</p>
                </div>
            )}
        </div>
    );
};

export default ItemsTable;
