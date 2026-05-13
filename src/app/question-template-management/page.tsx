import AppLayout from '@/components/AppLayout';
import TemplateManagementClient from './components/TemplateManagementClient';

export default function QuestionTemplateManagementPage() {
  return (
    <AppLayout breadcrumb={[{ label: 'Management' }, { label: 'Templates & Questions' }]}>
      <main className="pn-appraisal__page">
        <TemplateManagementClient />
      </main>
    </AppLayout>
  );
}