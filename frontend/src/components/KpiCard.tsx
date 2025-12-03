interface KpiCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: string;
}

export default function KpiCard({ title, value, icon, trend }: KpiCardProps) {
  return (
    <div className="bg-panel backdrop-blur border border-stroke rounded-lg-card p-6 glow-hover">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-muted">{title}</h3>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-heading font-bold text-text">{value}</p>
        {trend && (
          <span className="text-sm text-muted">{trend}</span>
        )}
      </div>
    </div>
  );
}

