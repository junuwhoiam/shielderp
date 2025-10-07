import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { RadioGroup, RadioGroupItem } from '../components/ui/RadioGroup';

const NewParty = () => {
    return (
        <div className="max-w-2xl mx-auto">
            <div className="space-y-2 mb-8">
                <h1 className="text-2xl font-semibold text-gray-800">Add New Party</h1>
                <p className="text-gray-500">Enter the details for your new customer or supplier.</p>
            </div>

            <form className="bg-white p-8 rounded-xl border shadow-sm space-y-6">
                <div>
                    <Label htmlFor="partyName">Party Name</Label>
                    <Input id="partyName" placeholder="e.g., John Doe" />
                </div>

                <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="e.g., 9876543210" />
                </div>

                <div>
                    <Label>Party Type</Label>
                    <RadioGroup defaultValue="customer" className="flex items-center space-x-6 pt-2">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="customer" id="customer" />
                            <Label htmlFor="customer" className="font-normal">Customer</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="supplier" id="supplier" />
                            <Label htmlFor="supplier" className="font-normal">Supplier</Label>
                        </div>
                    </RadioGroup>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Label htmlFor="openingBalance">Opening Balance (₹)</Label>
                        <Input id="openingBalance" type="number" placeholder="0.00" />
                    </div>
                    <div>
                        <Label>Balance Type</Label>
                        <RadioGroup defaultValue="receivable" className="flex items-center space-x-4 pt-2">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="receivable" id="receivable" />
                                <Label htmlFor="receivable" className="font-normal">To Receive</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="payable" id="payable" />
                                <Label htmlFor="payable" className="font-normal">To Pay</Label>
                            </div>
                        </RadioGroup>
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <Button variant="outline" asChild>
                        <Link to="/parties">Cancel</Link>
                    </Button>
                    <Button type="submit">Save Party</Button>
                </div>
            </form>
        </div>
    );
};

export default NewParty;
