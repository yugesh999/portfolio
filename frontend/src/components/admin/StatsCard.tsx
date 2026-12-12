type StatsCardProps = {
  label: string;
  value: number | string;
};

export default function StatsCard({ label, value }: StatsCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-sm text-muted sm:text-base">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {value}
      </p>
    </div>
  );
}