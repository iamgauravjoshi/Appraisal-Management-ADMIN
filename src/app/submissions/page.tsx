import React from 'react';
import AppLayout from '@/components/AppLayout';
import SubmissionsClient from './components/SubmissionsClient';

export const metadata = {
  title: 'Submissions & Reviews | PN Appraisal',
  description: 'Monitor employee and manager appraisal submissions',
};

export default function SubmissionsPage() {
  return (
    <AppLayout>
      <div className="pn-appraisal__page">
        <SubmissionsClient />
      </div>
    </AppLayout>
  );
}
