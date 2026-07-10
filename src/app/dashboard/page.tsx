"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  TrendingUp,
  TrendingDown,
  MessageSquare,
  Calendar,
  Zap,
  DollarSign,
  Users,
  Bell,
  CheckCircle2,
  AlertCircle,
  Send,
  Upload,
  ChevronRight,
  Activity,
  UserPlus,
  BarChart3,
  RefreshCw,
  ChevronDown,
  Home,
  MapPin,
  Star,
  PieChart,
  Settings,
  Percent,
  Phone,
  Mail,
  Shield,
  Lock,
  Eye,
  Flame,
  ArrowRight,
  Rocket,
  Target,
  Crown,
  ThermometerSun,
  Snowflake,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeroStats } from "@/components/dashboard/hero-stats";
import { ThreeStepFunnel } from "@/components/funnel";

const mockUser = {
  name: "Marcus",
  company: "Cleveland Cash Buyers",
  avatar: "MC",
};

const mockLiveActivity = [
  { id: 1, type: "blast", message: "47 buyers pinged for 1423 Oak St", time: "Just now", property: "Cleveland", tier: "hot" },
  { id: 2, type: "response", message: "Mike Johnson interested", time: "30s ago", property: "1423 Oak St", tier: "hot" },
  { id: 3, type: "response", message: "Sarah Chen requested details", time: "1m ago", property: "1423 Oak St", tier: "hot" },
  { id: 4, type: "lock", message: "David M. LOCKED 892 Maple Ave", time: "5m ago", property: "Akron", tier: "hot" },
  { id: 5, type: "step2", message: "12 buyers advanced to Step 2", time: "8m ago", property: "1423 Oak St", tier: "warm" },
  { id: 6, type: "close", message: "Deal CLOSED: 567 Pine Rd", time: "2h ago", property: "Canton", tier: "closed" },
];

const mockHotDeals = [
  { id: 1, address: "1423 Oak Street", city: "Cleveland", askingPrice: 85000, arv: 145000, step: 2, buyersInStep: 12, responses: 8, hotLeads: 3 },
  { id: 2, address: "892 Maple Avenue", city: "Akron", askingPrice: 62000, arv: 110000, step: 3, buyersInStep: 1, responses: 15, hotLeads: 1 },
  { id: 3, address: "567 Pine Road", city: "Canton", askingPrice: 95000, arv: 175000, step: 1, buyersInStep: 47, responses: 0, hotLeads: 0 },
];

const mockTopBuyers = [
  { id: 1, name: "Mike Johnson", company: "Cleveland Cash Buyers", tier: "hot", responseRate: 89, deals: 12, lastActive: "2m ago" },
  { id: 2, name: "Sarah Chen", company: "Chen Investments", tier: "hot", responseRate: 78, deals: 8, lastActive: "15m ago" },
  { id: 3, name: "David Martinez", company: "Quick Close Ohio", tier: "warm", responseRate: 72, deals: 15, lastActive: "1h ago" },
  { id: 4, name: "Lisa Anderson", company: "Anderson Holdings", tier: "warm", responseRate: 68, deals: 6, lastActive: "3h ago" },
];

const mockAlerts = [
  { id: 1, type: "hot", title: "HOT BUYER: Mike wants 1423 Oak", message: "Replied 'I'll take it at asking' - Step 3 ready", time: "Just now" },
  { id: 2, type: "lock", title: "Deal LOCKED: 892 Maple Ave", message: "David Martinez locked for 24hrs", time: "5m ago" },
  { id: 3, type: "round2", title: "Round 2 triggered", message: "567 Pine - No hot locks, sending to 15 warm buyers", time: "1h ago" },
  { id: 4, type: "success", title: "Deal CLOSED +$12K", message: "567 Pine Rd sold to Chen Investments", time: "2h ago" },
];

function LiveActivityItem({ item }: { item: typeof mockLiveActivity[0] }) {
  const getIcon = () => {
    switch (item.type) {
      case "blast": return <Send className="size-4" />;
      case "response": return <MessageSquare className="size-4" />;
      case "lock": return <Lock className="size-4" />;
      case "step2": return <Eye className="size-4" />;
      case "close": return <CheckCircle2 className="size-4" />;
      default: return <Activity className="size-4" />;
    }
  };

  const getColors = () => {
    switch (item.type) {
      case "blast": return "bg-violet-500/20 text-violet-400 border-violet-500/30";
      case "response": return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
      case "lock": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "step2": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "close": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      default: return "bg-white/10 text-white/50 border-white/10";
    }
  };

  const isHot = item.type === "lock" || item.type === "close";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-start gap-3 p-3 rounded-xl border ${getColors()} ${isHot ? "bg-opacity-30" : ""}`}
    >
      <div className={`size-8 rounded-lg flex items-center justify-center ${getColors().split(" ")[0]}`}>
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-white text-sm truncate">{item.message}</span>
          {isHot && (
            <motion.span
              className="flex items-center gap-1 text-[10px] font-bold text-yellow-400 bg-yellow-500/20 px-1.5 py-0.5 rounded-full"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              {item.type === "lock" ? "LOCKED" : "CLOSED"}
            </motion.span>
          )}
        </div>
        <p className="text-xs text-white/40 mt-0.5">{item.property}</p>
      </div>
      <span className="text-[10px] text-white/30 whitespace-nowrap">{item.time}</span>
    </motion.div>
  );
}

function DealCard({ deal }: { deal: typeof mockHotDeals[0] }) {
  const margin = Math.round(((deal.arv - deal.askingPrice) / deal.arv) * 100);
  const stepColors = {
    1: { bg: "bg-violet-500/20", text: "text-violet-400", border: "border-violet-500/30", label: "Market Ping" },
    2: { bg: "bg-cyan-500/20", text: "text-cyan-400", border: "border-cyan-500/30", label: "Deal Drop" },
    3: { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/30", label: "Lock Ready" },
  };
  const stepStyle = stepColors[deal.step as keyof typeof stepColors];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`p-4 rounded-xl border ${stepStyle.border} ${stepStyle.bg.replace("/20", "/10")} cursor-pointer`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`size-10 rounded-xl ${stepStyle.bg} flex items-center justify-center`}>
            <Home className={`size-5 ${stepStyle.text}`} />
          </div>
          <div>
            <p className="font-medium text-white">{deal.address}</p>
            <p className="text-xs text-white/40">{deal.city}</p>
          </div>
        </div>
        <Badge className={`${stepStyle.bg} ${stepStyle.text} border-0 text-[10px]`}>
          Step {deal.step}: {stepStyle.label}
        </Badge>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3 text-sm">
          <span className="text-orange-400 font-medium">${(deal.askingPrice / 1000).toFixed(0)}K</span>
          <ArrowRight className="size-3 text-white/20" />
          <span className="text-green-400 font-medium">${(deal.arv / 1000).toFixed(0)}K</span>
          <span className={`text-xs ${margin >= 30 ? "text-emerald-400" : "text-yellow-400"}`}>({margin}%)</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/10">
        <div className="flex items-center gap-4 text-xs text-white/50">
          <span className="flex items-center gap-1">
            <Users className="size-3" />
            {deal.buyersInStep} in step
          </span>
          <span className="flex items-center gap-1 text-cyan-400">
            {deal.responses} replies
          </span>
        </div>
        {deal.hotLeads > 0 && (
          <Badge className="bg-red-500/20 text-red-400 border-0">
            <Flame className="size-3 mr-1" />
            {deal.hotLeads} hot
          </Badge>
        )}
      </div>
    </motion.div>
  );
}

function BuyerCard({ buyer }: { buyer: typeof mockTopBuyers[0] }) {
  const tierConfig = {
    hot: { icon: Flame, color: "red", label: "Hot" },
    warm: { icon: ThermometerSun, color: "yellow", label: "Warm" },
    cold: { icon: Snowflake, color: "blue", label: "Cold" },
  };
  const tier = tierConfig[buyer.tier as keyof typeof tierConfig];
  const TierIcon = tier.icon;

  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 cursor-pointer"
    >
      <div className={`size-10 rounded-full bg-${tier.color}-500/20 flex items-center justify-center text-${tier.color}-400 font-bold text-sm`}>
        {buyer.name.split(" ").map(n => n[0]).join("")}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium text-white text-sm truncate">{buyer.name}</p>
          <Badge className={`bg-${tier.color}-500/20 text-${tier.color}-400 border-0 text-[9px] px-1.5`}>
            <TierIcon className="size-2.5 mr-0.5" />
            {tier.label}
          </Badge>
        </div>
        <p className="text-xs text-white/40 truncate">{buyer.company}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-emerald-400">{buyer.responseRate}%</p>
        <p className="text-[10px] text-white/40">{buyer.deals} deals</p>
      </div>
    </motion.div>
  );
}

function AlertCard({ alert }: { alert: typeof mockAlerts[0] }) {
  const typeConfig = {
    hot: { icon: Flame, color: "red", bg: "bg-red-500/10", border: "border-red-500/20" },
    lock: { icon: Lock, color: "yellow", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
    round2: { icon: Send, color: "violet", bg: "bg-violet-500/10", border: "border-violet-500/20" },
    success: { icon: CheckCircle2, color: "emerald", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  };
  const config = typeConfig[alert.type as keyof typeof typeConfig];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start gap-3 p-3 rounded-xl ${config.bg} border ${config.border}`}
    >
      <div className={`size-8 rounded-lg bg-${config.color}-500/20 flex items-center justify-center flex-shrink-0`}>
        <Icon className={`size-4 text-${config.color}-400`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-white text-sm">{alert.title}</p>
        <p className="text-xs text-white/50 mt-0.5">{alert.message}</p>
      </div>
      <span className="text-[10px] text-white/30">{alert.time}</span>
    </motion.div>
  );
}

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const greeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="space-y-6">
      {/* Hero Stats Section */}
      <HeroStats />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Activity Feed */}
        <div className="lg:col-span-1">
          <Card className="bg-white/5 border-white/10 h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <Activity className="size-5 text-indigo-400" />
                <CardTitle className="text-base text-white">Live Activity</CardTitle>
                <motion.span
                  className="size-2 rounded-full bg-green-400"
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-2 max-h-[400px] overflow-y-auto">
              <AnimatePresence>
                {mockLiveActivity.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <LiveActivityItem item={item} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>

        {/* Deals in Funnel */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-white/5 border-white/10">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <Shield className="size-5 text-violet-400" />
                <CardTitle className="text-base text-white">Deals in Funnel</CardTitle>
              </div>
              <Link href="/dashboard/distributions" className="text-xs text-white/40 hover:text-white flex items-center gap-1">
                View All <ChevronRight className="size-3" />
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockHotDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Top Buyers + Alerts */}
        <div className="lg:col-span-1 space-y-6">
          {/* Top Buyers */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <Crown className="size-5 text-yellow-400" />
                <CardTitle className="text-base text-white">Top Buyers</CardTitle>
              </div>
              <Link href="/dashboard/buyers" className="text-xs text-white/40 hover:text-white flex items-center gap-1">
                View All <ChevronRight className="size-3" />
              </Link>
            </CardHeader>
            <CardContent className="space-y-2">
              {mockTopBuyers.map((buyer) => (
                <BuyerCard key={buyer.id} buyer={buyer} />
              ))}
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <Bell className="size-5 text-orange-400" />
                <CardTitle className="text-base text-white">Alerts</CardTitle>
                <span className="size-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  2
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {mockAlerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 3-Step Funnel Section */}
      <Card className="bg-white/5 border-white/10 p-6">
        <ThreeStepFunnel />
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "New Deal", icon: Home, href: "/dashboard/deals", color: "indigo" },
          { label: "Blast Buyers", icon: Rocket, href: "/dashboard/distributions", color: "orange" },
          { label: "Import Buyers", icon: Upload, href: "/dashboard/buyers", color: "emerald" },
          { label: "Analytics", icon: BarChart3, href: "/dashboard/analytics", color: "cyan" },
        ].map((action, idx) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + idx * 0.1 }}
          >
            <Link href={action.href}>
              <Card className={`bg-${action.color}-500/10 border-${action.color}-500/20 hover:bg-${action.color}-500/20 cursor-pointer transition-all`}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className={`size-12 rounded-xl bg-${action.color}-500/20 flex items-center justify-center`}>
                    <action.icon className={`size-6 text-${action.color}-400`} />
                  </div>
                  <div>
                    <p className="font-medium text-white">{action.label}</p>
                    <p className="text-xs text-white/50">Click to open</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
