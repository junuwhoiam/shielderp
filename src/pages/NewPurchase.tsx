import { useState, useMemo } from 'react';
import { faker } from '@faker-js/faker';
import { CalendarIcon, Plus, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { Textarea } from '../components/ui/Textarea';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/Popover';
import { Calendar } from '../components/ui/Calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/Select';
import { InvoiceItem } from '../types';
import { MOCK_PARTIES, MOCK_PRODUCTS } from '../data/mockData';

const NewPurchase = () => {
    const [partyId, setPartyId] = useState<string | undefined>();
    const [billDate, setBillDate] = useState<Date | undefined>(new Date());
    const [dueDate, setDueDate] = useState<Date | undefined>();
    const [items, setItems] = useState<InvoiceItem[]>([
        { id: faker.string.uuid(), productId: '', productName: '', quantity: 1, rate: 0, tax: 0 }
    ]);

    const suppliers = useMemo(() => MOCK_PARTIES.filter(p => p.type === 'supplier'), []);

    const handleItemChange = (id: string, field: keyof InvoiceItem, value: any) => {
        setItems(items.map(item => {
            if (item.id === id) {
                const updatedItem = { ...item, [field]: value };
                if (field === 'productId') {
                    const product = MOCK_PRODUCTS.find(p => p.id === value);
                    updatedItem.productName = product?.name || '';
                    updatedItem.rate = product?.buyingPrice || 0; // Use buying price for purchases
                }
                return updatedItem;
            }
            return item;
        }));
    };

    const addNewItem = () => {
        setItems([...items, { id: faker.string.uuid(), productId: '', productName: '', quantity: 1, rate: 0, tax: 0 }]);
    };

    const removeItem = (id: string) => {
        setItems(items.filter(item => item.id !== id));
    };

    const { subTotal, taxAmount, total } = useMemo(() => {
        let sub = 0;
        let tax = 0;
        items.forEach(item => {
            const itemTotal = item.quantity * item.rate;
            sub += itemTotal;
            tax += itemTotal * (item.tax / 100);
        });
        return { subTotal: sub, taxAmount: tax, total: sub + tax };
    }, [items]);
    
    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800">New Purchase Bill</h1>
                <p className="text-gray-500">Fill in the details to record a new purchase.</p>
            </div>

            {/* Purchase Header */}
            <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Label htmlFor="party">Supplier</Label>
                        <Select onValueChange={setPartyId} value={partyId}>
                            <SelectTrigger id="party">
                                <SelectValue placeholder="Select a supplier" />
                            </SelectTrigger>
                            <SelectContent>
                                {suppliers.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="billDate">Bill Date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !billDate && "text-muted-foreground")}>
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {billDate ? format(billDate, "PPP") : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={billDate} onSelect={setBillDate} initialFocus /></PopoverContent>
                            </Popover>
                        </div>
                        <div>
                            <Label htmlFor="dueDate">Due Date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !dueDate && "text-muted-foreground")}>
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {dueDate ? format(dueDate, "PPP") : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={dueDate} onSelect={setDueDate} initialFocus /></PopoverContent>
                            </Popover>
                        </div>
                    </div>
                </div>
            </div>

            {/* Items Table */}
            <div className="bg-white rounded-xl border shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-3 text-left font-medium text-gray-600 w-2/5">Item</th>
                                <th className="p-3 text-left font-medium text-gray-600">Qty</th>
                                <th className="p-3 text-left font-medium text-gray-600">Rate</th>
                                <th className="p-3 text-left font-medium text-gray-600">Tax (%)</th>
                                <th className="p-3 text-right font-medium text-gray-600">Amount</th>
                                <th className="p-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, index) => (
                                <tr key={item.id} className="border-b">
                                    <td className="p-2"><Select onValueChange={(val) => handleItemChange(item.id, 'productId', val)}><SelectTrigger><SelectValue placeholder="Select Item" /></SelectTrigger><SelectContent>{MOCK_PRODUCTS.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent></Select></td>
                                    <td className="p-2"><Input type="number" value={item.quantity} onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value))} className="w-20" /></td>
                                    <td className="p-2"><Input type="number" value={item.rate} onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value))} className="w-28" /></td>
                                    <td className="p-2"><Input type="number" value={item.tax} onChange={(e) => handleItemChange(item.id, 'tax', parseInt(e.target.value))} className="w-20" /></td>
                                    <td className="p-2 text-right font-medium">{formatCurrency(item.quantity * item.rate)}</td>
                                    <td className="p-2 text-center"><Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4">
                    <Button variant="outline" onClick={addNewItem}><Plus className="mr-2 h-4 w-4" /> Add Item</Button>
                </div>
            </div>

            {/* Footer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea id="notes" placeholder="Add any notes for this purchase bill" />
                </div>
                <div className="bg-white p-4 rounded-xl border space-y-3">
                    <div className="flex justify-between items-center"><span className="text-gray-600">Subtotal</span><span className="font-medium">{formatCurrency(subTotal)}</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-600">Tax</span><span className="font-medium">{formatCurrency(taxAmount)}</span></div>
                    <div className="border-t my-2"></div>
                    <div className="flex justify-between items-center text-lg"><span className="font-semibold">Total</span><span className="font-bold text-blue-600">{formatCurrency(total)}</span></div>
                </div>
            </div>

            <div className="flex justify-end gap-3">
                <Button variant="secondary">Save as Draft</Button>
                <Button>Save Purchase Bill</Button>
            </div>
        </div>
    );
};

export default NewPurchase;
