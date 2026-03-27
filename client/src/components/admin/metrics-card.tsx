import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricsCardProps {
  title: string;
  value: number;
  growth: number;
  icon: React.ReactNode;
  colorClass: string;
}

export function MetricsCard({ title, value, growth, icon, colorClass }: MetricsCardProps) {
  const gradientMap: Record<string, string> = {
    "bg-gov-blue": "icon-gradient-blue",
    "bg-gov-green": "icon-gradient-green",
    "bg-gov-orange": "icon-gradient-orange",
    "bg-gov-amber": "icon-gradient-amber",
  };
  const gradient = gradientMap[colorClass] || "icon-gradient-blue";

  return (
    <div className="stat-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground mb-1">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value.toLocaleString()}</p>
        </div>
        <div className={`${gradient} text-white p-2.5 rounded-xl`}>
          {icon}
        </div>
      </div>
      <div className="flex items-center gap-1 mt-3">
        {growth >= 0 ? (
          <TrendingUp className="w-3.5 h-3.5 text-gov-green" />
        ) : (
          <TrendingDown className="w-3.5 h-3.5 text-gov-red" />
        )}
        <span className={`text-xs font-medium ${growth >= 0 ? 'text-gov-green' : 'text-gov-red'}`}>
          {growth >= 0 ? '+' : ''}{growth}%
        </span>
        <span className="text-xs text-muted-foreground">this month</span>
      </div>
    </div>
  );
}
