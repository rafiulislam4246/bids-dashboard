"use client";

import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Send,
  MessageSquare,
  DollarSign,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import {
  GlowCard,
  TiltCard,
  NumberTicker,
  GradientText,
} from "@/components/motion";

// Performance Data
const WEEKLY_DATA = [
  { day: "Mon", sent: 45, responses: 12, interested: 4 },
  { day: "Tue", sent: 62, responses: 18, interested: 7 },
  { day: "Wed", sent: 38, responses: 9, interested: 3 },
  { day: "Thu", sent: 71, responses: 21, interested: 8 },
  { day: "Fri", sent: 55, responses: 15, interested: 5 },
  { day: "Sat", sent: 28, responses: 8, interested: 3 },
  { day: "Sun", sent: 12, responses: 4, interested: 2 },
];

const TOP_AREAS = [
  { name: "Cleveland", buyers: 847, responseRate: 28.5, deals: 12 },
  { name: "Columbus", buyers: 623, responseRate: 25.2, deals: 8 },
  { name: "Akron", buyers: 412, responseRate: 31.1, deals: 6 },
  { name: "Cincinnati", buyers: 389, responseRate: 22.8, deals: 5 },
  { name: "Toledo", buyers: 287, responseRate: 26.4, deals: 4 },
];

const PROPERTY_TYPES = [
  { type: "SFR", percentage: 68, count: 2208 },
  { type: "Duplex", percentage: 18, count: 584 },
  { type: "Multi-Family", percentage: 9, count: 292 },
  { type: "Townhouse", percentage: 5, count: 163 },
];

const KPI_CARDS = [
  {
    title: "Total Buyers",
    value: "3,247",
    numericValue: 3247,
    prefix: "",
    suffix: "",
    decimalPlaces: 0,
    change: "+12%",
    changeType: "positive",
    icon: Users,
    subtitle: "vs last month",
  },
  {
    title: "Messages Sent",
    value: "847",
    numericValue: 847,
    prefix: "",
    suffix: "",
    decimalPlaces: 0,
    change: "+23%",
    changeType: "positive",
    icon: Send,
    subtitle: "this month",
  },
  {
    title: "Response Rate",
    value: "24.8%",
    numericValue: 24.8,
    prefix: "",
    suffix: "%",
    decimalPlaces: 1,
    change: "+2.3%",
    changeType: "positive",
    icon: MessageSquare,
    subtitle: "avg this month",
  },
  {
    title: "Revenue",
    value: "$47,500",
    numericValue: 47500,
    prefix: "$",
    suffix: "",
    decimalPlaces: 0,
    change: "+15%",
    changeType: "positive",
    icon: DollarSign,
    subtitle: "from closed deals",
  },
];

function MiniBarChart({ data }: { data: typeof WEEKLY_DATA }) {
  const maxSent = Math.max(...data.map((d) => d.sent));

  return (
    <div className="flex items-end justify-between gap-2 h-32">
      {data.map((day) => (
        <div key={day.day} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full flex flex-col gap-0.5">
            <div
              className="w-full bg-orange-500/80 rounded-t"
              style={{ height: `${(day.sent / maxSent) * 80}px` }}
            />
            <div
              className="w-full bg-cyan-500/80 rounded"
              style={{ height: `${(day.responses / maxSent) * 80}px` }}
            />
            <div
              className="w-full bg-green-500/80 rounded-b"
              style={{ height: `${(day.interested / maxSent) * 80}px` }}
            />
          </div>
          <span className="text-xs text-white/40">{day.day}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Analytics" subtitle="Performance insights" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* KPI Cards - Horizontal scroll on mobile */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
            {KPI_CARDS.map((kpi, index) => (
              <motion.div
                key={kpi.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="min-w-[160px] sm:min-w-0 flex-shrink-0 sm:flex-shrink"
              >
                <GlowCard className="h-full">
                  <Card className="bg-transparent border-white/[0.06] h-full">
                    <CardContent className="p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        <div className="size-9 sm:size-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                          <kpi.icon className="size-4 sm:size-5 text-orange-400" />
                        </div>
                        <Badge
                          variant="secondary"
                          className={`${
                            kpi.changeType === "positive"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-red-500/20 text-red-400"
                          } border-0 text-[10px] sm:text-xs`}
                        >
                          {kpi.changeType === "positive" ? (
                            <TrendingUp className="size-3 mr-1" />
                          ) : (
                            <TrendingDown className="size-3 mr-1" />
                          )}
                          {kpi.change}
                        </Badge>
                      </div>
                      <p className="text-xl sm:text-2xl font-bold">
                        <NumberTicker
                          value={kpi.numericValue}
                          prefix={kpi.prefix}
                          suffix={kpi.suffix}
                          decimalPlaces={kpi.decimalPlaces}
                          delay={0.2 + index * 0.1}
                        />
                      </p>
                      <p className="text-xs sm:text-sm text-white/40 mt-1">{kpi.title}</p>
                    </CardContent>
                  </Card>
                </GlowCard>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Weekly Performance */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2"
            >
              <Card className="bg-[#0a0a0f] border-white/[0.06] h-full">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div>
                    <CardTitle className="text-base font-semibold">
                      <GradientText gradient="from-orange-400 via-pink-500 to-purple-500">
                        Weekly Performance
                      </GradientText>
                    </CardTitle>
                    <p className="text-sm text-white/40">Messages, responses & interested</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="size-2 rounded bg-orange-500" />
                      <span className="text-white/50">Sent</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-2 rounded bg-cyan-500" />
                      <span className="text-white/50">Responses</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-2 rounded bg-green-500" />
                      <span className="text-white/50">Interested</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <MiniBarChart data={WEEKLY_DATA} />
                </CardContent>
              </Card>
            </motion.div>

            {/* Property Types */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Card className="bg-[#0a0a0f] border-white/[0.06] h-full">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold">
                    <GradientText gradient="from-cyan-400 via-blue-500 to-purple-500">
                      Buyer Property Types
                    </GradientText>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {PROPERTY_TYPES.map((type, index) => (
                    <motion.div
                      key={type.type}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm">{type.type}</span>
                        <span className="text-sm text-white/50">{type.count} buyers</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-orange-500 to-pink-600 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${type.percentage}%` }}
                          transition={{ duration: 0.8, delay: 0.8 + index * 0.1, ease: "easeOut" as const }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Top Markets */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Card className="mt-4 sm:mt-6 bg-[#0a0a0f] border-white/[0.06]">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm sm:text-base font-semibold">
                  <GradientText gradient="from-green-400 via-emerald-500 to-cyan-500">
                    Top Markets
                  </GradientText>
                </CardTitle>
                <Button variant="ghost" size="sm" className="text-orange-400 hover:text-orange-300 hover:bg-orange-500/10 text-xs sm:text-sm">
                  View All
                </Button>
              </CardHeader>
              <CardContent className="overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0 sm:overflow-visible">
                <div className="flex gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:gap-4 min-w-max sm:min-w-0">
                  {TOP_AREAS.map((area, idx) => (
                    <motion.div
                      key={area.name}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.7 + idx * 0.1 }}
                      className="min-w-[140px] sm:min-w-0"
                    >
                      <TiltCard tiltAmount={8}>
                        <Card className="bg-white/[0.02] border-white/[0.06]">
                          <CardContent className="p-3 sm:p-4">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-lg font-bold text-white/30">#{idx + 1}</span>
                              <Badge
                                variant="secondary"
                                className="bg-green-500/20 text-green-400 border-0 text-xs"
                              >
                                {area.responseRate}%
                              </Badge>
                            </div>
                            <p className="font-semibold">{area.name}</p>
                            <p className="text-sm text-white/40">{area.buyers} buyers</p>
                            <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                              <span className="text-xs text-white/40">Deals closed</span>
                              <span className="font-bold text-green-400">{area.deals}</span>
                            </div>
                          </CardContent>
                        </Card>
                      </TiltCard>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <GlowCard glowColor="rgba(249, 115, 22, 0.4)">
                <Card className="bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm text-white/50">Best Day</p>
                        <p className="text-xl sm:text-2xl font-bold">Thursday</p>
                        <p className="text-xs sm:text-sm text-green-400 mt-1">31% higher response</p>
                      </div>
                      <Calendar className="size-8 sm:size-10 text-orange-400/50" />
                    </div>
                  </CardContent>
                </Card>
              </GlowCard>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <GlowCard glowColor="rgba(168, 85, 247, 0.4)">
                <Card className="bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm text-white/50">Best Time</p>
                        <p className="text-xl sm:text-2xl font-bold">10:30 AM</p>
                        <p className="text-xs sm:text-sm text-green-400 mt-1">Peak engagement</p>
                      </div>
                      <BarChart3 className="size-8 sm:size-10 text-purple-400/50" />
                    </div>
                  </CardContent>
                </Card>
              </GlowCard>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <GlowCard glowColor="rgba(6, 182, 212, 0.4)">
                <Card className="bg-gradient-to-br from-cyan-500/10 to-transparent border-cyan-500/20">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm text-white/50">Avg Deal Close</p>
                        <p className="text-xl sm:text-2xl font-bold">4.2 days</p>
                        <p className="text-xs sm:text-sm text-green-400 mt-1">From first blast</p>
                      </div>
                      <ArrowUpRight className="size-8 sm:size-10 text-cyan-400/50" />
                    </div>
                  </CardContent>
                </Card>
              </GlowCard>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
