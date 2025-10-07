import { Link } from 'react-router-dom';
import { BarChart, FileText, Package, Users, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

const reportsList = [
    { title: 'Sales Report', description: 'Detailed view of all sales invoices.', icon: TrendingUp, url: '/reports/sales', color: 'text-green-600' },
    { title: 'Purchase Report', description: 'Summary of all purchase bills.', icon: TrendingDown, url: '/reports/purchases', color: 'text-red-600' },
    { title: 'Profit & Loss', description: 'Calculate your net profit or loss.', icon: BarChart, url: '/reports/pnl', color: 'text-blue-600' },
    { title: 'Party Ledger', description: 'View transaction history for a party.', icon: Users, url: '/reports/party-ledger', color: 'text-purple-600' },
    { title: 'Stock Summary', description: 'Track inventory levels and value.', icon: Package, url: '/reports/stock', color: 'text-orange-600' },
    { title: 'Day Book', description: 'All transactions for a specific day.', icon: FileText, url: '/reports/day-book', color: 'text-indigo-600' },
    { title: 'Cash Flow', description: 'Monitor the flow of cash in and out.', icon: Wallet, url: '/reports/cash-flow', color: 'text-teal-600' },
];

const Reports = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800">Reports</h1>
                <p className="text-gray-500">Analyze your business performance with detailed reports.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {reportsList.map((report) => (
                    <Link
                        key={report.title}
                        to={report.url}
                        className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-500 transition-all duration-300 flex flex-col items-start"
                    >
                        <div className="mb-4">
                            <report.icon size={32} className={report.color} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">{report.title}</h3>
                        <p className="text-sm text-gray-500 mt-1 flex-grow">{report.description}</p>
                        <span className="text-sm font-medium text-blue-600 mt-4">View Report →</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Reports;
