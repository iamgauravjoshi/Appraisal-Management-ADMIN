import AppLayout from '@/components/AppLayout';
import CycleManagementClient from './components/CycleManagementClient';

export default function AppraisalCycleManagementPage() {
  return (
    <AppLayout breadcrumb={[{ label: 'Management' }, { label: 'Appraisal Cycles' }]}>
      <main className="pn-appraisal__page">
        <CycleManagementClient />
      </main>
    </AppLayout>
  );
}