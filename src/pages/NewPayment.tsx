import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { RadioGroup, RadioGroupItem } from '../components/ui/RadioGroup';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/Select';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/Popover';
import { Calendar } from '../components/ui/Calendar';
import { MOCK_PARTIES } from '../data/mockData';
import { PaymentTransactionType } from '../types';

const NewPayment = () => {
    const [paymentType, setPaymentType] = useState<PaymentTransactionType>('in');
    const [partyId, setPartyId] = useState<string | undefined>();
    const [amount, setAmount] = useState<number | string>('');
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [method, setMethod] = useState<string | undefined>();

    const relevantParties = useMemo(() => {
        return MOCK_PARTIES.filter(p => paymentType === 'in' ? p.type === 'customer' : p.type === 'supplier');
    }, [paymentType]);

    return (
        <div className="max-w-2xl mx-auto">
            <div className="space-y-2 mb-8">
                <h1 className="text-2xl font-semibold text-gray-800">Record Payment</h1>
                <p className="text-gray-500">Log a new payment received or made.</p>
            </div>

            <form className="bg-white p-8 rounded-xl border shadow-sm space-y-6">
                <div>
                    <Label>Payment Type</Label>
                    <RadioGroup 
                        defaultValue="in" 
                        className="flex items-center space-x-6 pt-2"
                        onValueChange={(value: PaymentTransactionType) => {
                            setPaymentType(value);
                            setPartyId(undefined); // Reset party on type change
                        }}
                    >
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="in" id="in" />
                            <Label htmlFor="in" className="font-normal">Payment In</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="out" id="out" />
                            <Label htmlFor="out" className="font-normal">Payment Out</Label>
                        </div>
                    </RadioGroup>
                </div>

                <div>
                    <Label htmlFor="party">{paymentType === 'in' ? 'From Customer' : 'To Supplier'}</Label>
                    <Select onValueChange={setPartyId} value={partyId}>
                        <SelectTrigger id="party">
                            <SelectValue placeholder={`Select a ${paymentType === 'in' ? 'customer' : 'supplier'}`} />
                        </SelectTrigger>
                        <SelectContent>
                            {relevantParties.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Label htmlFor="amount">Amount (₹)</Label>
                        <Input id="amount" type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="date">Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={date} onSelect={setDate} initialFocus /></PopoverContent>
                        </Popover>
                    </div>
                </div>

                <div>
                    <Label htmlFor="method">Payment Method</Label>
                    <Select onValueChange={setMethod} value={method}>
                        <SelectTrigger id="method">
                            <SelectValue placeholder="Select a method" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Cash">Cash</SelectItem>
                            <SelectItem value="Bank">Bank Transfer</SelectItem>
                            <SelectItem value="UPI">UPI</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <Button variant="outline" asChild>
                        <Link to="/payments">Cancel</Link>
                    </Button>
                    <Button type="submit">Save Payment</Button>
                </div>
            </form>
        </div>
    );
};

export default NewPayment;
