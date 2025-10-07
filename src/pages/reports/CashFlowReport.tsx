import { useState, useMemo } from 'react';
import { DateRange } from 'react-day-picker';
import { format, startOfMonth, isWithinInterval } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { cn } from '../../lib/utils';
import { Button } from '../../components/ui/Button';
import { Calendar } from '../../components/ui/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/Popover';
import { MOCK_PAYMENTS } from '../../data/mockData';
import PaymentsTable from '../../components/payments/PaymentsTable';

const CashFlowReport = () => {
    const [date, setDate] = useState<DateRange | undefined>({
        from: startOfMonth(new Date()),
        to: new Date(),
    });

    const filteredPayments = useMemo(() => {
        if (date?.from && date?.to) {
            return MOCK_PAYMENTS.filter(payment => 
                isWithinInterval(payment.date, { start: date.from!, end: date.to! })
            );
        }
        return MOCK_PAYMENTS;
    }, [date]);

    const { totalIn, totalOut, netFlow } = useMemo(() => {
        let cashIn = 0;
        let cashOut = 0;
        filteredPayments.forEach(p => {
            if (p.type === 'in') cashIn += p.amount;
            else cashOut += p.amount;
        });
        return {
            totalIn: cashIn,
            totalOut: cashOut,
            netFlow: cashIn - cashOut,
        };
    }, [filteredPayments]);

    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800">Cash Flow Report</h1>
                <p className="text-gray-500">Monitor the movement of cash in and out of your business.</p>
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Cash In" value={formatCurrency(totalIn)} color="text-green-600" />
                <StatCard title="Total Cash Out" value={formatCurrency(totalOut)} color="text-red-600" />
                <StatCard title="Net Cash Flow" value={formatCurrency(netFlow)} color={netFlow >= 0 ? "text-blue-600" : "text-red-600"} />
            </div>

            <PaymentsTable payments={filteredPayments} />
        </div>
    );
};

const StatCard = ({ title, value, color }: { title: string; value: string; color: string }) => (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
        <p className="text-sm text-gray-500">{title}</p>
        <p className={cn("text-3xl font-bold mt-2", color)}>{value}</p>
    </div>
);

export default CashFlowReport;
