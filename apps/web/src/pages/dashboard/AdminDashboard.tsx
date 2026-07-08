import { DashboardShell } from '../../components/ui/DashboardShell';
import { InfoCard } from '../../components/ui/InfoCard';

export const AdminDashboard = () => (
  <DashboardShell title="Admin Dashboard" description="Analytics, products, categories, orders, certificates, customers, coupons, blogs, and appointments in a responsive control center.">
    <div className="grid gap-6 md:grid-cols-4">
      <InfoCard title="Revenue" text="Monthly revenue performance and KPIs." />
      <InfoCard title="Orders" text="Pending, processing, shipped, delivered, and cancelled." />
      <InfoCard title="Customers" text="Retail and wholesale account overview." />
      <InfoCard title="Products" text="Top sellers, inventory, and catalog health." />
    </div>
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
        <div className="font-semibold text-ink">Sales Reports</div>
        <div className="mt-4 h-64 rounded-[1.5rem] border border-border bg-ivory" />
      </div>
      <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
        <div className="font-semibold text-ink">Top Selling Products</div>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div>Certified Burmese Ruby</div>
          <div>Royal Blue Sapphire</div>
          <div>Fine Zambian Emerald</div>
        </div>
      </div>
    </div>
  </DashboardShell>
);
