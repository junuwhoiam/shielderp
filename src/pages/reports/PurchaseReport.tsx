import { useState, useMemo } from 'react';
import { DateRange } from 'react-day-picker';
import { format, startOfMonth, isWithinInterval } from 'date-fns';
import { Calendar as CalendarIcon, Download } from 'lucide-react';

import { cn } from '../../lib/utils';
import { Button } from '../../components/ui/Button';
import { Calendar } from '../../components/ui/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/Popover';
import { MOCK_PURCHASE_BILLS } from '../../data/mockData';
import PurchaseBillTable from '../../components/reports/PurchaseBillTable';

const PurchaseReport = () => {
    const [date, setDate] = useState<DateRange | undefined>({
        from: startOfMonth(new Date()),
        to: new Date(),
    });

    const filteredBills = useMemo(() => {
        if (date?.from && date?.to) {
            return MOCK_PURCHASE_BILLS.filter(bill => 
                isWithinInterval(bill.billDate, { start: date.from!, end: date.to! })
            );
        }
        return MOCK_PURCHASE_BILLS;
    }, [date]);
    
    const { totalPurchases, totalBills, paidAmount, dueAmount } = useMemo(() => {
        let purchases = 0;
        let paid = 0;
        let due = 0;
        filteredBills.forEach(bill => {
            purchases += bill.totalAmount;
            if (bill.status === 'Paid') paid += bill.totalAmount;
            else due += bill.totalAmount;
        });
        return {
            totalPurchases: purchases,
            totalBills: filteredBills.length,
            paidAmount: paid,
            dueAmount: due
        };
    }, [filteredBills]);

    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800">Purchase Report</h1>
                    <p className="text-gray-500">An overview of your purchase history.</p>
                </div>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export PDF
                </Button>
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            id="date"
                            variant={"outline"}
                            className={cn("w-full md:w-[300px] justify-start text-left font-normal", !date && "text-muted-foreground")}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date?.from ? (
                                date.to ? (
                                    <>{format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}</>
                                ) : (
                                    format(date.from, "LLL dd, y")
                                )
                            ) : (
                                <span>Pick a date</span>
                            )}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            initialFocus
                            mode="range"
                            defaultMonth={date?.from}
                            selected={date}
                            onSelect={setDate}
                            numberOfMonths={2}
                        />
                    </PopoverContent>
                </Popover>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Purchases" value={formatCurrency(totalPurchases)} />
                <StatCard title="Total Bills" value={totalBills.toString()} />
                <StatCard title="Paid Amount" value={formatCurrency(paidAmount)} />
                <StatCard title="Due Amount" value={formatCurrency(dueAmount)} />
            </div>

            <PurchaseBillTable bills={filteredBills} />
        </div>
    );
};

const StatCard = ({ title, value }: { title: string; value: string }) => (
    <div className="bg-white p-4 rounded-xl border shadow-sm">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
);

export default PurchaseReport;
