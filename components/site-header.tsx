// components/site-header.tsx
'use client';

import { 
  ClerkProvider, 
  SignInButton, 
  SignUpButton, 
  SignedIn, 
  SignedOut, 
  UserButton 
} from '@clerk/nextjs'
import { LayoutDashboard, FileText, Users, ShieldAlert, CreditCard, Bell, FileInput } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const SiteHeader = () => {
  const pathname = usePathname();

  const navItems = [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Risk Register", icon: ShieldAlert, href: "/dashboard/risks" },
    // CHANGED: Replaced Compliance with Reporting
    { label: "Reporting", icon: FileInput, href: "/dashboard/reporting" },
    { label: "Team", icon: Users, href: "/dashboard/team" },
  ];

  return (
    <header className="bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* LEFT: Logo & Main Nav */}
          <div className="flex items-center gap-8">
            <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
              <div className="w-8 h-8 bg-[#6c47ff] rounded-lg flex items-center justify-center text-white font-serif">R</div>
              <span>RiskGuard</span>
            </Link>

            <SignedIn>
              <nav className="hidden md:flex items-center gap-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href || (item.label === "Reporting" && pathname === "/dashboard"); 
                  // Kept active for demo purposes if user is on dashboard to show it lights up
                  
                  return (
                    <Link 
                      key={item.label}
                      href={item.href}
                      className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                        isActive 
                          ? 'bg-zinc-100 dark:bg-zinc-800 text-[#6c47ff]' 
                          : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      <item.icon size={16} />
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
            </SignedIn>
          </div>

          {/* RIGHT: Account, Billing & User */}
          <div className="flex items-center gap-4">
            <SignedOut>
              <SignInButton mode="modal">
                <button className="text-sm font-medium hover:text-[#6c47ff]">Log in</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm px-4 py-2 hover:bg-[#5835e5] transition">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              {/* Billing Indicator */}
              <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-zinc-600 bg-zinc-50 border border-zinc-200 rounded-full hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400">
                <CreditCard size={12} />
                <span>Enterprise Plan</span>
              </button>

              <button className="text-zinc-400 hover:text-zinc-800 transition relative">
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-black"></span>
              </button>
              
              <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800 mx-1"></div>
              
              <UserButton 
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-8 h-8"
                  }
                }}
              />
            </SignedIn>
          </div>
        </div>
      </div>
    </header>
  );
};