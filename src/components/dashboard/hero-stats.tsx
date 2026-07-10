"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Zap,
  Users,
  Send,
  DollarSign,
  TrendingUp,
  Clock,
  Lock,
  CheckCircle2,
  Flame,
  ArrowRight,
  Shield,
  Target,
  Rocket,
  BarChart3,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const HERO_STATS = [
  {
    label: "Buyers Notified",
    value: 47,
    suffix: "",
    subtext: "in 2 minutes",
    icon: Users,
    color: "violet",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    label: "Response Time",
    value: 5,
    suffix: "sec",
    subtext: "average first reply",
    icon: Zap,
    color: "cyan",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    label: "This Month",
    value: 23,
    suffix: " deals",
    subtext: "$276K in revenue",
    icon: DollarSign,
    color: "emerald",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    label: "Close Rate",
    value: 340,
    suffix: "%",
    subtext: "vs manual dispo",
    icon: TrendingUp,
    color: "orange",
    gradient: "from-orange-500 to-pink-600",
  },
];

const LIVE_ACTIVITY = [
  { id: 1, type: "blast", message: "47 buyers pinged for 1423 Oak St", time: "Just now", color: "violet" },
  { id: 2, type: "response", message: "Mike J. interested in Cleveland deal", time: "30s ago", color: "cyan" },
  { id: 3, type: "lock", message: "Sarah C. LOCKED 892 Maple Ave", time: "2m ago", color: "yellow" },
  { id: 4, type: "close", message: "Deal closed: 567 Pine Rd (+$12K)", time: "1h ago", color: "emerald" },
];

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });
    return controls.stop;
  }, [count, value]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => setDisplayValue(v));
    return unsubscribe;
  }, [rounded]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

function LiveActivityPulse() {
  return (
    <motion.div
      className="absolute -top-1 -right-1 size-3"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
    >
      <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75">
        <motion.span
          className="absolute inline-flex h-full w-full rounded-full bg-green-400"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </span>
      <span className="relative inline-flex rounded-full size-3 bg-green-500" />
    </motion.div>
  );
}

export function HeroStats() {
  const [activeActivity, setActiveActivity] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveActivity((prev) => (prev + 1) % LIVE_ACTIVITY.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Main Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden"
      >
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-violet-600/20 to-pink-600/20" />
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)",
          }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="relative p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Left side - Title & Live Activity */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <motion.div
                  className="size-14 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center shadow-lg shadow-orange-500/25"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Rocket className="size-7 text-white" />
                </motion.div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white">
                    BIDS Distribution System
                  </h1>
                  <p className="text-white/60 text-sm">
                    3-Step Protected Funnel • Smart Buyer Tiers • Auto-Distribution
                  </p>
                </div>
              </div>

              {/* Live Activity Ticker */}
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <LiveActivityPulse />
                  <span className="text-xs text-white/50 ml-4">LIVE ACTIVITY</span>
                </div>
                <div className="h-10 overflow-hidden">
                  {LIVE_ACTIVITY.map((activity, idx) => (
                    <motion.div
                      key={activity.id}
                      initial={{ y: 40, opacity: 0 }}
                      animate={{
                        y: activeActivity === idx ? 0 : activeActivity > idx ? -40 : 40,
                        opacity: activeActivity === idx ? 1 : 0,
                      }}
                      className={`absolute flex items-center gap-3 p-2 rounded-lg bg-${activity.color}-500/10 border border-${activity.color}-500/20`}
                    >
                      <div className={`size-2 rounded-full bg-${activity.color}-400`} />
                      <span className="text-sm text-white">{activity.message}</span>
                      <span className="text-xs text-white/40">{activity.time}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side - Key Features */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Shield, label: "Address Protected", color: "violet" },
                { icon: Target, label: "Auto-Tier Buyers", color: "orange" },
                { icon: Lock, label: "24hr Hold Lock", color: "emerald" },
              ].map((feature, idx) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full bg-${feature.color}-500/20 border border-${feature.color}-500/30`}
                >
                  <feature.icon className={`size-4 text-${feature.color}-400`} />
                  <span className={`text-sm font-medium text-${feature.color}-400`}>{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {HERO_STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + idx * 0.1 }}
          >
            <Card className={`relative overflow-hidden bg-gradient-to-br ${stat.gradient} border-0`}>
              <div className="absolute inset-0 bg-black/40" />
              <CardContent className="relative p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white/70 text-sm">{stat.label}</p>
                    <p className="text-3xl sm:text-4xl font-bold text-white mt-1">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-xs text-white/50 mt-1">{stat.subtext}</p>
                  </div>
                  <motion.div
                    className={`size-12 rounded-xl bg-white/20 flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                  >
                    <stat.icon className="size-6 text-white" />
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Action Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-violet-500/10 border border-white/10"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <Flame className="size-6 text-orange-400" />
            </div>
            <div>
              <p className="font-semibold text-white">3 deals ready to distribute</p>
              <p className="text-sm text-white/50">23 hot buyers matched and waiting</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              <CheckCircle2 className="size-3 mr-1" />
              All systems online
            </Badge>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-medium flex items-center gap-2"
            >
              <Zap className="size-4" />
              Blast Now
              <ArrowRight className="size-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
