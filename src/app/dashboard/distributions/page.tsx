"use client";

import { useState, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Home,
  Users,
  MessageSquare,
  CheckCircle2,
  TrendingUp,
  Eye,
  Filter,
  RefreshCw,
  Zap,
  Shield,
  Lock,
  Clock,
  ArrowRight,
  Flame,
  ThermometerSun,
  Snowflake,
  ChevronDown,
  BarChart3,
  Target,
  Crown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThreeStepFunnel, BuyerTiers } from "@/components/funnel";

// Live distributions data
const LIVE_DISTRIBUTIONS = [
  {
    id: "1",
    property: "1423 Oak Street",
    city: "Cleveland, OH",
    askingPrice: 85000,
    arv: 145000,
    sentAt: "2 hours ago",
    currentStep: 2,
    rounds: [
      { round: 1, tier: "hot", sent: 5, responded: 4, interested: 3, locked: 0, status: "complete" },
      { round: 2, tier: "warm", sent: 12, responded: 5, interested: 2, locked: 0, status: "active" },
    ],
    topResponses: [
      { buyer: "Mike Johnson", status: "interested", time: "5m ago", tier: "hot" },
      { buyer: "Sarah Chen", status: "viewing", time: "12m ago", tier: "hot" },
    ],
    status: "active",
  },
  {
    id: "2",
    property: "892 Maple Avenue",
    city: "Akron, OH",
    askingPrice: 62000,
    arv: 110000,
    sentAt: "5 hours ago",
    currentStep: 3,
    rounds: [
      { round: 1, tier: "hot", sent: 5, responded: 3, interested: 2, locked: 1, status: "complete" },
    ],
    topResponses: [
      { buyer: "David Martinez", status: "LOCKED", time: "1h ago", tier: "hot" },
    ],
    status: "locked",
  },
  {
    id: "3",
    property: "567 Pine Road",
    city: "Canton, OH",
    askingPrice: 95000,
    arv: 175000,
    sentAt: "1 day ago",
    currentStep: 3,
    rounds: [
      { round: 1, tier: "hot", sent: 5, responded: 5, interested: 4, locked: 1, status: "complete" },
    ],
    topResponses: [
      { buyer: "Lisa Anderson", status: "CLOSED", time: "4h ago", tier: "hot" },
    ],
    status: "closed",
  },
];

const STATS = [
  { label: "Active Distributions", value: 12, icon: Send, color: "indigo", trend: "+3 today" },
  { label: "Buyers Reached", value: 847, icon: Users, color: "violet", trend: "+124" },
  { label: "Response Rate", value: "34.2%", icon: MessageSquare, color: "cyan", trend: "+2.8%" },
  { label: "Deals Locked", value: 8, icon: Lock, color: "emerald", trend: "+2" },
];

function DistributionCard({ dist }: { dist: typeof LIVE_DISTRIBUTIONS[0] }) {
  const [expanded, setExpanded] = useState(false);
  const profit = dist.arv - dist.askingPrice;
  const margin = Math.round((profit / dist.arv) * 100);

  const getStepColor = (step: number) => {
    if (step === 1) return "violet";
    if (step === 2) return "cyan";
    return "emerald";
  };

  const getStatusBadge = () => {
    if (dist.status === "locked") {
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30"><Lock className="size-3 mr-1" />LOCKED</Badge>;
    }
    if (dist.status === "closed") {
      return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30"><CheckCircle2 className="size-3 mr-1" />CLOSED</Badge>;
    }
    return (
      <Badge className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30">
        <motion.span className="size-2 rounded-full bg-indigo-400 mr-1.5" animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        LIVE
      </Badge>
    );
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border ${dist.status === "locked" ? "border-yellow-500/30 bg-yellow-500/5" : dist.status === "closed" ? "border-emerald-500/30 bg-emerald-500/5" : "border-white/10 bg-white/5"} overflow-hidden`}
    >
      {/* Header */}
      <div
        className="p-4 cursor-pointer hover:bg-white/5 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4">
          <div className="size-14 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
            <Home className="size-7 text-indigo-400" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-white truncate">{dist.property}</h3>
              {getStatusBadge()}
            </div>
            <p className="text-sm text-white/50">{dist.city}</p>
            <div className="flex items-center gap-4 mt-1 text-xs">
              <span className="text-orange-400 font-medium">${(dist.askingPrice / 1000).toFixed(0)}K</span>
              <ArrowRight className="size-3 text-white/30" />
              <span className="text-green-400 font-medium">${(dist.arv / 1000).toFixed(0)}K ARV</span>
              <span className={`font-bold ${margin >= 30 ? "text-emerald-400" : "text-yellow-400"}`}>({margin}% margin)</span>
            </div>
          </div>

          {/* Step Indicator */}
          <div className="hidden md:flex items-center gap-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`size-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  dist.currentStep >= step
                    ? step === 1 ? "bg-violet-500/30 text-violet-400" : step === 2 ? "bg-cyan-500/30 text-cyan-400" : "bg-emerald-500/30 text-emerald-400"
                    : "bg-white/10 text-white/30"
                }`}>
                  {dist.currentStep > step ? <CheckCircle2 className="size-4" /> : step}
                </div>
                {step < 3 && <div className={`w-6 h-0.5 ${dist.currentStep > step ? "bg-white/30" : "bg-white/10"}`} />}
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="hidden lg:flex items-center gap-6 text-center">
            <div>
              <p className="text-lg font-bold text-white">{dist.rounds.reduce((sum, r) => sum + r.sent, 0)}</p>
              <p className="text-[10px] text-white/50">Sent</p>
            </div>
            <div>
              <p className="text-lg font-bold text-cyan-400">{dist.rounds.reduce((sum, r) => sum + r.responded, 0)}</p>
              <p className="text-[10px] text-white/50">Responded</p>
            </div>
            <div>
              <p className="text-lg font-bold text-emerald-400">{dist.rounds.reduce((sum, r) => sum + r.interested, 0)}</p>
              <p className="text-[10px] text-white/50">Interested</p>
            </div>
          </div>

          <ChevronDown className={`size-5 text-white/30 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </div>
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10"
          >
            <div className="p-4 grid md:grid-cols-2 gap-4">
              {/* Distribution Rounds */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Target className="size-4 text-orange-400" />
                  Distribution Rounds
                </h4>
                <div className="space-y-2">
                  {dist.rounds.map((round) => {
                    const tierIcon = round.tier === "hot" ? Flame : round.tier === "warm" ? ThermometerSun : Snowflake;
                    const tierColor = round.tier === "hot" ? "red" : round.tier === "warm" ? "yellow" : "blue";
                    const TierIcon = tierIcon;

                    return (
                      <div
                        key={round.round}
                        className={`p-3 rounded-xl ${
                          round.status === "active"
                            ? `bg-${tierColor}-500/10 border border-${tierColor}-500/20`
                            : round.status === "complete" && round.locked > 0
                            ? "bg-emerald-500/10 border border-emerald-500/20"
                            : "bg-white/5 border border-white/10"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`size-8 rounded-lg bg-${tierColor}-500/20 flex items-center justify-center`}>
                              <TierIcon className={`size-4 text-${tierColor}-400`} />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">Round {round.round}: {round.tier.charAt(0).toUpperCase() + round.tier.slice(1)}</p>
                              <p className="text-[10px] text-white/50">{round.sent} sent → {round.responded} responded → {round.interested} interested</p>
                            </div>
                          </div>
                          {round.status === "active" && (
                            <Badge className="bg-green-500/20 text-green-400 border-0 text-[10px]">
                              <motion.span className="size-1.5 rounded-full bg-green-400 mr-1" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />
                              ACTIVE
                            </Badge>
                          )}
                          {round.locked > 0 && (
                            <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                              <Lock className="size-3 mr-1" /> LOCKED
                            </Badge>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top Responses */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <MessageSquare className="size-4 text-cyan-400" />
                  Recent Responses
                </h4>
                <div className="space-y-2">
                  {dist.topResponses.map((response, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                      <Avatar className="size-9">
                        <AvatarFallback className="bg-indigo-500/30 text-indigo-400 text-xs">
                          {response.buyer.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">{response.buyer}</p>
                        <p className="text-[10px] text-white/50">{response.time}</p>
                      </div>
                      <Badge className={`border-0 text-[10px] ${
                        response.status === "LOCKED" ? "bg-yellow-500/20 text-yellow-400" :
                        response.status === "CLOSED" ? "bg-emerald-500/20 text-emerald-400" :
                        response.status === "interested" ? "bg-cyan-500/20 text-cyan-400" :
                        "bg-violet-500/20 text-violet-400"
                      }`}>
                        {response.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-Step Progress */}
            <div className="px-4 pb-4">
              <div className="p-4 rounded-xl bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-emerald-500/10 border border-white/10">
                <div className="flex items-center justify-between text-center">
                  <div className={`flex-1 ${dist.currentStep >= 1 ? "opacity-100" : "opacity-30"}`}>
                    <Shield className={`size-6 mx-auto mb-1 ${dist.currentStep >= 1 ? "text-violet-400" : "text-white/30"}`} />
                    <p className="text-xs font-medium text-violet-400">Step 1: Market Ping</p>
                    <p className="text-[10px] text-white/50">Address protected</p>
                  </div>
                  <ArrowRight className="size-4 text-white/20" />
                  <div className={`flex-1 ${dist.currentStep >= 2 ? "opacity-100" : "opacity-30"}`}>
                    <Eye className={`size-6 mx-auto mb-1 ${dist.currentStep >= 2 ? "text-cyan-400" : "text-white/30"}`} />
                    <p className="text-xs font-medium text-cyan-400">Step 2: Deal Drop</p>
                    <p className="text-[10px] text-white/50">Details revealed</p>
                  </div>
                  <ArrowRight className="size-4 text-white/20" />
                  <div className={`flex-1 ${dist.currentStep >= 3 ? "opacity-100" : "opacity-30"}`}>
                    <Lock className={`size-6 mx-auto mb-1 ${dist.currentStep >= 3 ? "text-emerald-400" : "text-white/30"}`} />
                    <p className="text-xs font-medium text-emerald-400">Step 3: Lock Deal</p>
                    <p className="text-[10px] text-white/50">24hr exclusive hold</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function DistributionsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Send className="size-6 text-indigo-400" />
            Deal Distributions
          </h1>
          <p className="text-white/50 text-sm">3-Step Protected Funnel with Smart Buyer Tiers</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-white/10 bg-white/5 text-white/70 hover:text-white hover:bg-white/10">
            <RefreshCw className="size-4 mr-2" />
            Refresh
          </Button>
          <Button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white">
            <Zap className="size-4 mr-2" />
            New Blast
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className={`bg-${stat.color}-500/10 border-${stat.color}-500/20`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm text-white/50">{stat.label}</p>
                    <p className="text-2xl font-bold text-white mt-1">
                      {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
                    </p>
                    <p className={`text-xs text-${stat.color}-400 mt-1`}>{stat.trend}</p>
                  </div>
                  <div className={`size-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center`}>
                    <stat.icon className={`size-6 text-${stat.color}-400`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="funnel" className="space-y-4">
        <TabsList className="bg-white/5 border border-white/10">
          <TabsTrigger value="funnel" className="data-[state=active]:bg-indigo-500/20 data-[state=active]:text-indigo-400">
            <Shield className="size-4 mr-2" />
            3-Step Funnel
          </TabsTrigger>
          <TabsTrigger value="tiers" className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400">
            <Crown className="size-4 mr-2" />
            Buyer Tiers
          </TabsTrigger>
          <TabsTrigger value="active" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
            <BarChart3 className="size-4 mr-2" />
            Active Distributions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="funnel" className="mt-6">
          <Card className="bg-white/5 border-white/10 p-6">
            <ThreeStepFunnel />
          </Card>
        </TabsContent>

        <TabsContent value="tiers" className="mt-6">
          <Card className="bg-white/5 border-white/10 p-6">
            <BuyerTiers />
          </Card>
        </TabsContent>

        <TabsContent value="active" className="mt-6 space-y-4">
          {LIVE_DISTRIBUTIONS.map((dist) => (
            <DistributionCard key={dist.id} dist={dist} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
