"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  MessageSquare,
  Home,
  Lock,
  Mail,
  CheckCircle2,
  Clock,
  ArrowRight,
  Zap,
  Eye,
  EyeOff,
  Shield,
  Users,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface FunnelDeal {
  id: string;
  address: string;
  city: string;
  askingPrice: number;
  step: 1 | 2 | 3;
  buyersInStep: number;
  timeInStep: string;
  topResponse?: string;
}

const LIVE_DEALS: FunnelDeal[] = [
  { id: "1", address: "1423 Oak Street", city: "Cleveland", askingPrice: 85000, step: 1, buyersInStep: 47, timeInStep: "2m ago", topResponse: "3 interested" },
  { id: "2", address: "892 Maple Ave", city: "Akron", askingPrice: 62000, step: 2, buyersInStep: 12, timeInStep: "8m ago", topResponse: "Mike J. wants details" },
  { id: "3", address: "567 Pine Road", city: "Canton", askingPrice: 95000, step: 3, buyersInStep: 1, timeInStep: "15m ago", topResponse: "LOCKED by Sarah C." },
  { id: "4", address: "321 Cedar Lane", city: "Parma", askingPrice: 78000, step: 1, buyersInStep: 31, timeInStep: "Just now" },
];

const STEP_CONFIG = [
  {
    step: 1,
    title: "Market Ping",
    subtitle: "Address Protected",
    icon: MessageSquare,
    color: "violet",
    description: "Deal in {city}. Interested?",
    detail: "Buyers see market only - no address revealed",
    bgGradient: "from-violet-500/20 to-purple-600/20",
    borderColor: "border-violet-500/30",
    iconBg: "bg-violet-500/20",
    iconColor: "text-violet-400",
    badge: "PROTECTED",
  },
  {
    step: 2,
    title: "Deal Drop",
    subtitle: "Full Details Revealed",
    icon: Home,
    color: "cyan",
    description: "{address} | $XXK | ARV $XXXK",
    detail: "Only interested buyers see the address",
    bgGradient: "from-cyan-500/20 to-blue-600/20",
    borderColor: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    badge: "QUALIFIED",
  },
  {
    step: 3,
    title: "Lock & Close",
    subtitle: "24hr Exclusive Hold",
    icon: Lock,
    color: "emerald",
    description: "LOCKED. Send contract to {email}",
    detail: "Buyer commits before competitors see it",
    bgGradient: "from-emerald-500/20 to-green-600/20",
    borderColor: "border-emerald-500/30",
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    badge: "EXCLUSIVE",
  },
];

function StepCard({ config, deals, isActive }: { config: typeof STEP_CONFIG[0]; deals: FunnelDeal[]; isActive: boolean }) {
  const Icon = config.icon;

  return (
    <motion.div
      className={`relative flex-1 min-w-[280px]`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: config.step * 0.15 }}
    >
      <div className={`relative rounded-2xl border ${config.borderColor} bg-gradient-to-br ${config.bgGradient} p-4 h-full`}>
        {/* Animated border for active step */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: `linear-gradient(90deg, transparent, ${config.color === 'violet' ? 'rgba(139, 92, 246, 0.3)' : config.color === 'cyan' ? 'rgba(6, 182, 212, 0.3)' : 'rgba(16, 185, 129, 0.3)'}, transparent)`,
            }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              className={`size-12 rounded-xl ${config.iconBg} flex items-center justify-center`}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Icon className={`size-6 ${config.iconColor}`} />
            </motion.div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white">Step {config.step}</h3>
                <Badge className={`${config.iconBg} ${config.iconColor} border-0 text-[10px]`}>
                  {config.badge}
                </Badge>
              </div>
              <p className={`text-sm ${config.iconColor}`}>{config.title}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-white">{deals.length}</p>
            <p className="text-xs text-white/50">active</p>
          </div>
        </div>

        {/* Description */}
        <div className="mb-4 p-3 rounded-lg bg-black/20 border border-white/5">
          <p className="text-xs text-white/70 font-mono">{config.description}</p>
          <p className="text-[10px] text-white/40 mt-1 flex items-center gap-1">
            {config.step === 1 ? <EyeOff className="size-3" /> : config.step === 2 ? <Eye className="size-3" /> : <Shield className="size-3" />}
            {config.detail}
          </p>
        </div>

        {/* Deals in this step */}
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {deals.map((deal, idx) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <Home className="size-4 text-white/50" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {config.step === 1 ? `Deal in ${deal.city}` : deal.address}
                    </p>
                    <p className="text-[10px] text-white/40">{deal.timeInStep}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-medium ${config.iconColor}`}>
                    {deal.buyersInStep} {config.step === 3 ? 'locked' : 'buyers'}
                  </p>
                  {deal.topResponse && (
                    <p className="text-[10px] text-white/50">{deal.topResponse}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {deals.length === 0 && (
            <div className="text-center py-4 text-white/30 text-sm">
              No deals in this step
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ThreeStepFunnel() {
  const [activeStep, setActiveStep] = useState(1);
  const [liveDeals, setLiveDeals] = useState(LIVE_DEALS);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => prev === 3 ? 1 : prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getDealsForStep = (step: number) => liveDeals.filter(d => d.step === step);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className="size-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Zap className="size-5 text-orange-400" />
          </motion.div>
          <div>
            <h2 className="text-lg font-bold text-white">3-Step Protected Funnel</h2>
            <p className="text-xs text-white/50">Address hidden until buyer commits</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <motion.div
              className="size-2 rounded-full bg-green-400"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-white/50">Live</span>
          </div>
          <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
            {liveDeals.length} Active Deals
          </Badge>
        </div>
      </div>

      {/* Why This Works */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Shield, label: "Address Protected", value: "Until Step 2", color: "violet" },
          { icon: Users, label: "Tire-Kickers Filtered", value: "Auto-qualified", color: "cyan" },
          { icon: TrendingUp, label: "Close Rate", value: "+340%", color: "emerald" },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + idx * 0.1 }}
            className="p-3 rounded-xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-2 mb-1">
              <stat.icon className={`size-4 text-${stat.color}-400`} />
              <span className="text-xs text-white/50">{stat.label}</span>
            </div>
            <p className={`text-lg font-bold text-${stat.color}-400`}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Funnel Steps */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {STEP_CONFIG.map((config) => (
          <div key={config.step} className="flex items-center">
            <StepCard
              config={config}
              deals={getDealsForStep(config.step)}
              isActive={activeStep === config.step}
            />
            {config.step < 3 && (
              <motion.div
                className="mx-2 flex-shrink-0"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="size-6 text-white/20" />
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Flow explanation */}
      <motion.div
        className="p-4 rounded-xl bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-violet-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-6 text-sm overflow-x-auto">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-white/50">1.</span>
            <span className="text-violet-400">47 buyers pinged</span>
          </div>
          <ArrowRight className="size-4 text-white/20 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-white/50">2.</span>
            <span className="text-cyan-400">12 said "interested"</span>
          </div>
          <ArrowRight className="size-4 text-white/20 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-white/50">3.</span>
            <span className="text-emerald-400">1 locked the deal</span>
          </div>
          <ArrowRight className="size-4 text-white/20 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-shrink-0">
            <CheckCircle2 className="size-4 text-green-400" />
            <span className="text-green-400 font-medium">Contract sent</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
