import AppLayout from '@/components/AppLayout';
import DashboardKPIs from './components/DashboardKPIs';
import DashboardCharts from './components/DashboardCharts';
import DashboardBottom from './components/DashboardBottom';

export default function AdminDashboardPage() {
  return (
    <AppLayout breadcrumb={[{ label: 'Dashboard' }]}>
      <main className="pn-appraisal__page">
        <div className="pn-appraisal__page-header">
          <div className="pn-appraisal__page-header-left">
            <h1 className="pn-appraisal__page-header-title">Admin Dashboard</h1>
            <p className="pn-appraisal__page-header-subtitle">
              Real-time overview of all appraisal cycles — last updated 12 May 2026, 04:53 IST
            </p>
          </div>
          <div className="pn-appraisal__page-header-actions">
            <button className="pn-appraisal__btn pn-appraisal__btn--secondary pn-appraisal__btn--sm">
              Export Report
            </button>
            <a href="/appraisal-cycle-management" className="pn-appraisal__btn pn-appraisal__btn--primary pn-appraisal__btn--sm">
              + New Cycle
            </a>
          </div>
        </div>

        <DashboardKPIs />
        <DashboardCharts />
        <DashboardBottom />
      </main>
    </AppLayout>
  );
}