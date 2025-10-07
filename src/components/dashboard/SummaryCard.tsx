import { Link } from 'react-router-dom';
import type { SummaryCardData } from '@/types';
import { cn } from '@/lib/utils';
import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';

type SummaryCardProps = {
  data: SummaryCardData;
};

const SummaryCard = ({ data }: SummaryCardProps) => {
  const { title, value, icon: Icon, iconBgColor, change, changeType, reportUrl } = data;

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start justify-between">
        <div className={cn("p-3 rounded-lg", iconBgColor)}>
          <Icon size={24} />
        </div>
        <Link to={reportUrl} className="text-xs font-medium text-blue-600 hover:underline flex items-center gap-1">
          View
          <ArrowRight size={12} />
        </Link>
      </div>
      <div className="mt-4">
        <p className="text-sm text-gray-500">{title}</p>
        <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
            <div className={cn(
                "flex items-center text-xs font-semibold",
                changeType === 'increase' ? 'text-green-600' : 'text-red-600'
            )}>
                {changeType === 'increase' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span className="ml-1">{change}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
