import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import PartiesTable from '@/components/parties/PartiesTable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { MOCK_PARTIES } from '@/data/mockData';

type FilterType = 'all' | 'receivable' | 'payable';

const Parties = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');

    const filteredParties = useMemo(() => {
        return MOCK_PARTIES
            .filter(party => {
                if (activeFilter === 'receivable') return party.balance > 0;
                if (activeFilter === 'payable') return party.balance < 0;
                return true;
            })
            .filter(party =>
                party.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                party.phone.includes(searchTerm)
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
                    <h1 className="text-2xl font-semibold text-gray-800">Parties</h1>
                    <p className="text-gray-500">Manage your customers and suppliers.</p>
                </div>
                <Button asChild>
                    <Link to="/parties/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Party
                    </Link>
                </Button>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex flex-col md:flex-row items-center gap-4">
                    <div className="relative w-full md:flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <Input
                            type="text"
                            placeholder="Search by name or phone..."
                            className="w-full pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <FilterButton filter="all" label="All" />
                        <FilterButton filter="receivable" label="To Collect" />
                        <FilterButton filter="payable"label="To Pay" />
                    </div>
                </div>
            </div>
            
            <PartiesTable parties={filteredParties} />
        </div>
    );
};

export default Parties;
