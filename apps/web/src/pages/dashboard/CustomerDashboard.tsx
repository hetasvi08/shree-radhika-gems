import { DashboardShell } from '../../components/ui/DashboardShell';
import { InfoCard } from '../../components/ui/InfoCard';

export const CustomerDashboard = () => (
  <DashboardShell title="Customer Dashboard" description="Recent orders, wishlist, saved products, certificates, and profile management in a premium layout.">
    <div className="grid gap-6 md:grid-cols-3">
      <InfoCard title="Recent Orders" text="Track live order activity and invoices." />
      <InfoCard title="Wishlist" text="Saved gemstone products and inquiry shortlist." />
      <InfoCard title="Certificates" text="Download PDFs and view verification history." />
    </div>
    <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
      <div className="font-semibold text-ink">Profile Management</div>
      <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-slate-600">
        <div>Update profile</div>
        <div>Change password</div>
        <div>Address book</div>
      </div>
    </div>
  </DashboardShell>
);
