"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/app/dashboard/layout";
import {
  LayoutDashboard,
  Building2,
  Users,
  Send,
  MessageSquare,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  Crown,
  Zap,
  X,
  Search,
  Phone,
  Mail,
  Inbox,
} from "lucide-react";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Leads", href: "/dashboard/leads", icon: Search },
  { label: "Campaigns", href: "/dashboard/campaigns", icon: Mail },
  { label: "AI Calls", href: "/dashboard/calls", icon: Phone },
  { label: "Deals", href: "/dashboard/deals", icon: Building2 },
  { label: "Buyers", href: "/dashboard/buyers", icon: Users },
  { label: "Distributions", href: "/dashboard/distributions", icon: Send },
  { label: "Conversations", href: "/dashboard/conversations", icon: Inbox },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
];

const bottomItems = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help", href: "/dashboard/help", icon: HelpCircle },
];

// Mock data for sidebar
const planInfo = {
  name: "Pro",
  distributionsUsed: 847,
  distributionsTotal: 2000,
};

interface SidebarProps {
  onMobileClose?: () => void;
  isMobile?: boolean;
}

export function Sidebar({ onMobileClose, isMobile }: SidebarProps) {
  const pathname = usePathname();
  const { collapsed, setCollapsed } = useSidebar();

  const handleNavClick = () => {
    if (isMobile && onMobileClose) {
      onMobileClose();
    }
  };

  return (
    <motion.aside
      className={cn(
        "fixed left-0 top-0 bottom-0 z-50 flex flex-col",
        "bg-zinc-950/95 backdrop-blur-xl border-r border-zinc-800/50",
        "transition-[width] duration-300 ease-out"
      )}
      animate={{ width: isMobile ? 280 : collapsed ? 72 : 260 }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-zinc-800/50">
        <Link href="/" className="flex items-center gap-3" onClick={handleNavClick}>
          <div className="w-9 h-9 flex-shrink-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <AnimatePresence>
            {(!collapsed || isMobile) && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-xl font-bold text-white whitespace-nowrap"
              >
                DispoFlow
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
        {isMobile && (
          <button
            onClick={onMobileClose}
            className="p-2 rounded-lg hover:bg-zinc-800/50 transition-colors"
          >
            <X className="w-5 h-5 text-zinc-400" />
          </button>
        )}
      </div>

      {/* Main Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          return (
            <Link key={item.href} href={item.href} onClick={handleNavClick}>
              <motion.div
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive
                    ? "text-white"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                )}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-lg"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon
                  className={cn(
                    "w-5 h-5 relative z-10 flex-shrink-0",
                    isActive && "text-white"
                  )}
                />
                <AnimatePresence>
                  {(!collapsed || isMobile) && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative z-10 whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Nav */}
      <div className="py-3 px-3 space-y-1 border-t border-zinc-800/50">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.href} href={item.href} onClick={handleNavClick}>
              <motion.div
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 transition-all duration-200",
                  isActive && "text-zinc-300 bg-zinc-800/50"
                )}
                whileHover={{ x: 2 }}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {(!collapsed || isMobile) && (
                  <span className="whitespace-nowrap">{item.label}</span>
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* Distributions & Plan */}
      <div className="px-3 py-3 border-t border-zinc-800/50">
        {!collapsed || isMobile ? (
          <div className="p-3 rounded-lg bg-zinc-800/50">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-medium text-white">
                  {planInfo.name} Plan
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-3 h-3 text-indigo-400" />
              <span className="text-xs text-zinc-400">Distributions</span>
            </div>
            <div className="w-full h-2 bg-zinc-700 rounded-full overflow-hidden mb-1">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                style={{
                  width: `${(planInfo.distributionsUsed / planInfo.distributionsTotal) * 100}%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-zinc-500">
              <span>{planInfo.distributionsUsed.toLocaleString()} used</span>
              <span>{planInfo.distributionsTotal.toLocaleString()} total</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <Crown className="w-4 h-4 text-amber-400" />
            <div className="w-6 h-1 bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full"
                style={{
                  width: `${(planInfo.distributionsUsed / planInfo.distributionsTotal) * 100}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Collapse Button - hidden on mobile */}
      {!isMobile && (
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 hover:border-zinc-600 transition-all"
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }}>
            <ChevronLeft className="w-3.5 h-3.5 text-zinc-400" />
          </motion.div>
        </button>
      )}
    </motion.aside>
  );
}
