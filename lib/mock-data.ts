// lib/mock-data.ts

export const MOCK_DATA = {
    currentUser: {
      assignedEntity: "Global Banking Corp (Retail)",
      assignedRiskCount: 3
    },
    orgSummary: {
      name: "Global Banking Corp",
      plan: "Enterprise",
      nextBillingDate: "Oct 1, 2025",
      totalRisks: 142,
      legalEntitiesCount: 5,
      riskProfile: [
        { category: "Governance", count: 12, status: "Low" },
        { category: "Compliance (AML/CTF)", count: 45, status: "Critical" },
        { category: "Operational", count: 28, status: "Medium" },
        { category: "Financial", count: 57, status: "High" }
      ],
      fines: {
        industryAvg: 1000000,
        orgTotal: 500000,
      }
    },
    integrations: [
      { name: "Stripe", type: "Payments", status: "Connected", lastSync: "10 mins ago", icon: "S" },
      { name: "Workday", type: "HRIS", status: "Connected", lastSync: "1 hour ago", icon: "W" },
      { name: "Slack", type: "Communication", status: "Connected", lastSync: "Live", icon: "#" },
    ],
    paymentRiskTrends: [
      { month: 'Jan', yourVolume: 4200000, industryAvg: 3000000 },
      { month: 'Feb', yourVolume: 4300000, industryAvg: 3050000 },
      { month: 'Mar', yourVolume: 4100000, industryAvg: 3100000 },
      { month: 'Apr', yourVolume: 4600000, industryAvg: 3150000 },
      { month: 'May', yourVolume: 4800000, industryAvg: 3200000 },
      { month: 'Jun', yourVolume: 5000000, industryAvg: 3250000 },
    ],
    // NEW: Reporting Statistics for Stripe Integration
    autoReportingStats: {
        stripe: {
            ttrCount: 1245,
            ttrVolume: 15400000,
            iftiCount: 890,
            iftiVolume: 8200000,
            lastBatch: "15 mins ago",
            status: "Active"
        }
    },
    // NEW: List of recent reports (Manual + Auto)
    submittedReports: [
        { id: "SMR-2024-001", type: "SMR", date: "2024-11-28", entity: "GBC Retail Banking", status: "Submitted", auto: false, description: "Suspicious structuring of deposits <$10k" },
        { id: "TTR-AUTO-882", type: "TTR", date: "2024-12-02", entity: "Stripe Connect", status: "Auto-Sent", auto: true, description: "Batch #882 - 45 Transactions" },
        { id: "IFTI-AUTO-991", type: "IFTI-E", date: "2024-12-02", entity: "Stripe Connect", status: "Auto-Sent", auto: true, description: "Batch #991 - 12 Outgoing Transfers" },
        { id: "TTR-MAN-003", type: "TTR", date: "2024-11-25", entity: "GBC Branch #402", status: "Draft", auto: false, description: "Large cash deposit - Casino winnings claimed" },
    ],
    legalEntities: [
      { id: 1, name: "GBC Retail Banking (AUS)", riskScore: 92, owner: "Sarah Jenkins", activeRisks: 45 },
      { id: 2, name: "GBC Wealth Management", riskScore: 65, owner: "Mike Ross", activeRisks: 12 },
      { id: 3, name: "GBC Insurance Ltd", riskScore: 40, owner: "Jessica Pearson", activeRisks: 8 },
    ],
    risks: [
      { 
        id: 1, 
        title: "Incomplete KYC Documentation", 
        entity: "GBC Retail Banking (AUS)",
        status: "Critical", 
        dueDate: "2 days"
      },
      { 
        id: 2, 
        title: "Transaction Monitoring Lag", 
        entity: "GBC Asia Pacific Holdings",
        status: "High", 
        dueDate: "5 days"
      },
    ],
    calendar: [
      { id: 0, date: "2025-10-31", title: "Annual Compliance Report Due", owner: "System Mandatory", isPriority: true },
      { id: 1, date: "2025-03-31", title: "AUSTRAC Annual Compliance Report", owner: "Sarah Jenkins", isPriority: true },
      { id: 2, date: "2024-11-15", title: "Board Risk Committee Meeting", owner: "Jessica Pearson", isPriority: false },
      { id: 3, date: "2024-11-20", title: "AML Program Independent Review", owner: "External Auditor", isPriority: false },
    ],
    resources: [
      { name: "AML/CTF Act 2006", type: "Legislation" },
      { name: "AML/CTF Rules Instrument 2007 (No. 1)", type: "Instrument" },
      { name: "AUSTRAC Compliance Guide 2024", type: "Guide" },
    ],
    news: [
      { 
        title: "Major Bank Fined $45m for AML Breaches", 
        publisher: "FinReg Daily", 
        time: "2 hours ago",
        imageColor: "bg-red-100",
        tags: ["Money Laundering", "AUSTRAC"]
      },
      { 
        title: "New Casino Regulations Passed", 
        publisher: "AFR", 
        time: "5 hours ago",
        imageColor: "bg-blue-100",
        tags: ["NFP", "Regulatory"]
      },
      { 
        title: "ASIC Releases New Cyber Guidelines", 
        publisher: "TechCrunch", 
        time: "1 day ago",
        imageColor: "bg-green-100",
        tags: ["Cyber", "Compliance"]
      },
      { 
        title: "Global Fraud Trends Report 2025", 
        publisher: "Reuters", 
        time: "1 day ago",
        imageColor: "bg-yellow-100",
        tags: ["Fraud", "Trends"]
      },
      { 
        title: "Crypto Assets: The New Regulatory Landscape", 
        publisher: "Bloomberg", 
        time: "2 days ago",
        imageColor: "bg-purple-100",
        tags: ["Crypto", "Digital Assets"]
      },
    ]
  };