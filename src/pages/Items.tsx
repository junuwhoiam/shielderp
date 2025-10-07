import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { MOCK_PRODUCTS } from '../data/mockData';
import ItemsTable from '../components/items/ItemsTable';

type FilterType = 'all' | 'low-stock' | 'out-of-stock';

const Items = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');

    const filteredItems = useMemo(() => {
        return MOCK_PRODUCTS
            .filter(item => {
                if (activeFilter === 'low-stock') return item.stock > 0 && item.stock <= 10;
                if (activeFilter === 'out-of-stock') return item.stock === 0;
                return true;
            })
            .filter(item =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
    }, [searchTerm, activeFilter]);

    const FilterButton = ({ filter, label }: { filter: FilterType; label: string }) => (
        <Button
            variant={activeFilter === filter ? 'default' : 'outline'}
            onClick={() => setActiveFilter(filter)}
        >
            {label}
        </Button>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800">Items</h1>
                    <p className="text-gray-500">Manage your products and services.</p>
                </div>
                <Button asChild>
                    <Link to="/items/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Item
                    </Link>
                </Button>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex flex-col md:flex-row items-center gap-4">
                    <div className="relative w-full md:flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <Input
                            type="text"
                            placeholder="Search by item name..."
                            className="w-full pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <FilterButton filter="all" label="All" />
                        <FilterButton filter="low-stock" label="Low Stock" />
                        <FilterButton filter="out-of-stock" label="Out of Stock" />
                    </div>
                </div>
            </div>
            
            <ItemsTable items={filteredItems} />
        </div>
    );
};

export default Items;
