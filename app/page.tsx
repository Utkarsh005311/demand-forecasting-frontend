'use client';

import dynamic from 'next/dynamic';

const DashboardContent = dynamic(() => import('@/components/dashboard-content').then(mod => mod.DashboardContent), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-foreground">Loading...</div>
    </div>
  ),
});

export default function Page() {
  return <DashboardContent />;
}
