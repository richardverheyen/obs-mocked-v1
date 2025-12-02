// app/dashboard/page.tsx
'use client';

import { useUser } from '@clerk/nextjs';
import { useState } from 'react';
import { Download } from 'lucide-react';
import { 
  OrgSummaryWidget, 
  RisksListWidget, 
  CalendarWidget, 
  ResourcesWidget, 
  NewsWidget,
  RiskContextWidget,
  IntegrationsWidget,
  PaymentRiskWidget,
  RegulatoryReportCreator,
  StripeReportingMonitor,
  RecentReportsWidget
} from '@/components/dashboard-widgets';

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const [demoRole, setDemoRole] = useState<'admin' | 'owner'>('admin');

  if (!isLoaded || !user) {
    return <div className="p-10 flex items-center justify-center min-h-screen">Loading dashboard...</div>;
  }

  return (
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        
        {/* Header Actions & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {demoRole === 'admin' ? 'Executive Overview' : 'My Workspace'}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 mt-1">
              Welcome back, {user.firstName}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
             {/* Role Toggle */}
             <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 p-1 rounded-lg border border-zinc-200 shadow-sm">
              <button 
                onClick={() => setDemoRole('admin')}
                className={`px-3 py-1.5 text-xs font-bold uppercase rounded-md transition ${demoRole === 'admin' ? 'bg-zinc-900 text-white' : 'hover:bg-zinc-100 text-zinc-500'}`}
              >
                Admin
              </button>
              <button 
                onClick={() => setDemoRole('owner')}
                className={`px-3 py-1.5 text-xs font-bold uppercase rounded-md transition ${demoRole === 'owner' ? 'bg-zinc-900 text-white' : 'hover:bg-zinc-100 text-zinc-500'}`}
              >
                Owner
              </button>
            </div>
          </div>
        </div>

        {/* 2. Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* LEFT COLUMN (Main Content) */}
          <div className="md:col-span-8 space-y-6">
            
            {/* Context / Org Summary */}
            {demoRole === 'owner' ? <RiskContextWidget /> : <OrgSummaryWidget />}

            {/* NEW: Report Creator (Always Visible or mostly for Owner/Compliance Officer, but good for demo) */}
            <RegulatoryReportCreator />

            {/* Risk List */}
            <RisksListWidget />

            {/* Integrations (Admin) vs Payment Data (Owner) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {demoRole === 'admin' ? (
                 <>
                    {/* NEW: Replaced IntegrationsWidget with StripeReportingMonitor for Admin to see the automation value */}
                   <StripeReportingMonitor />
                   
                   <div className="bg-gradient-to-br from-[#6c47ff] to-purple-900 rounded-xl p-6 text-white flex flex-col justify-center items-start">
                      <h3 className="font-bold text-lg mb-2">Connect HRIS</h3>
                      <p className="text-sm text-purple-100 mb-4">Sync staff details automatically to assign risk owners.</p>
                      <button className="bg-white text-purple-900 px-4 py-2 rounded-lg text-sm font-bold">Browse Apps</button>
                   </div>
                 </>
               ) : (
                 <PaymentRiskWidget />
               )}
            </div>
          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="md:col-span-4 space-y-6">
            <CalendarWidget />
            {/* NEW: Added Recent Reports to Sidebar */}
            <RecentReportsWidget />
            <NewsWidget />
            <ResourcesWidget />
          </div>

        </div>
      </div>
  );
}