import SummaryCard from '@/components/dashboard/SummaryCard';
import QuickActionButton from '@/components/dashboard/QuickActionButton';
import { TrendingUp, TrendingDown, Users, Package, FileText, UserPlus, Banknote, BookOpen, PlusCircle, MinusCircle, Wallet } from 'lucide-react';
import type { SummaryCardData, QuickActionData } from '@/types';

const Dashboard = () => {
    const summaryData: SummaryCardData[] = [
        { title: 'Total Sales', value: '₹1,42,320', icon: TrendingUp, iconBgColor: 'bg-green-100 text-green-600', change: '+12.5%', changeType: 'increase', reportUrl: '/reports/sales' },
        { title: 'Total Purchase', value: '₹89,120', icon: TrendingDown, iconBgColor: 'bg-red-100 text-red-600', change: '+8.2%', changeType: 'increase', reportUrl: '/reports/purchase' },
        { title: 'Receivables', value: '₹25,500', icon: PlusCircle, iconBgColor: 'bg-yellow-100 text-yellow-600', change: '5 Parties', changeType: 'increase', reportUrl: '/parties?filter=receivable' },
        { title: 'Payables', value: '₹12,800', icon: MinusCircle, iconBgColor: 'bg-orange-100 text-orange-600', change: '3 Parties', changeType: 'decrease', reportUrl: '/parties?filter=payable' },
    ];

    const quickActions: QuickActionData[] = [
        { label: 'Create Invoice', icon: FileText, url: '/sales/new', bgColor: 'bg-blue-500 hover:bg-blue-600' },
        { label: 'Add Customer', icon: UserPlus, url: '/parties/new', bgColor: 'bg-indigo-500 hover:bg-indigo-600' },
        { label: 'Record Payment', icon: Banknote, url: '/payments/new', bgColor: 'bg-green-500 hover:bg-green-600' },
        { label: 'Add Item', icon: Package, url: '/items/new', bgColor: 'bg-purple-500 hover:bg-purple-600' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
                <p className="text-gray-500">Here's a snapshot of your business performance.</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {summaryData.map((data, index) => (
                    <SummaryCard key={index} data={data} />
                ))}
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {quickActions.map((action, index) => (
                        <QuickActionButton key={index} action={action} />
                    ))}
                </div>
            </div>

            {/* More sections like Recent Transactions can be added here */}
        </div>
    );
};

export default Dashboard;
