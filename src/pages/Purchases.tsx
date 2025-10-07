import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';

const Purchases = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800">Purchase Bills</h1>
                    <p className="text-gray-500">Manage all your bills from suppliers.</p>
                </div>
                <Button asChild>
                    <Link to="/purchases/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Create Purchase Bill
                    </Link>
                </Button>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm text-center py-24">
                <h3 className="text-lg font-medium text-gray-700">No purchase bills yet</h3>
                <p className="text-gray-500 mt-2">Create your first purchase bill to see it here.</p>
            </div>
        </div>
    );
};

export default Purchases;
