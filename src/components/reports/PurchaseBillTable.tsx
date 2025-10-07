import { PurchaseBill } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { MoreVertical } from 'lucide-react';
import { format } from 'date-fns';

type PurchaseBillTableProps = {
    bills: PurchaseBill[];
};

const PurchaseBillTable = ({ bills }: PurchaseBillTableProps) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
        }).format(amount);
    };

    const getStatusBadge = (status: PurchaseBill['status']) => {
        switch (status) {
            case 'Paid': return 'success';
            case 'Due': return 'warning';
            case 'Overdue': return 'danger';
            default: return 'outline';
        }
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Bill #</th>
                            <th scope="col" className="px-6 py-3">Supplier Name</th>
                            <th scope="col" className="px-6 py-3">Date</th>
                            <th scope="col" className="px-6 py-3">Due Date</th>
                            <th scope="col" className="px-6 py-3 text-right">Amount</th>
                            <th scope="col" className="px-6 py-3 text-center">Status</th>
                            <th scope="col" className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bills.map((bill) => (
                            <tr key={bill.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-blue-600 hover:underline cursor-pointer">{bill.billNumber}</td>
                                <td className="px-6 py-4 text-gray-800">{bill.partyName}</td>
                                <td className="px-6 py-4">{format(bill.billDate, 'dd MMM yyyy')}</td>
                                <td className="px-6 py-4">{format(bill.dueDate, 'dd MMM yyyy')}</td>
                                <td className="px-6 py-4 text-right font-semibold">{formatCurrency(bill.totalAmount)}</td>
                                <td className="px-6 py-4 text-center">
                                    <Badge variant={getStatusBadge(bill.status)}>{bill.status}</Badge>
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
            {bills.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    <p className="font-semibold">No purchase bills found for this period</p>
                    <p className="text-sm mt-1">Try adjusting the date range.</p>
                </div>
            )}
        </div>
    );
};

export default PurchaseBillTable;
