"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Users,
  Flame,
  ThermometerSun,
  Snowflake,
  Clock,
  CheckCircle2,
  ArrowRight,
  Send,
  Shield,
  Eye,
  Lock,
  Home,
  DollarSign,
  TrendingUp,
  Rocket,
  Target,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Deal {
  id: string;
  address: string;
  city: string;
  state: string;
  askingPrice: number;
  arv: number;
  repairCost: number;
  propertyType: string;
}

interface DealBlastModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  deal: Deal | null;
}

const BLAST_STAGES = [
  { id: "analyzing", label: "Analyzing buyer database...", duration: 1500 },
  { id: "matching", label: "Matching buyers to deal...", duration: 2000 },
  { id: "ranking", label: "Ranking by response history...", duration: 1500 },
  { id: "ready", label: "Blast ready!", duration: 0 },
];

const MATCHED_BUYERS = {
  hot: { count: 5, matchScore: 94, avgResponse: "2.3 min" },
  warm: { count: 15, matchScore: 78, avgResponse: "18 min" },
  cold: { count: 30, matchScore: 52, avgResponse: "4.2 hrs" },
};

export function DealBlastModal({ open, onOpenChange, deal }: DealBlastModalProps) {
  const [stage, setStage] = useState(0);
  const [isBlasting, setIsBlasting] = useState(false);
  const [blastProgress, setBlastProgress] = useState(0);
  const [blastComplete, setBlastComplete] = useState(false);

  useEffect(() => {
    if (open) {
      setStage(0);
      setIsBlasting(false);
      setBlastProgress(0);
      setBlastComplete(false);

      // Animate through stages
      let currentStage = 0;
      const advanceStage = () => {
        if (currentStage < BLAST_STAGES.length - 1) {
          currentStage++;
          setStage(currentStage);
          if (BLAST_STAGES[currentStage].duration > 0) {
            setTimeout(advanceStage, BLAST_STAGES[currentStage].duration);
          }
        }
      };
      setTimeout(advanceStage, BLAST_STAGES[0].duration);
    }
  }, [open]);

  const handleBlast = () => {
    setIsBlasting(true);

    // Simulate blast progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setBlastComplete(true);
        }, 500);
      }
      setBlastProgress(progress);
    }, 200);
  };

  if (!deal) return null;

  const profit = deal.arv - deal.askingPrice - deal.repairCost;
  const margin = Math.round((profit / deal.arv) * 100);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0a0a0f] border-white/10 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <motion.div
              className="size-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Rocket className="size-5 text-orange-400" />
            </motion.div>
            <div>
              <span className="text-white">Blast Deal to Buyers</span>
              <p className="text-xs text-white/50 font-normal mt-0.5">3-Step Protected Distribution</p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Deal Summary */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-start gap-4">
              <div className="size-16 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                <Home className="size-8 text-indigo-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-white text-lg">{deal.address}</h3>
                <p className="text-sm text-white/50">{deal.city}, {deal.state}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div>
                    <p className="text-[10px] text-white/40">Asking</p>
                    <p className="text-sm font-bold text-orange-400">${(deal.askingPrice / 1000).toFixed(0)}K</p>
                  </div>
                  <ArrowRight className="size-4 text-white/20" />
                  <div>
                    <p className="text-[10px] text-white/40">ARV</p>
                    <p className="text-sm font-bold text-green-400">${(deal.arv / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="ml-auto">
                    <p className="text-[10px] text-white/40">Potential Profit</p>
                    <p className={`text-lg font-bold ${margin >= 25 ? "text-green-400" : "text-yellow-400"}`}>
                      ${(profit / 1000).toFixed(0)}K ({margin}%)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Analysis Progress */}
          <AnimatePresence mode="wait">
            {stage < BLAST_STAGES.length - 1 && !isBlasting && (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    className="size-8 rounded-lg bg-violet-500/20 flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Target className="size-4 text-violet-400" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-sm text-violet-400 font-medium">{BLAST_STAGES[stage].label}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-violet-500/20 overflow-hidden">
                      <motion.div
                        className="h-full bg-violet-500 rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: `${((stage + 1) / BLAST_STAGES.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {stage === BLAST_STAGES.length - 1 && !isBlasting && !blastComplete && (
              <motion.div
                key="ready"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4"
              >
                {/* 3-Step Funnel Preview */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <Shield className="size-4 text-emerald-400" />
                    3-Step Protected Distribution
                  </h4>
                  <div className="flex items-center justify-between text-center">
                    <div className="flex-1 p-3 rounded-lg bg-violet-500/10 border border-violet-500/20">
                      <Eye className="size-5 text-violet-400 mx-auto mb-1 opacity-50" />
                      <p className="text-[10px] text-white/50">Step 1</p>
                      <p className="text-xs text-violet-400 font-medium">Market Ping</p>
                      <p className="text-[10px] text-white/30">Address hidden</p>
                    </div>
                    <ArrowRight className="size-4 text-white/20 mx-2" />
                    <div className="flex-1 p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                      <Eye className="size-5 text-cyan-400 mx-auto mb-1" />
                      <p className="text-[10px] text-white/50">Step 2</p>
                      <p className="text-xs text-cyan-400 font-medium">Deal Drop</p>
                      <p className="text-[10px] text-white/30">If interested</p>
                    </div>
                    <ArrowRight className="size-4 text-white/20 mx-2" />
                    <div className="flex-1 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <Lock className="size-5 text-emerald-400 mx-auto mb-1" />
                      <p className="text-[10px] text-white/50">Step 3</p>
                      <p className="text-xs text-emerald-400 font-medium">Lock Deal</p>
                      <p className="text-[10px] text-white/30">24hr exclusive</p>
                    </div>
                  </div>
                </div>

                {/* Matched Buyers by Tier */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { tier: "hot", icon: Flame, ...MATCHED_BUYERS.hot, color: "red" },
                    { tier: "warm", icon: ThermometerSun, ...MATCHED_BUYERS.warm, color: "yellow" },
                    { tier: "cold", icon: Snowflake, ...MATCHED_BUYERS.cold, color: "blue" },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.tier}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`p-3 rounded-xl bg-${item.color}-500/10 border border-${item.color}-500/20`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <item.icon className={`size-4 text-${item.color}-400`} />
                        <span className={`text-xs font-medium text-${item.color}-400 capitalize`}>{item.tier}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/50">Buyers</span>
                          <span className="text-white font-bold">{item.count}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/50">Match</span>
                          <span className={`text-${item.color}-400`}>{item.matchScore}%</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/50">Avg Response</span>
                          <span className="text-white/70">{item.avgResponse}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Blast Button */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    onClick={handleBlast}
                    className="w-full h-14 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold text-lg"
                  >
                    <Zap className="size-5 mr-2" />
                    Blast to 50 Buyers
                    <Badge className="ml-2 bg-white/20 text-white border-0">Round 1: Hot</Badge>
                  </Button>
                </motion.div>

                <p className="text-center text-xs text-white/40">
                  Hot buyers get first access. If no lock in 24hrs, warm buyers notified automatically.
                </p>
              </motion.div>
            )}

            {isBlasting && !blastComplete && (
              <motion.div
                key="blasting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 rounded-xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20"
              >
                <div className="text-center space-y-4">
                  <motion.div
                    className="size-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto"
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Send className="size-8 text-orange-400" />
                  </motion.div>
                  <div>
                    <p className="text-lg font-bold text-white">Blasting to buyers...</p>
                    <p className="text-sm text-white/50">Sending protected market ping</p>
                  </div>
                  <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
                      style={{ width: `${blastProgress}%` }}
                    />
                  </div>
                  <p className="text-sm text-orange-400">{Math.round(blastProgress)}% complete</p>
                </div>
              </motion.div>
            )}

            {blastComplete && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-xl bg-gradient-to-br from-emerald-500/10 to-green-500/10 border border-emerald-500/20"
              >
                <div className="text-center space-y-4">
                  <motion.div
                    className="size-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 10 }}
                  >
                    <CheckCircle2 className="size-8 text-emerald-400" />
                  </motion.div>
                  <div>
                    <p className="text-lg font-bold text-emerald-400">Blast Complete!</p>
                    <p className="text-sm text-white/50">5 hot buyers received market ping</p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                    <div>
                      <p className="text-2xl font-bold text-white">5</p>
                      <p className="text-xs text-white/50">Buyers Pinged</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-violet-400">Step 1</p>
                      <p className="text-xs text-white/50">Address Hidden</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-yellow-400">24h</p>
                      <p className="text-xs text-white/50">Until Round 2</p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => onOpenChange(false)}
                    className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                  >
                    View Distribution
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
