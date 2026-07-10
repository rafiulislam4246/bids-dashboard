"use client";

import { useState, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Home,
  Users,
  MessageSquare,
  CheckCircle2,
  Clock,
  TrendingUp,
  Eye,
  MoreHorizontal,
  Filter,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { GlowCard, BorderBeam, NumberTicker, TiltCard } from "@/components/motion";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

const tableRowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05,
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  }),
};

const expandedRowVariants = {
  hidden: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.3,
      ease: "easeInOut" as const,
    },
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.3,
      ease: "easeInOut" as const,
    },
  },
};

const badgePulseVariants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

// Mock Distributions Data
const DISTRIBUTIONS = [
  {
    id: "1",
    property: "1423 Oak Street",
    city: "Cleveland, OH",
    sentAt: "2 hours ago",
    buyersSent: 47,
    delivered: 45,
    opened: 38,
    responses: 12,
    interested: 5,
    status: "active",
    responseRate: 25.5,
  },
  {
    id: "2",
    property: "892 Maple Avenue",
    city: "Akron, OH",
    sentAt: "5 hours ago",
    buyersSent: 31,
    delivered: 31,
    opened: 24,
    responses: 8,
    interested: 3,
    status: "active",
    responseRate: 25.8,
  },
  {
    id: "3",
    property: "2156 Pine Road",
    city: "Columbus, OH",
    sentAt: "1 day ago",
    buyersSent: 62,
    delivered: 60,
    opened: 51,
    responses: 19,
    interested: 7,
    status: "closed",
    responseRate: 30.6,
  },
  {
    id: "4",
    property: "445 Birch Lane",
    city: "Toledo, OH",
    sentAt: "3 days ago",
    buyersSent: 28,
    delivered: 28,
    opened: 22,
    responses: 11,
    interested: 4,
    status: "closed",
    responseRate: 39.3,
  },
  {
    id: "5",
    property: "789 Cedar Court",
    city: "Cincinnati, OH",
    sentAt: "5 days ago",
    buyersSent: 55,
    delivered: 53,
    opened: 41,
    responses: 15,
    interested: 6,
    status: "closed",
    responseRate: 27.3,
  },
];

// Response details for expanded view
const RESPONSES = [
  { buyer: "Mike Johnson", status: "interested", time: "1 hour ago", avatar: "MJ" },
  { buyer: "Sarah Williams", status: "interested", time: "1.5 hours ago", avatar: "SW" },
  { buyer: "David Chen", status: "responded", time: "1.5 hours ago", avatar: "DC" },
  { buyer: "Emily Brown", status: "interested", time: "2 hours ago", avatar: "EB" },
  { buyer: "James Wilson", status: "responded", time: "2 hours ago", avatar: "JW" },
];

const STATS = [
  { label: "Total Sent", value: 847, icon: Send, color: "orange", change: "+52 this week" },
  { label: "Avg Response", value: 24.8, icon: MessageSquare, color: "cyan", change: "+2.3%", suffix: "%" },
  { label: "Total Interested", value: 127, icon: CheckCircle2, color: "green", change: "+18" },
  { label: "Deals Closed", value: 23, icon: TrendingUp, color: "purple", change: "+3" },
];

// Shimmer gradient keyframes for progress bars
const shimmerVariants = {
  initial: { backgroundPosition: "-200% 0" },
  animate: {
    backgroundPosition: "200% 0",
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "linear" as const,
    },
  },
};

export default function DistributionsPage() {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Distributions" subtitle="Track your deal distributions" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Stats - Horizontal scroll on mobile */}
          <motion.div
            className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {STATS.map((stat, index) => (
              <motion.div key={stat.label} variants={itemVariants}>
                <TiltCard tiltAmount={8}>
                  <Card className="bg-[#0a0a0f] border-white/[0.06] min-w-[140px] sm:min-w-0 flex-shrink-0 sm:flex-shrink hover:border-white/[0.12] transition-colors duration-300">
                    <CardContent className="p-3 sm:p-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm text-white/50 truncate">{stat.label}</p>
                          <p className="text-xl sm:text-2xl font-bold mt-1">
                            <NumberTicker
                              value={stat.value}
                              suffix={stat.suffix || ""}
                              decimalPlaces={stat.suffix === "%" ? 1 : 0}
                              delay={index * 0.1}
                            />
                          </p>
                          <motion.p
                            className="text-[10px] sm:text-xs text-green-400 mt-1"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                          >
                            {stat.change}
                          </motion.p>
                        </div>
                        <motion.div
                          className={`size-10 sm:size-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center flex-shrink-0`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring" as const, stiffness: 400, damping: 10 }}
                        >
                          <stat.icon className={`size-5 sm:size-6 text-${stat.color}-400`} />
                        </motion.div>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Actions */}
          <motion.div
            className="flex items-center justify-between gap-3 mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]">
              <Filter className="size-4 mr-2" />
              <span className="hidden sm:inline">All Distributions</span>
              <span className="sm:hidden">Filter</span>
            </Button>
            <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]">
              <RefreshCw className="size-4 mr-2" />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          </motion.div>

          {/* Distributions Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <GlowCard glowColor="rgba(249, 115, 22, 0.3)">
              <Card className="bg-transparent border-0">
                <CardContent className="p-0 overflow-x-auto">
                  <Table className="min-w-[800px]">
                    <TableHeader>
                      <TableRow className="border-white/[0.06] hover:bg-transparent">
                        <TableHead className="text-white/50 font-medium">Property</TableHead>
                        <TableHead className="text-white/50 font-medium">Sent</TableHead>
                        <TableHead className="text-white/50 font-medium text-center">Delivered</TableHead>
                        <TableHead className="text-white/50 font-medium text-center">Opened</TableHead>
                        <TableHead className="text-white/50 font-medium text-center">Responses</TableHead>
                        <TableHead className="text-white/50 font-medium text-center">Interested</TableHead>
                        <TableHead className="text-white/50 font-medium text-center">Rate</TableHead>
                        <TableHead className="text-white/50 font-medium">Status</TableHead>
                        <TableHead className="text-white/50 font-medium"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {DISTRIBUTIONS.map((dist, index) => (
                        <Fragment key={dist.id}>
                          <motion.tr
                            className={`border-white/[0.06] hover:bg-white/[0.02] cursor-pointer relative ${dist.status === "active" ? "overflow-hidden" : ""}`}
                            variants={tableRowVariants}
                            initial="hidden"
                            animate="visible"
                            custom={index}
                            onClick={() => setExpandedRow(expandedRow === dist.id ? null : dist.id)}
                            whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
                          >
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <motion.div
                                  className="size-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-pink-600/20 flex items-center justify-center"
                                  whileHover={{ scale: 1.1 }}
                                  transition={{ type: "spring" as const, stiffness: 400, damping: 10 }}
                                >
                                  <Home className="size-5 text-orange-400" />
                                </motion.div>
                                <div>
                                  <p className="font-medium">{dist.property}</p>
                                  <p className="text-xs text-white/40">{dist.city}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm text-white/50">{dist.sentAt}</TableCell>
                            <TableCell className="text-center">
                              <span className="font-medium">{dist.delivered}</span>
                              <span className="text-white/30">/{dist.buyersSent}</span>
                            </TableCell>
                            <TableCell className="text-center text-purple-400 font-medium">{dist.opened}</TableCell>
                            <TableCell className="text-center text-cyan-400 font-medium">{dist.responses}</TableCell>
                            <TableCell className="text-center text-green-400 font-bold">{dist.interested}</TableCell>
                            <TableCell className="text-center">
                              <motion.div
                                variants={badgePulseVariants}
                                initial="initial"
                                animate={dist.responseRate >= 30 ? "animate" : "initial"}
                              >
                                <Badge
                                  variant="secondary"
                                  className={`${
                                    dist.responseRate >= 30
                                      ? "bg-green-500/20 text-green-400"
                                      : dist.responseRate >= 20
                                      ? "bg-yellow-500/20 text-yellow-400"
                                      : "bg-white/10 text-white/50"
                                  } border-0`}
                                >
                                  {dist.responseRate.toFixed(1)}%
                                </Badge>
                              </motion.div>
                            </TableCell>
                            <TableCell>
                              <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 10 }}
                              >
                                <Badge
                                  variant="outline"
                                  className={`${
                                    dist.status === "active"
                                      ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                                      : "bg-green-500/20 text-green-400 border-green-500/30"
                                  }`}
                                >
                                  {dist.status === "active" ? "Active" : "Closed"}
                                </Badge>
                              </motion.div>
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="icon" className="size-8 text-white/40 hover:text-white">
                                <Eye className="size-4" />
                              </Button>
                            </TableCell>
                            {/* Border Beam for active distributions */}
                            {dist.status === "active" && (
                              <BorderBeam
                                size={100}
                                duration={8}
                                delay={index * 2}
                                colorFrom="#f97316"
                                colorTo="#ec4899"
                                borderWidth={1}
                              />
                            )}
                          </motion.tr>
                          {/* Expanded Row */}
                          <AnimatePresence>
                            {expandedRow === dist.id && (
                              <motion.tr
                                className="bg-white/[0.02] border-white/[0.06]"
                                variants={expandedRowVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                              >
                                <TableCell colSpan={9} className="p-0">
                                  <motion.div
                                    className="p-4"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                  >
                                    <div className="flex gap-6">
                                      {/* Response Timeline */}
                                      <div className="flex-1">
                                        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                                          <MessageSquare className="size-4 text-orange-400" />
                                          Recent Responses
                                        </h4>
                                        <div className="space-y-2">
                                          {RESPONSES.map((response, idx) => (
                                            <motion.div
                                              key={idx}
                                              className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/[0.04]"
                                              initial={{ opacity: 0, x: -20 }}
                                              animate={{ opacity: 1, x: 0 }}
                                              transition={{ delay: 0.3 + idx * 0.1 }}
                                              whileHover={{ x: 4 }}
                                            >
                                              <Avatar className="size-8">
                                                <AvatarFallback className="bg-gradient-to-br from-orange-500/50 to-pink-600/50 text-white text-xs">
                                                  {response.avatar}
                                                </AvatarFallback>
                                              </Avatar>
                                              <div className="flex-1">
                                                <p className="text-sm font-medium">{response.buyer}</p>
                                                <p className="text-xs text-white/40">{response.time}</p>
                                              </div>
                                              <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ delay: 0.4 + idx * 0.1, type: "spring" as const, stiffness: 200 }}
                                              >
                                                <Badge
                                                  variant="outline"
                                                  className={`${
                                                    response.status === "interested"
                                                      ? "bg-green-500/20 text-green-400 border-green-500/30"
                                                      : "bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                                                  }`}
                                                >
                                                  {response.status === "interested" ? "Interested" : "Responded"}
                                                </Badge>
                                              </motion.div>
                                            </motion.div>
                                          ))}
                                        </div>
                                      </div>

                                      {/* Stats Breakdown */}
                                      <div className="w-64">
                                        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                                          <TrendingUp className="size-4 text-green-400" />
                                          Funnel Breakdown
                                        </h4>
                                        <div className="space-y-3">
                                          <motion.div
                                            className="flex items-center justify-between"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.3 }}
                                          >
                                            <span className="text-sm text-white/50">Sent</span>
                                            <span className="font-medium">{dist.buyersSent}</span>
                                          </motion.div>
                                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                              className="h-full rounded-full"
                                              style={{
                                                background: "linear-gradient(90deg, #f97316, #ec4899, #f97316)",
                                                backgroundSize: "200% 100%",
                                              }}
                                              initial={{ width: 0, backgroundPosition: "-200% 0" }}
                                              animate={{
                                                width: "100%",
                                                backgroundPosition: ["200% 0", "-200% 0"],
                                              }}
                                              transition={{
                                                width: { duration: 0.8, delay: 0.3 },
                                                backgroundPosition: { duration: 2, repeat: Infinity, ease: "linear" as const }
                                              }}
                                            />
                                          </div>
                                          <motion.div
                                            className="flex items-center justify-between"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.4 }}
                                          >
                                            <span className="text-sm text-white/50">Delivered</span>
                                            <span className="font-medium">{dist.delivered} ({((dist.delivered / dist.buyersSent) * 100).toFixed(0)}%)</span>
                                          </motion.div>
                                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                              className="h-full bg-purple-500 rounded-full"
                                              initial={{ width: 0 }}
                                              animate={{ width: `${(dist.delivered / dist.buyersSent) * 100}%` }}
                                              transition={{ duration: 0.8, delay: 0.4 }}
                                            />
                                          </div>
                                          <motion.div
                                            className="flex items-center justify-between"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.5 }}
                                          >
                                            <span className="text-sm text-white/50">Opened</span>
                                            <span className="font-medium">{dist.opened} ({((dist.opened / dist.buyersSent) * 100).toFixed(0)}%)</span>
                                          </motion.div>
                                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                              className="h-full bg-cyan-500 rounded-full"
                                              initial={{ width: 0 }}
                                              animate={{ width: `${(dist.opened / dist.buyersSent) * 100}%` }}
                                              transition={{ duration: 0.8, delay: 0.5 }}
                                            />
                                          </div>
                                          <motion.div
                                            className="flex items-center justify-between"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.6 }}
                                          >
                                            <span className="text-sm text-white/50">Responded</span>
                                            <span className="font-medium text-cyan-400">{dist.responses} ({dist.responseRate.toFixed(0)}%)</span>
                                          </motion.div>
                                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                              className="h-full rounded-full"
                                              style={{
                                                background: "linear-gradient(90deg, #22c55e, #10b981, #22c55e)",
                                                backgroundSize: "200% 100%",
                                              }}
                                              initial={{ width: 0, backgroundPosition: "-200% 0" }}
                                              animate={{
                                                width: `${dist.responseRate}%`,
                                                backgroundPosition: ["200% 0", "-200% 0"],
                                              }}
                                              transition={{
                                                width: { duration: 0.8, delay: 0.6 },
                                                backgroundPosition: { duration: 2, repeat: Infinity, ease: "linear" as const }
                                              }}
                                            />
                                          </div>
                                          <motion.div
                                            className="flex items-center justify-between pt-2 border-t border-white/10"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.7 }}
                                          >
                                            <span className="text-sm text-white/50">Interested</span>
                                            <motion.span
                                              className="font-bold text-green-400"
                                              initial={{ scale: 0 }}
                                              animate={{ scale: 1 }}
                                              transition={{ delay: 0.8, type: "spring" as const, stiffness: 200 }}
                                            >
                                              {dist.interested}
                                            </motion.span>
                                          </motion.div>
                                        </div>
                                      </div>
                                    </div>
                                  </motion.div>
                                </TableCell>
                              </motion.tr>
                            )}
                          </AnimatePresence>
                        </Fragment>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </GlowCard>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
