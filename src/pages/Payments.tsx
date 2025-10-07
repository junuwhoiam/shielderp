import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { MOCK_PAYMENTS } from '../data/mockData';
import PaymentsTable from '../components/payments/PaymentsTable';

const Payments = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800">Payments</h1>
                    <p className="text-gray-500">Track all your money-in and money-out transactions.</p>
                </div>
                <Button asChild>
                    <Link to="/payments/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Record Payment
                    </Link>
                </Button>
            </div>
            
            <PaymentsTable payments={MOCK_PAYMENTS} />
        </div>
    );
};

export default Payments;
