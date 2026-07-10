"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Home,
  Send,
  BarChart3,
  Settings,
  ChevronLeft,
  Zap,
  HelpCircle,
  Plus,
  TrendingUp,
  Search,
  Sparkles,
  ChevronRight,
  MessageSquare,
  Menu,
  X,
  FileText,
  Megaphone,
  DollarSign,
  UsersRound,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, badge: null },
  { href: "/sellers", label: "Sellers", icon: Users, badge: "127", isNew: true },
  { href: "/buyers", label: "Buyers", icon: Users, badge: "3.2K" },
  { href: "/deals", label: "Deals", icon: Home, badge: "12" },
  { href: "/contracts", label: "Contracts", icon: FileText, badge: null, isNew: true },
  { href: "/distributions", label: "Distributions", icon: Send, badge: null },
  { href: "/outbound", label: "Calling Center", icon: Headphones, badge: "LIVE", isNew: true },
  { href: "/conversations", label: "Conversations", icon: MessageSquare, badge: "5" },
  { href: "/marketing", label: "Marketing", icon: Megaphone, badge: null, isNew: true },
  { href: "/tools", label: "Tools", icon: Zap, badge: "NEW", isNew: true },
  { href: "/analytics", label: "Analytics", icon: BarChart3, badge: null },
  { href: "/finances", label: "Finances", icon: DollarSign, badge: null, isNew: true },
  { href: "/team", label: "Team", icon: UsersRound, badge: "3", isNew: true },
];

const QUICK_STATS = [
  { label: "Response Rate", value: "24.8%", trend: "+2.3%", color: "green" },
  { label: "Active Deals", value: "12", trend: "+3", color: "orange" },
];

// Mobile Menu Button Component (exported for use in header)
export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden size-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/70 hover:text-white hover:bg-white/[0.08] transition-all"
    >
      <Menu className="size-5" />
    </button>
  );
}

// Sidebar Content Component (reusable for both desktop and mobile)
function SidebarContent({
  collapsed,
  setCollapsed,
  onNavClick
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  onNavClick?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full">
      {/* Logo Section */}
      <div className="h-[72px] flex items-center justify-between px-5 border-b border-white/[0.06]">
        <Link href="/dashboard" className="flex items-center gap-3" onClick={onNavClick}>
          <div className="size-11 rounded-2xl bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-orange-500/20 relative overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <Zap className="size-6 text-white relative z-10" />
          </div>
          {!collapsed && (
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-tight">DispoFlow</span>
                <Badge className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 text-orange-400 border-orange-500/30 text-[10px] px-1.5 py-0">
                  PRO
                </Badge>
              </div>
              <p className="text-[11px] text-white/40 -mt-0.5">Distribution System</p>
            </div>
          )}
        </Link>
        {!collapsed && (
          <button
            className="size-8 rounded-lg text-white/30 hover:text-white hover:bg-white/5 items-center justify-center transition-colors hidden lg:flex"
            onClick={() => setCollapsed(true)}
          >
            <ChevronLeft className="size-4" />
          </button>
        )}
      </div>

      {/* Quick Action */}
      <div className="p-4">
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <button className="w-full h-11 rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-400 hover:to-pink-500 text-white border-0 shadow-lg shadow-orange-500/25 flex items-center justify-center transition-all hover:shadow-orange-500/40 hover:scale-[1.02]">
                <Plus className="size-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">New Deal</TooltipContent>
          </Tooltip>
        ) : (
          <Button className="w-full h-11 bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-400 hover:to-pink-500 text-white border-0 shadow-lg shadow-orange-500/25 rounded-xl font-semibold transition-all hover:shadow-orange-500/40 hover:scale-[1.02]">
            <Plus className="size-5 mr-2" />
            New Deal
          </Button>
        )}
      </div>

      {/* Search (only when expanded) */}
      {!collapsed && (
        <div className="px-4 mb-2">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white/30 cursor-pointer hover:bg-white/[0.05] hover:border-white/[0.1] transition-all">
            <Search className="size-4" />
            <span className="text-sm">Search...</span>
            <kbd className="ml-auto text-[10px] bg-white/10 px-1.5 py-0.5 rounded hidden sm:block">⌘K</kbd>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 overflow-y-auto py-2">
        <p className={`text-[10px] font-semibold text-white/30 uppercase tracking-wider mb-3 ${collapsed ? "text-center" : "px-3"}`}>
          {collapsed ? "•" : "Menu"}
        </p>
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            const linkContent = (
              <Link
                href={item.href}
                onClick={onNavClick}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative ${
                  isActive
                    ? "bg-gradient-to-r from-orange-500/15 to-pink-600/10 text-white shadow-lg shadow-orange-500/5"
                    : "text-white/50 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 bg-gradient-to-b from-orange-500 to-pink-600 rounded-r-full shadow-lg shadow-orange-500/50" />
                )}
                <div className={`size-9 rounded-lg flex items-center justify-center transition-all shrink-0 ${
                  isActive
                    ? "bg-gradient-to-br from-orange-500/20 to-pink-600/20"
                    : "bg-white/[0.04] group-hover:bg-white/[0.08]"
                }`}>
                  <item.icon
                    className={`size-[18px] ${isActive ? "text-orange-400" : "text-white/60 group-hover:text-white"}`}
                  />
                </div>
                {!collapsed && (
                  <>
                    <span className="flex-1 font-medium text-[14px]">{item.label}</span>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className={`${
                          isActive
                            ? "bg-orange-500/20 text-orange-300"
                            : "bg-white/[0.06] text-white/50"
                        } text-[11px] font-medium border-0 px-2`}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
              </Link>
            );

            return collapsed ? (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <div>{linkContent}</div>
                </TooltipTrigger>
                <TooltipContent side="right">{item.label}</TooltipContent>
              </Tooltip>
            ) : (
              <div key={item.href}>{linkContent}</div>
            );
          })}
        </div>

        {/* Quick Stats (only when expanded) */}
        {!collapsed && (
          <div className="mt-6 px-1">
            <p className="text-[10px] font-semibold text-white/30 uppercase tracking-wider mb-3 px-2">
              Quick Stats
            </p>
            <div className="space-y-2">
              {QUICK_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
                >
                  <div>
                    <p className="text-[11px] text-white/40">{stat.label}</p>
                    <p className="text-lg font-bold">{stat.value}</p>
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg ${
                    stat.color === 'green'
                      ? 'text-green-400 bg-green-500/10'
                      : 'text-orange-400 bg-orange-500/10'
                  }`}>
                    <TrendingUp className="size-3" />
                    {stat.trend}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* System Section */}
        <div className="mt-6">
          <p className={`text-[10px] font-semibold text-white/30 uppercase tracking-wider mb-3 ${collapsed ? "text-center" : "px-3"}`}>
            {collapsed ? "•" : "System"}
          </p>
          <div className="space-y-1">
            {[
              { href: "/onboarding", label: "Setup Wizard", icon: Sparkles, highlight: true },
              { href: "/settings", label: "Settings", icon: Settings },
              { href: "/help", label: "Help Center", icon: HelpCircle },
            ].map((item) => {
              const isActive = pathname === item.href;

              const linkContent = (
                <Link
                  href={item.href}
                  onClick={onNavClick}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                    isActive
                      ? "bg-white/[0.06] text-white"
                      : item.highlight
                      ? "text-orange-400/80 hover:text-orange-400 hover:bg-orange-500/10"
                      : "text-white/50 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <div className={`size-9 rounded-lg flex items-center justify-center shrink-0 ${
                    item.highlight
                      ? "bg-gradient-to-br from-orange-500/20 to-yellow-500/20"
                      : "bg-white/[0.04]"
                  }`}>
                    <item.icon className={`size-[18px] ${item.highlight ? "text-orange-400" : ""}`} />
                  </div>
                  {!collapsed && (
                    <span className="flex-1 font-medium text-[14px]">{item.label}</span>
                  )}
                </Link>
              );

              return collapsed ? (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>
                    <div>{linkContent}</div>
                  </TooltipTrigger>
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              ) : (
                <div key={item.href}>{linkContent}</div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* User Section */}
      <div className="p-3 border-t border-white/[0.06]">
        <div
          className={`flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.04] cursor-pointer transition-all group ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <div className="relative shrink-0">
            <Avatar className="size-10 ring-2 ring-orange-500/30 ring-offset-2 ring-offset-[#0a0a0f]">
              <AvatarFallback className="bg-gradient-to-br from-orange-500 to-pink-600 text-white text-sm font-semibold">
                JW
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0.5 -right-0.5 size-3.5 bg-green-500 rounded-full border-2 border-[#0a0a0f]" />
          </div>
          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">John Wholesaler</p>
                <p className="text-xs text-white/40 truncate flex items-center gap-1">
                  <span className="size-1.5 bg-green-500 rounded-full" />
                  Online
                </p>
              </div>
              <ChevronRight className="size-4 text-white/30 group-hover:text-white/60 transition-colors" />
            </>
          )}
        </div>
      </div>

      {/* Collapse Toggle (when collapsed - desktop only) */}
      {collapsed && (
        <div className="p-3 border-t border-white/[0.06] hidden lg:block">
          <button
            className="w-full h-9 rounded-lg text-white/30 hover:text-white hover:bg-white/5 flex items-center justify-center transition-colors"
            onClick={() => setCollapsed(false)}
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// Mobile Sidebar Component
export function MobileSidebar({
  open,
  onOpenChange
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="w-[280px] p-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f] to-[#0d0d14] border-r border-white/[0.06]"
      >
        <SidebarContent
          collapsed={false}
          setCollapsed={() => {}}
          onNavClick={() => onOpenChange(false)}
        />
      </SheetContent>
    </Sheet>
  );
}

// Desktop Sidebar Component
export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-[80px]" : "w-[280px]"
      } h-screen border-r border-white/[0.06] bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f] to-[#0d0d14] transition-all duration-300 ease-out sticky top-0 hidden lg:flex flex-col`}
    >
      <SidebarContent collapsed={collapsed} setCollapsed={setCollapsed} />
    </aside>
  );
}
