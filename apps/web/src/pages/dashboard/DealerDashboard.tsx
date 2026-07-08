import { DashboardShell } from '../../components/ui/DashboardShell';
import { InfoCard } from '../../components/ui/InfoCard';

export const DealerDashboard = () => (
  <DashboardShell title="Wholesale Portal" description="Dealer registration, wholesale pricing, bulk inquiry, and RFQ management with a professional B2B layout.">
    <div className="grid gap-6 md:grid-cols-3">
      <InfoCard title="Dealer Registration" text="Approved dealer records and onboarding status." />
      <InfoCard title="Wholesale Pricing" text="Tiered pricing visibility for bulk buyers." />
      <InfoCard title="RFQ Management" text="Bulk inquiry queue and response workflow." />
    </div>
    <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
      <div className="font-semibold text-ink">Dealer Workflow</div>
      <div className="mt-4 grid gap-4 md:grid-cols-4 text-sm text-slate-600">
        <div>Pending</div>
        <div>Approved</div>
        <div>Quoted</div>
        <div>Closed</div>
      </div>
    </div>
  </DashboardShell>
);
