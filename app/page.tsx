'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { 
  ShieldCheck, 
  FileText, 
  Search, 
  Zap, 
  ChevronRight, 
  Lock, 
  BookOpen, 
  Scale, 
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';

// Dynamic import for the PDF viewer to avoid SSR issues
const PDFViewerInteractive = dynamic(() => import('./PDFViewerInteractive'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex flex-col items-center justify-center bg-zinc-100/50 dark:bg-zinc-800/50 rounded-lg border border-zinc-200 dark:border-zinc-700 animate-pulse">
      <div className="h-12 w-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin mb-4"></div>
      <p className="text-zinc-500 font-medium">Loading Legislative Framework...</p>
    </div>
  )
});

export default function RiskGuardHome() {
  const [activeDoc, setActiveDoc] = useState<'act' | 'rules'>('act');

  const documents = {
    act: {
      id: 'act',
      title: "AML/CTF Act 2006",
      subtitle: "Australian Primary Legislation",
      url: "/C2025C00235.pdf", 
      description: "The primary legislation governing Anti-Money Laundering and Counter-Terrorism Financing in Australia."
    },
    rules: {
      id: 'rules',
      title: "AML/CTF Rules 2007 (No. 1)",
      subtitle: "Operational Instruments",
      url: "/F2024C01198.pdf", 
      description: "Detailed operational rules and instruments providing specific compliance requirements."
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
            
            {/* LHS: Value Prop */}
            <div className="flex flex-col justify-center h-full pt-4 lg:pt-12 z-10">
              <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 rounded-full px-3 py-1 mb-6 w-fit">
                <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
                <span className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wide">
                  AUSTRAC Compliance Solved
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-6 leading-[1.1]">
                Master your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  AML/CTF Obligations
                </span>
              </h1>
              
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-lg leading-relaxed">
                Risk Guard combines deep legislative expertise with advanced AI to help you navigate the 
                <em> Anti-Money Laundering and Counter-Terrorism Financing Act 2006</em> with absolute confidence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center justify-center h-12 px-6 font-medium text-white bg-zinc-900 dark:bg-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-lg shadow-blue-900/5">
                  Start Risk Assessment
                  <ChevronRight className="ml-2 h-4 w-4" />
                </button>
                <button className="inline-flex items-center justify-center h-12 px-6 font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Explore Legislation
                </button>
              </div>

              <div className="mt-10 flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Up-to-date Legislation</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>AI-Powered Search</span>
                </div>
              </div>
            </div>

            {/* RHS: Interactive PDF Viewer */}
            <div className="relative z-20 w-full h-[600px] lg:h-[750px] flex flex-col">
              {/* Decorative Blur */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-20 dark:opacity-40"></div>
              
              <div className="relative flex flex-col h-full bg-white dark:bg-zinc-900 rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                {/* Viewer Header / Tabs */}
                <div className="flex border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
                  <button
                    onClick={() => setActiveDoc('act')}
                    className={`flex-1 py-4 px-4 text-sm font-medium text-center transition-all border-r border-zinc-200 dark:border-zinc-800 relative ${
                      activeDoc === 'act' 
                        ? 'text-blue-600 dark:text-blue-400 bg-white dark:bg-zinc-900' 
                        : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Scale className="h-4 w-4" />
                      AML/CTF Act 2006
                    </span>
                    {activeDoc === 'act' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveDoc('rules')}
                    className={`flex-1 py-4 px-4 text-sm font-medium text-center transition-all relative ${
                      activeDoc === 'rules' 
                        ? 'text-blue-600 dark:text-blue-400 bg-white dark:bg-zinc-900' 
                        : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      <FileText className="h-4 w-4" />
                      AML/CTF Rules 2007
                    </span>
                    {activeDoc === 'rules' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                    )}
                  </button>
                </div>

                {/* Viewer Content */}
                <div className="flex-1 relative bg-zinc-100 dark:bg-zinc-800 overflow-hidden group">
                  <div className="absolute top-4 left-4 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 p-3 rounded-lg shadow-lg max-w-xs transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none lg:pointer-events-auto">
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm mb-1">
                      {documents[activeDoc].title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {documents[activeDoc].description}
                    </p>
                  </div>
                  
                  {/* The Actual PDF Viewer Component */}
                  <div className="h-full w-full overflow-hidden"> 
                    <PDFViewerInteractive fileUrl={documents[activeDoc].url} />
                  </div>

                  {/* AI Assistant Overlay Mockup */}
                  <div className="absolute bottom-4 right-4 z-10">
                    <button className="flex items-center gap-2 bg-zinc-900 dark:bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:scale-105 transition-transform">
                      <Zap className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">Ask Risk Guard AI</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="py-24 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl mb-4">
              Comprehensive Risk Management
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              We don't just provide software; we provide expertise embedded in code. 
              Our platform ensures you stay compliant with the ever-changing landscape of financial crime legislation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white dark:bg-zinc-950 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                Automated Verification
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Instantly verify customer identities against global watchlists and PEP registers, ensuring your Know Your Customer (KYC) processes are bulletproof.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-zinc-950 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6">
                <Search className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                Intelligent Monitoring
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Real-time transaction monitoring powered by AI that adapts to new typologies of money laundering and terrorism financing.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-zinc-950 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center mb-6">
                <Lock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                Regulatory Reporting
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Seamlessly generate and submit Threshold Transaction Reports (TTRs) and International Funds Transfer Instructions (IFTIs) to AUSTRAC.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- LEGISLATIVE EXPERTISE SECTION --- */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl bg-zinc-900 p-8 sm:p-12 overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
                <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-64 h-64 bg-cyan-600 rounded-full blur-3xl opacity-20"></div>
                
                <h3 className="relative text-2xl font-bold text-white mb-6">
                  "The complexity of the 2006 Act and 2007 Rules requires more than a checklist. It requires intelligent interpretation."
                </h3>
                
                <div className="relative space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 border border-zinc-700">
                      <span className="text-xs font-bold text-white">01</span>
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Deep Linking</h4>
                      <p className="text-zinc-400 text-sm mt-1">Our AI connects your business logic directly to specific sections of the Act.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 border border-zinc-700">
                      <span className="text-xs font-bold text-white">02</span>
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Real-time Updates</h4>
                      <p className="text-zinc-400 text-sm mt-1">Legislative amendments are automatically reflected in your compliance workflows.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
                Built on the Foundation of Australian Law
              </h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
                Unlike generic compliance tools, Risk Guard is built specifically for the Australian regulatory environment. We embed the 
                <span className="font-semibold text-zinc-900 dark:text-zinc-200"> Anti-Money Laundering and Counter-Terrorism Financing Act 2006 </span>
                and the
                <span className="font-semibold text-zinc-900 dark:text-zinc-200"> Rules Instrument 2007 </span>
                directly into our core logic.
              </p>
              <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-amber-500" aria-hidden="true" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-amber-700 dark:text-amber-200">
                      Non-compliance with AUSTRAC obligations can result in significant civil penalties. Risk Guard helps you stay ahead of the curve.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 bg-blue-600 dark:bg-blue-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to secure your organisation?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of Australian businesses using Risk Guard to manage their AML/CTF obligations effectively.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition-colors shadow-xl">
              Get Started Now
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-colors">
              Schedule a Demo
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}