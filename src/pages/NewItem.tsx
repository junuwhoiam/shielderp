import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';

const NewItem = () => {
    return (
        <div className="max-w-2xl mx-auto">
            <div className="space-y-2 mb-8">
                <h1 className="text-2xl font-semibold text-gray-800">Add New Item</h1>
                <p className="text-gray-500">Enter the details for your new product or service.</p>
            </div>

            <div className="bg-white p-8 rounded-xl border shadow-sm space-y-6">
                <div>
                    <Label htmlFor="itemName">Item Name</Label>
                    <Input id="itemName" placeholder="e.g., T-Shirt, Web Design Service" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Label htmlFor="sellingPrice">Selling Price (₹)</Label>
                        <Input id="sellingPrice" type="number" placeholder="0.00" />
                    </div>
                    <div>
                        <Label htmlFor="buyingPrice">Buying Price (₹)</Label>
                        <Input id="buyingPrice" type="number" placeholder="0.00" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Label htmlFor="stock">Opening Stock</Label>
                        <Input id="stock" type="number" placeholder="0" />
                    </div>
                    <div>
                        <Label htmlFor="hsnCode">HSN/SAC Code</Label>
                        <Input id="hsnCode" placeholder="e.g., 998314" />
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <Button variant="outline" asChild>
                        <Link to="/items">Cancel</Link>
                    </Button>
                    <Button>Save Item</Button>
                </div>
            </div>
        </div>
    );
};

export default NewItem;
