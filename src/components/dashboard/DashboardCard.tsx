type DashboardCardProps = {
  children: React.ReactNode;
};

export default function DashboardCard({
  children,
}: DashboardCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      {children}
    </div>
  );
}