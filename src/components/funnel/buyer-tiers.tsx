"use client";

import { motion } from "framer-motion";
import {
  Flame,
  ThermometerSun,
  Snowflake,
  Users,
  Clock,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Zap,
  Crown,
  Star,
  Timer,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface BuyerTier {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  buyers: number;
  maxBuyers: number;
  holdDuration: string;
  responseRate: number;
  closeRate: number;
  description: string;
  priority: number;
}

const TIERS: BuyerTier[] = [
  {
    id: "hot",
    name: "Hot Buyers",
    icon: Flame,
    color: "text-red-400",
    bgColor: "bg-red-500/20",
    borderColor: "border-red-500/30",
    buyers: 23,
    maxBuyers: 5,
    holdDuration: "24 hours",
    responseRate: 89,
    closeRate: 67,
    description: "First access. Best buyers. Longest hold.",
    priority: 1,
  },
  {
    id: "warm",
    name: "Warm Buyers",
    icon: ThermometerSun,
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/20",
    borderColor: "border-yellow-500/30",
    buyers: 156,
    maxBuyers: 15,
    holdDuration: "12 hours",
    responseRate: 54,
    closeRate: 34,
    description: "Second wave if hot buyers pass.",
    priority: 2,
  },
  {
    id: "cold",
    name: "Cold Buyers",
    icon: Snowflake,
    color: "text-blue-400",
    bgColor: "bg-blue-500/20",
    borderColor: "border-blue-500/30",
    buyers: 847,
    maxBuyers: 30,
    holdDuration: "6 hours",
    responseRate: 23,
    closeRate: 12,
    description: "Last resort. Volume play.",
    priority: 3,
  },
];

const DISTRIBUTION_ROUNDS = [
  { round: 1, tier: "hot", sent: 5, responded: 4, locked: 1, status: "complete" },
  { round: 2, tier: "warm", sent: 15, responded: 8, locked: 0, status: "active" },
  { round: 3, tier: "cold", sent: 0, responded: 0, locked: 0, status: "pending" },
];

function TierCard({ tier, index }: { tier: BuyerTier; index: number }) {
  const Icon = tier.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15 }}
      className={`relative rounded-2xl border ${tier.borderColor} ${tier.bgColor} p-5 flex-1 min-w-[260px]`}
    >
      {/* Priority Badge */}
      <motion.div
        className="absolute -top-2 -right-2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
      >
        <div className={`size-8 rounded-full ${tier.bgColor} border ${tier.borderColor} flex items-center justify-center`}>
          <span className={`text-sm font-bold ${tier.color}`}>#{tier.priority}</span>
        </div>
      </motion.div>

      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <motion.div
          className={`size-12 rounded-xl ${tier.bgColor} flex items-center justify-center`}
          whileHover={{ scale: 1.1, rotate: 10 }}
          animate={tier.id === "hot" ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Icon className={`size-6 ${tier.color}`} />
        </motion.div>
        <div>
          <h3 className={`font-bold ${tier.color}`}>{tier.name}</h3>
          <p className="text-xs text-white/50">{tier.buyers.toLocaleString()} total</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-2 rounded-lg bg-black/20">
          <div className="flex items-center gap-1 text-[10px] text-white/50 mb-1">
            <Users className="size-3" />
            Max per blast
          </div>
          <p className="text-lg font-bold text-white">{tier.maxBuyers}</p>
        </div>
        <div className="p-2 rounded-lg bg-black/20">
          <div className="flex items-center gap-1 text-[10px] text-white/50 mb-1">
            <Timer className="size-3" />
            Hold time
          </div>
          <p className="text-lg font-bold text-white">{tier.holdDuration}</p>
        </div>
      </div>

      {/* Performance Bars */}
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-white/50">Response Rate</span>
            <span className={tier.color}>{tier.responseRate}%</span>
          </div>
          <div className="h-2 rounded-full bg-black/30 overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${tier.id === "hot" ? "bg-red-500" : tier.id === "warm" ? "bg-yellow-500" : "bg-blue-500"}`}
              initial={{ width: 0 }}
              animate={{ width: `${tier.responseRate}%` }}
              transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
            />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-white/50">Close Rate</span>
            <span className={tier.color}>{tier.closeRate}%</span>
          </div>
          <div className="h-2 rounded-full bg-black/30 overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${tier.id === "hot" ? "bg-red-400" : tier.id === "warm" ? "bg-yellow-400" : "bg-blue-400"}`}
              initial={{ width: 0 }}
              animate={{ width: `${tier.closeRate}%` }}
              transition={{ delay: 0.7 + index * 0.2, duration: 1 }}
            />
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-[11px] text-white/40 mt-3">{tier.description}</p>
    </motion.div>
  );
}

export function BuyerTiers() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className="size-10 rounded-xl bg-gradient-to-br from-red-500/20 via-yellow-500/20 to-blue-500/20 flex items-center justify-center"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Crown className="size-5 text-yellow-400" />
          </motion.div>
          <div>
            <h2 className="text-lg font-bold text-white">Smart Buyer Tiers</h2>
            <p className="text-xs text-white/50">Auto-scored by behavior. Best buyers get first access.</p>
          </div>
        </div>
        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
          <TrendingUp className="size-3 mr-1" />
          AI-Ranked
        </Badge>
      </div>

      {/* Tier Cards */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {TIERS.map((tier, index) => (
          <div key={tier.id} className="flex items-center">
            <TierCard tier={tier} index={index} />
            {index < TIERS.length - 1 && (
              <motion.div
                className="mx-2 flex-shrink-0"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.5 }}
              >
                <ArrowRight className="size-5 text-white/20" />
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Distribution Rounds Visualization */}
      <motion.div
        className="p-4 rounded-xl bg-white/5 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Zap className="size-4 text-orange-400" />
          Distribution Rounds (Live Example)
        </h3>
        <div className="space-y-3">
          {DISTRIBUTION_ROUNDS.map((round, idx) => {
            const tier = TIERS.find(t => t.id === round.tier)!;
            const Icon = tier.icon;

            return (
              <motion.div
                key={round.round}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + idx * 0.15 }}
                className={`flex items-center gap-4 p-3 rounded-lg ${
                  round.status === "active"
                    ? `${tier.bgColor} border ${tier.borderColor}`
                    : round.status === "complete"
                    ? "bg-emerald-500/10 border border-emerald-500/20"
                    : "bg-white/5 border border-white/10"
                }`}
              >
                <div className={`size-10 rounded-lg ${round.status === "complete" ? "bg-emerald-500/20" : tier.bgColor} flex items-center justify-center`}>
                  {round.status === "complete" ? (
                    <CheckCircle2 className="size-5 text-emerald-400" />
                  ) : (
                    <Icon className={`size-5 ${tier.color}`} />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white">Round {round.round}</span>
                    <Badge className={`${tier.bgColor} ${tier.color} border-0 text-[10px]`}>
                      {tier.name}
                    </Badge>
                    {round.status === "active" && (
                      <motion.div
                        className="flex items-center gap-1"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <span className="size-2 rounded-full bg-green-400" />
                        <span className="text-[10px] text-green-400">LIVE</span>
                      </motion.div>
                    )}
                  </div>
                  <p className="text-xs text-white/50 mt-0.5">
                    {round.status === "pending"
                      ? `Waiting... (0/${tier.maxBuyers} buyers)`
                      : `${round.sent} sent → ${round.responded} responded → ${round.locked} locked`
                    }
                  </p>
                </div>

                <div className="text-right">
                  {round.status === "complete" && round.locked > 0 && (
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                      DEAL LOCKED
                    </Badge>
                  )}
                  {round.status === "active" && (
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Clock className="size-3" />
                      <span className="text-xs">11:42 left</span>
                    </div>
                  )}
                  {round.status === "pending" && (
                    <span className="text-xs text-white/30">Queued</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Summary */}
        <motion.div
          className="mt-4 p-3 rounded-lg bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-5 text-emerald-400" />
              <span className="text-sm text-white">Round 1 converted!</span>
            </div>
            <span className="text-sm text-emerald-400 font-medium">
              Saved 35 buyers for next deal
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
