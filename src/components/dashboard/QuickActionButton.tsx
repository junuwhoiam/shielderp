import { Link } from 'react-router-dom';
import type { QuickActionData } from '@/types';
import { cn } from '@/lib/utils';

type QuickActionButtonProps = {
  action: QuickActionData;
};

const QuickActionButton = ({ action }: QuickActionButtonProps) => {
  const { label, icon: Icon, url, bgColor } = action;

  return (
    <Link
      to={url}
      className={cn(
        "flex flex-col items-center justify-center text-center p-4 sm:p-6 rounded-xl text-white transition-transform duration-200 hover:scale-105 shadow-lg",
        bgColor
      )}
    >
      <Icon size={28} className="mb-2" />
      <span className="text-sm sm:text-base font-medium">{label}</span>
    </Link>
  );
};

export default QuickActionButton;
