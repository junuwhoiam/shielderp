import { MoreVertical, Share2 } from 'lucide-react';
import { Party } from '@/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

type PartiesTableProps = {
    parties: Party[];
};

const PartiesTable = ({ parties }: PartiesTableProps) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2,
        }).format(Math.abs(amount));
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Party</th>
                            <th scope="col" className="px-6 py-3">Contact</th>
                            <th scope="col" className="px-6 py-3 text-right">Balance</th>
                            <th scope="col" className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {parties.map((party) => (
                            <tr key={party.id} className="bg-white border-b hover:bg-gray-50">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    {party.name}
                                </th>
                                <td className="px-6 py-4">
                                    {party.phone}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex flex-col items-end">
                                        <span className={`font-semibold ${party.balance > 0 ? 'text-green-600' : party.balance < 0 ? 'text-red-600' : 'text-gray-700'}`}>
                                            {formatCurrency(party.balance)}
                                        </span>
                                        {party.balance !== 0 && (
                                            <Badge variant={party.balance > 0 ? 'success' : 'danger'}>
                                                {party.balance > 0 ? 'Receivable' : 'Payable'}
                                            </Badge>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <Button variant="ghost" size="icon">
                                        <Share2 className="h-4 w-4 text-blue-600" />
                                    </Button>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {parties.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    <p className="font-semibold">No parties found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filters.</p>
                </div>
            )}
        </div>
    );
};

export default PartiesTable;
