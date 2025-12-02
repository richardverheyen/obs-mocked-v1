import React from 'react';
import { 
  ArrowRight, ArrowRightLeft, BookOpen, Edit, 
  CheckCircle, ChevronDown, Building2, Scale, 
  ExternalLink, CreditCard, Plug, Activity, Download,
  FilePlus, FileInput, ShieldAlert, Send, RefreshCw, Eye
} from 'lucide-react';
import { MOCK_DATA } from '@/lib/mock-data';

// --- Helper Functions ---
const getMonthName = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleString('default', { month: 'short' });
};

const Card = ({ children, className = "", title, headerAction, footerAction }: any) => (
  <div className={`bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl flex flex-col shadow-sm ${className}`}>
    <div className="p-5 flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800/50">
      <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100">{title}</h3>
      {headerAction}
    </div>
    <div className="p-5 flex-1">
      {children}
    </div>
    {footerAction && (
      <div className="p-3 border-t border-zinc-100 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/50 rounded-b-xl">
        {footerAction}
      </div>
    )}
  </div>
);

// --- WIDGETS ---

// NEW: Report Creation Widget
export const RegulatoryReportCreator = () => (
    <Card title="Submit Regulatory Report">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
             {/* SMR - Highlighted as Primary */}
             <button className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-[#6c47ff] bg-[#6c47ff]/5 hover:bg-[#6c47ff]/10 transition group text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#6c47ff] flex items-center justify-center text-white shadow-md group-hover:scale-110 transition">
                    <ShieldAlert size={20} />
                </div>
                <div>
                    <span className="block font-bold text-[#6c47ff]">Suspicious Matter (SMR)</span>
                    <span className="text-xs text-zinc-500">Manual Entry Required</span>
                </div>
             </button>

             {/* TTR */}
             <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-zinc-200 hover:border-zinc-400 bg-white hover:bg-zinc-50 transition group text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:scale-110 transition">
                    <FilePlus size={20} />
                </div>
                <div>
                    <span className="block font-bold text-zinc-900">Threshold (TTR)</span>
                    <span className="text-xs text-zinc-500">Auto + Manual</span>
                </div>
             </button>

             {/* IFTI */}
             <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-zinc-200 hover:border-zinc-400 bg-white hover:bg-zinc-50 transition group text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:scale-110 transition">
                    <ArrowRightLeft size={20} />
                </div>
                <div>
                    <span className="block font-bold text-zinc-900">IFTI-E / DRA</span>
                    <span className="text-xs text-zinc-500">Auto + Manual</span>
                </div>
             </button>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 text-xs rounded-lg flex gap-2">
            <div className="min-w-4 pt-0.5"><CheckCircle size={14} /></div>
            <p><strong>Tip:</strong> Ensure you do not use abbreviations or dummy data (e.g. "N/A") in name fields.</p>
        </div>
    </Card>
);

// NEW: Stripe Integration Reporting Monitor
export const StripeReportingMonitor = () => {
    const stats = MOCK_DATA.autoReportingStats.stripe;

    return (
        <Card title="Auto-Reporting Monitor" headerAction={<div className="flex items-center gap-1 text-xs text-zinc-500"><Plug size={12}/> Stripe Integration</div>}>
            <div className="flex items-center justify-between gap-4 mb-6">
                
                {/* Stripe Side */}
                <div className="text-center">
                    <div className="w-12 h-12 mx-auto bg-[#635BFF] rounded-lg flex items-center justify-center text-white font-bold text-xl mb-2">S</div>
                    <p className="text-xs font-bold text-zinc-700">Stripe Data</p>
                </div>

                {/* Animated Flow Line */}
                <div className="flex-1 flex flex-col items-center">
                    <div className="w-full h-1 bg-zinc-100 rounded-full overflow-hidden relative">
                         <div className="absolute inset-0 bg-green-500 w-1/2 animate-pulse rounded-full opacity-50"></div>
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-[10px] font-mono text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                        <RefreshCw size={10} className="animate-spin" />
                        Syncing: {stats.lastBatch}
                    </div>
                </div>

                {/* AUSTRAC Side */}
                <div className="text-center">
                    <div className="w-12 h-12 mx-auto bg-zinc-800 rounded-lg flex items-center justify-center text-white font-serif font-bold text-sm mb-2">GOV</div>
                    <p className="text-xs font-bold text-zinc-700">AUSTRAC</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="p-3 border border-zinc-100 rounded-lg bg-zinc-50">
                    <p className="text-xs text-zinc-500 mb-1">TTRs Submitted</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-zinc-900">{stats.ttrCount.toLocaleString()}</span>
                        <span className="text-[10px] text-green-600">Auto</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-1">Vol: ${(stats.ttrVolume/1000000).toFixed(1)}M</p>
                </div>
                <div className="p-3 border border-zinc-100 rounded-lg bg-zinc-50">
                    <p className="text-xs text-zinc-500 mb-1">IFTIs Submitted</p>
                     <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-zinc-900">{stats.iftiCount.toLocaleString()}</span>
                        <span className="text-[10px] text-green-600">Auto</span>
                    </div>
                     <p className="text-[10px] text-zinc-400 mt-1">Vol: ${(stats.iftiVolume/1000000).toFixed(1)}M</p>
                </div>
            </div>
            
             <div className="mt-4 pt-3 border-t border-zinc-100 flex justify-between items-center text-xs">
                <span className="text-zinc-500">Status: <span className="text-green-600 font-bold">Active</span></span>
                <button className="text-[#6c47ff] font-medium hover:underline flex items-center gap-1">
                    View Transmission Logs <ArrowRight size={12} />
                </button>
            </div>
        </Card>
    );
};

// NEW: Recent Reports List
export const RecentReportsWidget = () => (
    <Card 
        title="Recent Filings" 
        footerAction={
            <button className="w-full text-xs font-medium text-zinc-500 hover:text-zinc-900 flex items-center justify-center gap-1">
                View All Reports <ChevronDown size={14} />
            </button>
        }
    >
        <div className="space-y-3">
            {MOCK_DATA.submittedReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-2 hover:bg-zinc-50 rounded-lg transition group cursor-pointer">
                    <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            report.type === 'SMR' ? 'bg-red-100 text-red-700' : 
                            report.auto ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                            {report.type.split('-')[0]}
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-zinc-900">{report.id}</p>
                            <p className="text-xs text-zinc-500">{report.description}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                            report.status === 'Submitted' || report.status === 'Auto-Sent' ? 'bg-zinc-100 text-zinc-600' : 'bg-amber-100 text-amber-700'
                        }`}>
                            {report.status}
                        </span>
                        <p className="text-[10px] text-zinc-400 mt-0.5">{report.date}</p>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

// ... (Rest of existing widgets: IntegrationsWidget, PaymentRiskWidget, CalendarWidget, etc. remain unchanged)

export const IntegrationsWidget = () => (
  <Card title="Active Integrations">
    <div className="space-y-4">
      {MOCK_DATA.integrations.map((app) => (
        <div key={app.name} className="flex items-center justify-between group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-bold text-zinc-600">
              {app.icon}
            </div>
            <div>
              <p className="text-sm font-semibold">{app.name}</p>
              <p className="text-xs text-zinc-500">{app.type}</p>
            </div>
          </div>
          <div className="text-right">
             <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
               {app.status}
             </span>
             <p className="text-[10px] text-zinc-400 mt-1">Sync: {app.lastSync}</p>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

export const PaymentRiskWidget = () => {
  const data = MOCK_DATA.paymentRiskTrends;
  const width = 100;
  const height = 50;
  
  const maxVal = Math.max(
    ...data.map(d => d.yourVolume), 
    ...data.map(d => d.industryAvg)
  ) * 1.1;

  const getPoints = (key: 'yourVolume' | 'industryAvg') => {
    return data.map((d, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((d[key] / maxVal) * height);
      return `${x},${y}`;
    }).join(' ');
  };

  return (
    <Card 
      title="Payment Volume Trends" 
      headerAction={<div className="flex items-center gap-1 text-xs text-zinc-500"><Plug size={12}/> Stripe</div>}
    >
      <div className="h-40 w-full relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible" preserveAspectRatio="none">
           <line x1="0" y1="0" x2="100" y2="0" stroke="#eee" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
           <line x1="0" y1="25" x2="100" y2="25" stroke="#eee" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
           <line x1="0" y1="50" x2="100" y2="50" stroke="#eee" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />

           <polyline 
              points={getPoints('industryAvg')} 
              fill="none" 
              stroke="#cbd5e1" 
              strokeWidth="2" 
              vectorEffect="non-scaling-stroke"
              strokeDasharray="4"
           />

           <polyline 
              points={getPoints('yourVolume')} 
              fill="none" 
              stroke="#6c47ff" 
              strokeWidth="3" 
              vectorEffect="non-scaling-stroke"
           />
           
           {data.map((d, i) => {
             const x = (i / (data.length - 1)) * width;
             const y = height - ((d.yourVolume / maxVal) * height);
             return (
               <circle key={i} cx={x} cy={y} r="2" fill="white" stroke="#6c47ff" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
             )
           })}
        </svg>

        <div className="flex justify-between mt-2 text-[10px] text-zinc-400 font-medium">
          {data.map(d => <span key={d.month}>{d.month}</span>)}
        </div>
      </div>

      <div className="flex justify-center items-center gap-6 mt-4 text-xs">
         <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-[#6c47ff]"></div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Your Volume</span>
         </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-zinc-300 border-t border-zinc-300 border-dashed"></div>
            <span className="text-zinc-500">Industry Avg</span>
         </div>
      </div>
    </Card>
  );
};

export const CalendarWidget = () => (
  <Card 
    title="Obligation Calendar"
    footerAction={
      <button className="w-full text-xs font-medium text-zinc-500 hover:text-zinc-900 flex items-center justify-center gap-1">
        Show More Events <ChevronDown size={14} />
      </button>
    }
  >
    <div className="space-y-4">
      {MOCK_DATA.calendar.map((item) => {
        const month = getMonthName(item.date);
        const day = item.date.split('-')[2];
        const isAnnualReport = item.title.includes("Annual Compliance Report Due");

        return (
          <div key={item.id} className={`flex gap-4 items-start ${isAnnualReport ? 'bg-amber-50 dark:bg-amber-900/20 -mx-2 p-2 rounded-lg border border-amber-100 dark:border-amber-900/50' : ''}`}>
            <div className="flex flex-col items-center min-w-[50px] bg-zinc-50 dark:bg-zinc-800 rounded p-1">
              <span className="text-xs font-bold uppercase text-red-500">{month}</span>
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{day}</span>
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 line-clamp-1">
                {item.title}
              </p>
              <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                 <CheckCircle size={12} /> {item.owner}
                 {item.isPriority && <span className="ml-2 text-[10px] font-bold text-red-600 bg-red-100 px-1.5 rounded">HIGH</span>}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  </Card>
);

export const NewsWidget = () => (
  <Card 
    title="Industry Context" 
    footerAction={
      <button className="w-full text-xs font-medium text-zinc-500 hover:text-zinc-900 flex items-center justify-center gap-1">
        Load More Articles <ChevronDown size={14} />
      </button>
    }
  >
    <div className="flex flex-wrap gap-2 mb-4">
      {['All', 'NFP', 'Money Laundering', 'AUSTRAC', 'ASIC'].map(tag => (
        <span key={tag} className="text-[10px] px-2 py-1 rounded-full border border-zinc-200 hover:border-zinc-400 cursor-pointer transition">
          {tag}
        </span>
      ))}
    </div>
    <div className="space-y-5">
      {MOCK_DATA.news.slice(0, 5).map((news, idx) => (
        <div key={idx} className="group cursor-pointer border-b border-zinc-100 last:border-0 pb-4 last:pb-0">
          <div className="flex gap-3">
            <div className={`w-12 h-12 rounded-lg flex-shrink-0 ${news.imageColor} flex items-center justify-center`}>
               <Activity className="text-black/10" size={20} />
            </div>
            <div className="flex flex-col justify-start">
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-snug group-hover:text-[#6c47ff] transition line-clamp-2">
                {news.title}
              </h4>
              <div className="flex items-center gap-2 mt-1">
                 <span className="text-[10px] text-zinc-400">{news.publisher} &bull; {news.time}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

export const OrgSummaryWidget = () => {
  const sortedEntities = [...MOCK_DATA.legalEntities].sort((a, b) => b.riskScore - a.riskScore);

  return (
    <Card 
      title="Organisation Summary" 
      className="col-span-full xl:col-span-2"
      headerAction={
         <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 hover:bg-zinc-100 shadow-sm transition">
            <Download size={14} />
            <span>Summary PDF</span>
         </button>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* LEFT COL: Metrics & Profile */}
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg flex-1">
              <p className="text-xs text-zinc-500 uppercase font-semibold">Legal Entities</p>
              <p className="text-2xl font-bold">{MOCK_DATA.orgSummary.legalEntitiesCount}</p>
            </div>
            <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg flex-1">
              <p className="text-xs text-zinc-500 uppercase font-semibold">Total Risks</p>
              <p className="text-2xl font-bold">{MOCK_DATA.orgSummary.totalRisks}</p>
            </div>
          </div>

          <div>
             <h4 className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Risk Profile Breakdown</h4>
             <div className="space-y-3">
               {MOCK_DATA.orgSummary.riskProfile.map((p) => (
                 <div key={p.category} className="flex items-center justify-between text-sm">
                   <span className="text-zinc-600 dark:text-zinc-400">{p.category}</span>
                   <div className="flex items-center gap-2">
                     <span className="font-mono font-medium">{p.count}</span>
                     <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                       p.status === 'Critical' ? 'bg-red-100 text-red-700 border-red-200' :
                       p.status === 'High' ? 'bg-orange-100 text-orange-700 border-orange-200' :
                       p.status === 'Medium' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                       'bg-green-100 text-green-700 border-green-200'
                     }`}>{p.status}</span>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* RIGHT COL: Legal Entities List */}
        <div className="border-l border-zinc-100 dark:border-zinc-800 pl-0 md:pl-8">
           <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
             Highest Risk Entities
             <span className="text-xs font-normal text-zinc-400">(Sorted by Risk Score)</span>
           </h4>
           <div className="space-y-3">
             {sortedEntities.slice(0, 3).map((entity) => (
               <div key={entity.id} className="group p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-zinc-400 transition cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium text-sm">{entity.name}</span>
                    <span className="text-xs font-bold bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">Score: {entity.riskScore}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-zinc-500">
                    <span>{entity.activeRisks} Active Risks</span>
                    <span className="group-hover:text-blue-600">Owner: {entity.owner}</span>
                  </div>
                  <div className="mt-2 w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-400 to-red-500" style={{ width: `${entity.riskScore}%` }} />
                  </div>
               </div>
             ))}
             <button className="w-full py-2 text-xs font-medium text-zinc-500 hover:text-zinc-800 bg-zinc-50 hover:bg-zinc-100 rounded-lg transition flex items-center justify-center gap-1">
               Show All Entities <ChevronDown size={14} />
             </button>
           </div>
        </div>
      </div>
    </Card>
  );
};

export const RiskContextWidget = () => (
  <div className="col-span-full bg-gradient-to-r from-[#6c47ff] to-purple-800 rounded-xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
    <div>
       <div className="flex items-center gap-2 text-purple-200 text-sm mb-1">
         <Building2 size={16} />
         <span>Context Dashboard</span>
       </div>
       <h2 className="text-xl font-bold">
         You manage <span className="underline decoration-purple-400 underline-offset-4">{MOCK_DATA.currentUser.assignedRiskCount} Risks</span> in <span className="underline decoration-purple-400 underline-offset-4">{MOCK_DATA.currentUser.assignedEntity}</span>
       </h2>
       <p className="text-sm text-purple-100 opacity-90 mt-1">
         Organisation: {MOCK_DATA.orgSummary.name}
       </p>
    </div>
    <div className="flex -space-x-3">
      <div className="w-10 h-10 rounded-full bg-yellow-400 border-2 border-[#6c47ff] flex items-center justify-center text-xs font-bold text-black">JD</div>
      <div className="w-10 h-10 rounded-full bg-green-400 border-2 border-[#6c47ff] flex items-center justify-center text-xs font-bold text-black">AB</div>
      <div className="w-10 h-10 rounded-full bg-white border-2 border-[#6c47ff] flex items-center justify-center text-xs font-bold text-[#6c47ff]">+4</div>
    </div>
  </div>
);

export const RisksListWidget = () => (
  <Card title="Your Risks" className="col-span-full lg:col-span-2">
    <div className="space-y-4">
      {MOCK_DATA.risks.map((risk) => (
        <div key={risk.id} className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 transition hover:shadow-md bg-white dark:bg-black">
           <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
              <div>
                 <div className="flex items-center gap-2 mb-1">
                    <span className={`w-2 h-2 rounded-full ${risk.status === 'Critical' ? 'bg-red-500' : risk.status === 'High' ? 'bg-orange-500' : 'bg-yellow-500'}`} />
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">{risk.title}</h4>
                 </div>
                 <p className="text-xs text-zinc-500">Entity: {risk.entity}</p>
                 <p className="text-xs text-red-600 mt-1 font-medium">Due in {risk.dueDate}</p>
              </div>
              
              {/* Inline Actions */}
              <div className="flex items-start gap-2">
                 <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-xs font-medium transition">
                    <ArrowRightLeft size={14} /> Transfer
                 </button>
                 <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-xs font-medium transition">
                    <BookOpen size={14} /> Training
                 </button>
                 <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#6c47ff] hover:bg-[#5835e5] text-white text-xs font-medium transition">
                    <Edit size={14} /> Update
                 </button>
                 {/* UPDATED: Added Individual PDF Button */}
                 <button className="flex items-center justify-center w-8 h-8 rounded-md bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 transition" title="Download PDF">
                    <Download size={14} />
                 </button>
              </div>
           </div>
        </div>
      ))}
    </div>
  </Card>
);

export const ResourcesWidget = () => (
  <Card title="Legislation & Resources">
    <ul className="space-y-3">
      {MOCK_DATA.resources.map((res, idx) => (
        <li key={idx} className="group flex items-start gap-3 p-2 rounded hover:bg-zinc-50 dark:hover:bg-zinc-800 transition cursor-pointer">
          <div className="mt-1 text-zinc-400 group-hover:text-[#6c47ff]">
             <Scale size={18} />
          </div>
          <div>
             <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-tight group-hover:underline">{res.name}</p>
             <span className="text-[10px] uppercase text-zinc-400 font-bold">{res.type}</span>
          </div>
        </li>
      ))}
    </ul>
  </Card>
);