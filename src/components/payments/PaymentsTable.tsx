import { Payment } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { MoreVertical, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import { format } from 'date-fns';

type PaymentsTableProps = {
    payments: Payment[];
};

const PaymentsTable = ({ payments }: PaymentsTableProps) => {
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
                            <th scope="col" className="px-6 py-3">Date</th>
                            <th scope="col" className="px-6 py-3">Party Name</th>
                            <th scope="col" className="px-6 py-3">Type</th>
                            <th scope="col" className="px-6 py-3">Method</th>
                            <th scope="col" className="px-6 py-3 text-right">Amount</th>
                            <th scope="col" className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map((payment) => (
                            <tr key={payment.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4">{format(payment.date, 'dd MMM yyyy')}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{payment.partyName}</td>
                                <td className="px-6 py-4">
                                    {payment.type === 'in' ? (
                                        <div className="flex items-center gap-2 text-green-600">
                                            <ArrowDownCircle size={16} />
                                            <span>Payment In</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2 text-red-600">
                                            <ArrowUpCircle size={16} />
                                            <span>Payment Out</span>
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <Badge variant="outline">{payment.method}</Badge>
                                </td>
                                <td className="px-6 py-4 text-right font-semibold">{formatCurrency(payment.amount)}</td>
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
            {payments.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    <p className="font-semibold">No payments found</p>
                    <p className="text-sm mt-1">Record your first payment to see it here.</p>
                </div>
            )}
        </div>
    );
};

export default PaymentsTable;
