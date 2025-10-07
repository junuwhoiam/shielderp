import { useState, useMemo } from 'react';
import { DateRange } from 'react-day-picker';
import { format, startOfMonth, isWithinInterval } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { cn } from '../../lib/utils';
import { Button } from '../../components/ui/Button';
import { Calendar } from '../../components/ui/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/Popover';
import { MOCK_INVOICES, MOCK_PRODUCTS } from '../../data/mockData';

const PnlReport = () => {
    const [date, setDate] = useState<DateRange | undefined>({
        from: startOfMonth(new Date()),
        to: new Date(),
    });

    const productMap = useMemo(() => {
        const map = new Map<string, number>();
        MOCK_PRODUCTS.forEach(p => map.set(p.id, p.buyingPrice));
        return map;
    }, []);

    const { totalRevenue, cogs, grossProfit } = useMemo(() => {
        const filteredInvoices = date?.from && date?.to
            ? MOCK_INVOICES.filter(invoice => 
                isWithinInterval(invoice.invoiceDate, { start: date.from!, end: date.to! })
              )
            : MOCK_INVOICES;

        let revenue = 0;
        let costOfGoods = 0;

        filteredInvoices.forEach(invoice => {
            revenue += invoice.totalAmount;
            invoice.items.forEach(item => {
                const buyingPrice = productMap.get(item.productId) || 0;
                costOfGoods += buyingPrice * item.quantity;
            });
        });

        return {
            totalRevenue: revenue,
            cogs: costOfGoods,
            grossProfit: revenue - costOfGoods
        };
    }, [date, productMap]);

    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800">Profit & Loss Report</h1>
                <p className="text-gray-500">Analyze your business's profitability.</p>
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
                <StatCard title="Total Revenue (Sales)" value={formatCurrency(totalRevenue)} color="text-green-600" />
                <StatCard title="Cost of Goods Sold (COGS)" value={formatCurrency(cogs)} color="text-red-600" />
                <StatCard title="Gross Profit" value={formatCurrency(grossProfit)} color={grossProfit >= 0 ? "text-blue-600" : "text-red-600"} />
            </div>

            <div className="bg-white p-8 rounded-xl border shadow-sm text-center">
                <h3 className="text-lg font-medium text-gray-700">More Details Coming Soon</h3>
                <p className="text-gray-500 mt-2">Future versions will include operating expenses, taxes, and net profit.</p>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, color }: { title: string; value: string; color: string }) => (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
        <p className="text-sm text-gray-500">{title}</p>
        <p className={cn("text-3xl font-bold mt-2", color)}>{value}</p>
    </div>
);

export default PnlReport;
