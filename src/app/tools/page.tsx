"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Search,
  UserSearch,
  FileStack,
  Car,
  Calculator,
  FileCheck,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  Clock,
  CheckCircle2,
  Play,
  Pause,
  Settings,
  ArrowRight,
  Sparkles,
  Target,
  Send,
  RefreshCw,
  MapPin,
  Building,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Plus,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { TiltCard, GlowCard, NumberTicker, BorderBeam } from "@/components/motion";

// Skip Trace Results Mock
const SKIP_TRACE_RESULTS = [
  { id: "1", name: "Robert Martinez", address: "1234 Oak St, Cleveland", phone: "+1 (216) 555-0111", email: "rmartinez@email.com", status: "found", confidence: 95 },
  { id: "2", name: "Jennifer Thompson", address: "567 Maple Ave, Parma", phone: "+1 (216) 555-0222", email: null, status: "partial", confidence: 72 },
  { id: "3", name: "William Davis", address: "890 Pine Rd, Akron", phone: null, email: null, status: "not_found", confidence: 0 },
];

// Follow-up Sequences Mock
const SEQUENCES = [
  {
    id: "1",
    name: "New Lead - 7 Day Drip",
    type: "sms",
    steps: 5,
    activeLeads: 127,
    completed: 892,
    responseRate: 12.4,
    status: "active",
  },
  {
    id: "2",
    name: "Cold Lead Revival",
    type: "email",
    steps: 4,
    activeLeads: 45,
    completed: 234,
    responseRate: 8.2,
    status: "active",
  },
  {
    id: "3",
    name: "Post-Offer Follow-up",
    type: "sms",
    steps: 3,
    activeLeads: 18,
    completed: 156,
    responseRate: 24.5,
    status: "active",
  },
  {
    id: "4",
    name: "Buyer Nurture Sequence",
    type: "email",
    steps: 6,
    activeLeads: 0,
    completed: 89,
    responseRate: 15.3,
    status: "paused",
  },
];

// Appointments Mock
const APPOINTMENTS = [
  { id: "1", property: "1234 Oak St", seller: "Robert Martinez", date: "Today", time: "2:00 PM", type: "Property Visit", status: "confirmed" },
  { id: "2", property: "567 Maple Ave", seller: "Jennifer Thompson", date: "Today", time: "4:30 PM", type: "Signing", status: "pending" },
  { id: "3", property: "890 Pine Rd", seller: "William Davis", date: "Tomorrow", time: "10:00 AM", type: "Property Visit", status: "confirmed" },
  { id: "4", property: "321 Elm St", seller: "Patricia Wilson", date: "Mar 18", time: "1:00 PM", type: "Closing", status: "confirmed" },
];

// D4D Routes Mock
const D4D_ROUTES = [
  { id: "1", name: "Cleveland Heights Route", properties: 47, date: "Mar 12", distance: "12.3 mi", hotLeads: 8 },
  { id: "2", name: "Lakewood Circuit", properties: 32, date: "Mar 10", distance: "8.7 mi", hotLeads: 5 },
  { id: "3", name: "Parma Industrial", properties: 28, date: "Mar 8", distance: "6.2 mi", hotLeads: 3 },
];

// List Stacking Mock
const STACKED_LISTS = [
  { name: "Probate + Tax Lien", count: 342, overlap: 89, hotness: "high" },
  { name: "Absentee + Vacant", count: 567, overlap: 156, hotness: "high" },
  { name: "Pre-Foreclosure + Code Violation", count: 234, overlap: 45, hotness: "medium" },
];

const TOOLS = [
  { id: "skip-trace", name: "Skip Tracing", icon: UserSearch, description: "Find owner contact info", color: "orange" },
  { id: "list-stack", name: "List Stacking", icon: FileStack, description: "Combine motivated seller lists", color: "purple" },
  { id: "d4d", name: "Driving for Dollars", icon: Car, description: "Route tracking & property tagging", color: "green" },
  { id: "sequences", name: "Follow-up Sequences", icon: RefreshCw, description: "Automated drip campaigns", color: "blue" },
  { id: "scheduler", name: "Appointment Scheduler", icon: Calendar, description: "Property visit booking", color: "cyan" },
  { id: "pof", name: "POF Generator", icon: FileCheck, description: "Proof of Funds letters", color: "yellow" },
];

// Color mappings for dynamic glow effects
const GLOW_COLORS: Record<string, string> = {
  orange: "rgba(249, 115, 22, 0.4)",
  purple: "rgba(168, 85, 247, 0.4)",
  green: "rgba(34, 197, 94, 0.4)",
  blue: "rgba(59, 130, 246, 0.4)",
  cyan: "rgba(6, 182, 212, 0.4)",
  yellow: "rgba(234, 179, 8, 0.4)",
};

function getStatusBadge(status: string) {
  const styles: Record<string, string> = {
    active: "bg-green-500/20 text-green-400 border-green-500/30",
    paused: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    found: "bg-green-500/20 text-green-400",
    partial: "bg-yellow-500/20 text-yellow-400",
    not_found: "bg-red-500/20 text-red-400",
    confirmed: "bg-green-500/20 text-green-400",
    pending: "bg-yellow-500/20 text-yellow-400",
  };

  return (
    <Badge className={`${styles[status]} border-0`}>
      {status.replace("_", " ").charAt(0).toUpperCase() + status.replace("_", " ").slice(1)}
    </Badge>
  );
}

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const toolContentVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeOut" as const } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2, ease: "easeIn" as const } },
};

export default function ToolsPage() {
  const [activeTool, setActiveTool] = useState<string>("skip-trace");
  const [skipTraceInput, setSkipTraceInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const activeToolData = TOOLS.find(t => t.id === activeTool);
  const activeGlowColor = activeToolData ? GLOW_COLORS[activeToolData.color] : GLOW_COLORS.orange;

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Tools" subtitle="Automation & productivity tools" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Tools Grid with TiltCard effect */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            {TOOLS.map((tool, index) => (
              <TiltCard key={tool.id} tiltAmount={8}>
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  onClick={() => setActiveTool(tool.id)}
                  className={`relative p-4 rounded-xl border transition-all text-left w-full overflow-hidden ${
                    activeTool === tool.id
                      ? `bg-${tool.color}-500/20 border-${tool.color}-500/50`
                      : "bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1]"
                  }`}
                >
                  {/* Active tool glow effect */}
                  {activeTool === tool.id && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{
                          background: `radial-gradient(circle at center, ${GLOW_COLORS[tool.color]}, transparent 70%)`,
                        }}
                      />
                      <BorderBeam
                        size={100}
                        duration={8}
                        colorFrom={tool.color === "orange" ? "#f97316" : tool.color === "purple" ? "#a855f7" : tool.color === "green" ? "#22c55e" : tool.color === "blue" ? "#3b82f6" : tool.color === "cyan" ? "#06b6d4" : "#eab308"}
                        colorTo={tool.color === "orange" ? "#ec4899" : tool.color === "purple" ? "#ec4899" : tool.color === "green" ? "#10b981" : tool.color === "blue" ? "#8b5cf6" : tool.color === "cyan" ? "#3b82f6" : "#f97316"}
                      />
                    </>
                  )}
                  <div className={`relative z-10 size-10 rounded-lg bg-${tool.color}-500/20 flex items-center justify-center mb-2`}>
                    <tool.icon className={`size-5 text-${tool.color}-400`} />
                  </div>
                  <p className="relative z-10 font-medium text-sm">{tool.name}</p>
                  <p className="relative z-10 text-[10px] text-white/40 mt-0.5">{tool.description}</p>
                </motion.button>
              </TiltCard>
            ))}
          </div>

          {/* Tool Content with AnimatePresence */}
          <AnimatePresence mode="wait">
            {/* Skip Tracing Tool */}
            {activeTool === "skip-trace" && (
              <motion.div
                key="skip-trace"
                variants={toolContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <UserSearch className="size-5 text-orange-400" />
                      Skip Trace Lookup
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3 mb-4">
                      <Input
                        placeholder="Enter address or upload CSV..."
                        value={skipTraceInput}
                        onChange={(e) => setSkipTraceInput(e.target.value)}
                        className="flex-1 bg-white/[0.04] border-white/[0.08]"
                      />
                      <Button className="bg-gradient-to-r from-orange-500 to-pink-600 text-white border-0">
                        <Search className="size-4 mr-2" />
                        Skip Trace
                      </Button>
                      <Button variant="outline" className="border-white/[0.08]">
                        Upload CSV
                      </Button>
                    </div>

                    {/* Stats with GlowCard and NumberTicker */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <GlowCard glowColor="rgba(34, 197, 94, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Credits Remaining</p>
                          <p className="text-2xl font-bold text-green-400">
                            <NumberTicker value={2450} className="text-green-400" />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(255, 255, 255, 0.2)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Traces Today</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={127} />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(6, 182, 212, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Hit Rate</p>
                          <p className="text-2xl font-bold text-cyan-400">
                            <NumberTicker value={78} suffix="%" className="text-cyan-400" />
                          </p>
                        </div>
                      </GlowCard>
                    </div>

                    <h4 className="font-medium mb-3">Recent Results</h4>
                    {/* Staggered fade-in for results list */}
                    <motion.div
                      className="space-y-2"
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {SKIP_TRACE_RESULTS.map((result, index) => (
                        <motion.div
                          key={result.id}
                          variants={itemVariants}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`size-10 rounded-lg ${result.status === "found" ? "bg-green-500/20" : result.status === "partial" ? "bg-yellow-500/20" : "bg-red-500/20"} flex items-center justify-center`}>
                              <UserSearch className={`size-5 ${result.status === "found" ? "text-green-400" : result.status === "partial" ? "text-yellow-400" : "text-red-400"}`} />
                            </div>
                            <div>
                              <p className="font-medium">{result.name}</p>
                              <p className="text-xs text-white/40">{result.address}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm">{result.phone || "No phone"}</p>
                              <p className="text-xs text-white/40">{result.email || "No email"}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-white/40">Confidence</p>
                              <p className={`font-bold ${result.confidence >= 80 ? "text-green-400" : result.confidence >= 50 ? "text-yellow-400" : "text-red-400"}`}>
                                {result.confidence}%
                              </p>
                            </div>
                            {getStatusBadge(result.status)}
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* List Stacking Tool */}
            {activeTool === "list-stack" && (
              <motion.div
                key="list-stack"
                variants={toolContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <FileStack className="size-5 text-purple-400" />
                        List Stacking
                      </CardTitle>
                      <Button className="bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0">
                        <Plus className="size-4 mr-2" />
                        New Stack
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Stats with GlowCard and NumberTicker */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      <GlowCard glowColor="rgba(168, 85, 247, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Total Lists</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={12} />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(168, 85, 247, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Total Records</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={24567} />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(249, 115, 22, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Stacked (2+ Lists)</p>
                          <p className="text-2xl font-bold text-orange-400">
                            <NumberTicker value={1143} className="text-orange-400" />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(239, 68, 68, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Super Stack (3+)</p>
                          <p className="text-2xl font-bold text-red-400">
                            <NumberTicker value={289} className="text-red-400" />
                          </p>
                        </div>
                      </GlowCard>
                    </div>

                    <h4 className="font-medium mb-3">Active Stacks</h4>
                    <motion.div
                      className="space-y-3"
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {STACKED_LISTS.map((stack, i) => (
                        <motion.div
                          key={i}
                          variants={itemVariants}
                          className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-colors"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold">{stack.name}</h4>
                              <Badge className={`${stack.hotness === "high" ? "bg-red-500/20 text-red-400" : "bg-yellow-500/20 text-yellow-400"} border-0`}>
                                {stack.hotness === "high" ? "Hot" : "Warm"}
                              </Badge>
                            </div>
                            <Button variant="outline" size="sm" className="border-white/[0.08]">
                              <Eye className="size-4 mr-1" />
                              View List
                            </Button>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div>
                              <p className="text-xs text-white/40">Total Records</p>
                              <p className="font-bold">{stack.count.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-xs text-white/40">Overlap Found</p>
                              <p className="font-bold text-green-400">{stack.overlap}</p>
                            </div>
                            <div>
                              <p className="text-xs text-white/40">Stack Rate</p>
                              <p className="font-bold text-cyan-400">{((stack.overlap / stack.count) * 100).toFixed(1)}%</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* D4D Tool */}
            {activeTool === "d4d" && (
              <motion.div
                key="d4d"
                variants={toolContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Car className="size-5 text-green-400" />
                        Driving for Dollars
                      </CardTitle>
                      <Button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0">
                        <Plus className="size-4 mr-2" />
                        Start New Route
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Stats with GlowCard and NumberTicker */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      <GlowCard glowColor="rgba(34, 197, 94, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Total Routes</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={23} />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(34, 197, 94, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Properties Tagged</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={847} />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(249, 115, 22, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Hot Leads Found</p>
                          <p className="text-2xl font-bold text-orange-400">
                            <NumberTicker value={89} className="text-orange-400" />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(34, 197, 94, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Miles Driven</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={234} suffix=" mi" />
                          </p>
                        </div>
                      </GlowCard>
                    </div>

                    <h4 className="font-medium mb-3">Recent Routes</h4>
                    <motion.div
                      className="space-y-3"
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {D4D_ROUTES.map((route, index) => (
                        <motion.div
                          key={route.id}
                          variants={itemVariants}
                          className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                              <MapPin className="size-5 text-green-400" />
                            </div>
                            <div>
                              <p className="font-medium">{route.name}</p>
                              <p className="text-xs text-white/40">{route.date} - {route.distance}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-center">
                              <p className="font-bold">{route.properties}</p>
                              <p className="text-[10px] text-white/40">Properties</p>
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-orange-400">{route.hotLeads}</p>
                              <p className="text-[10px] text-white/40">Hot Leads</p>
                            </div>
                            <Button variant="outline" size="sm" className="border-white/[0.08]">
                              View Map
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Follow-up Sequences */}
            {activeTool === "sequences" && (
              <motion.div
                key="sequences"
                variants={toolContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <RefreshCw className="size-5 text-blue-400" />
                        Follow-up Sequences
                      </CardTitle>
                      <Button className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white border-0">
                        <Plus className="size-4 mr-2" />
                        New Sequence
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Stats with GlowCard and NumberTicker */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      <GlowCard glowColor="rgba(59, 130, 246, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Active Sequences</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={4} />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(59, 130, 246, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Leads in Sequences</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={190} />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(59, 130, 246, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Messages Sent Today</p>
                          <p className="text-2xl font-bold text-blue-400">
                            <NumberTicker value={234} className="text-blue-400" />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(34, 197, 94, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Avg Response Rate</p>
                          <p className="text-2xl font-bold text-green-400">
                            <NumberTicker value={15.1} decimalPlaces={1} suffix="%" className="text-green-400" />
                          </p>
                        </div>
                      </GlowCard>
                    </div>

                    <motion.div
                      className="space-y-3"
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {SEQUENCES.map((seq, index) => (
                        <motion.div
                          key={seq.id}
                          variants={itemVariants}
                          className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`size-10 rounded-lg ${seq.type === "sms" ? "bg-green-500/20" : "bg-blue-500/20"} flex items-center justify-center`}>
                                {seq.type === "sms" ? <MessageSquare className="size-5 text-green-400" /> : <Mail className="size-5 text-blue-400" />}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-semibold">{seq.name}</p>
                                  {getStatusBadge(seq.status)}
                                </div>
                                <p className="text-xs text-white/40">{seq.steps} steps - {seq.type.toUpperCase()}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="icon" className="size-8">
                                {seq.status === "active" ? <Pause className="size-4" /> : <Play className="size-4" />}
                              </Button>
                              <Button variant="ghost" size="icon" className="size-8">
                                <Settings className="size-4" />
                              </Button>
                            </div>
                          </div>
                          <div className="grid grid-cols-4 gap-4">
                            <div>
                              <p className="text-xs text-white/40">Active Leads</p>
                              <p className="font-bold text-orange-400">{seq.activeLeads}</p>
                            </div>
                            <div>
                              <p className="text-xs text-white/40">Completed</p>
                              <p className="font-bold">{seq.completed}</p>
                            </div>
                            <div>
                              <p className="text-xs text-white/40">Response Rate</p>
                              <p className="font-bold text-green-400">{seq.responseRate}%</p>
                            </div>
                            <div>
                              <Progress value={seq.responseRate * 4} className="mt-2" />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Appointment Scheduler */}
            {activeTool === "scheduler" && (
              <motion.div
                key="scheduler"
                variants={toolContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Calendar className="size-5 text-cyan-400" />
                        Appointment Scheduler
                      </CardTitle>
                      <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-0">
                        <Plus className="size-4 mr-2" />
                        New Appointment
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Stats with GlowCard and NumberTicker */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      <GlowCard glowColor="rgba(6, 182, 212, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Today</p>
                          <p className="text-2xl font-bold text-cyan-400">
                            <NumberTicker value={4} className="text-cyan-400" />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(6, 182, 212, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">This Week</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={12} />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(34, 197, 94, 0.4)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Confirmed</p>
                          <p className="text-2xl font-bold text-green-400">
                            <NumberTicker value={89} suffix="%" className="text-green-400" />
                          </p>
                        </div>
                      </GlowCard>
                      <GlowCard glowColor="rgba(6, 182, 212, 0.3)">
                        <div className="p-4">
                          <p className="text-xs text-white/40 mb-1">Show Rate</p>
                          <p className="text-2xl font-bold">
                            <NumberTicker value={92} suffix="%" />
                          </p>
                        </div>
                      </GlowCard>
                    </div>

                    <h4 className="font-medium mb-3">Upcoming Appointments</h4>
                    <motion.div
                      className="space-y-2"
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {APPOINTMENTS.map((apt, index) => (
                        <motion.div
                          key={apt.id}
                          variants={itemVariants}
                          className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="size-12 rounded-lg bg-cyan-500/20 flex flex-col items-center justify-center">
                              <p className="text-[10px] text-cyan-400">{apt.date}</p>
                              <p className="text-sm font-bold text-cyan-400">{apt.time}</p>
                            </div>
                            <div>
                              <p className="font-medium">{apt.property}</p>
                              <p className="text-xs text-white/40">{apt.seller} - {apt.type}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {getStatusBadge(apt.status)}
                            <Button variant="outline" size="sm" className="border-white/[0.08]">
                              Reschedule
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* POF Generator */}
            {activeTool === "pof" && (
              <motion.div
                key="pof"
                variants={toolContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <FileCheck className="size-5 text-yellow-400" />
                      Proof of Funds Generator
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid lg:grid-cols-2 gap-6">
                      <motion.div
                        className="space-y-4"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <div>
                          <label className="text-sm text-white/60 mb-2 block">Buyer/Company Name</label>
                          <Input placeholder="Enter name..." className="bg-white/[0.04] border-white/[0.08]" />
                        </div>
                        <div>
                          <label className="text-sm text-white/60 mb-2 block">Property Address</label>
                          <Input placeholder="Enter property address..." className="bg-white/[0.04] border-white/[0.08]" />
                        </div>
                        <div>
                          <label className="text-sm text-white/60 mb-2 block">Purchase Amount</label>
                          <Input placeholder="$150,000" className="bg-white/[0.04] border-white/[0.08]" />
                        </div>
                        <div>
                          <label className="text-sm text-white/60 mb-2 block">Funds Available</label>
                          <Input placeholder="$200,000" className="bg-white/[0.04] border-white/[0.08]" />
                        </div>
                        <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-white border-0">
                          <FileCheck className="size-4 mr-2" />
                          Generate POF Letter
                        </Button>
                      </motion.div>

                      <motion.div
                        className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-semibold">Preview</h4>
                          <Badge className="bg-yellow-500/20 text-yellow-400 border-0">Template A</Badge>
                        </div>
                        <div className="aspect-[8.5/11] bg-white rounded-lg p-6 text-black text-xs">
                          <div className="text-center mb-4">
                            <p className="font-bold text-lg">PROOF OF FUNDS</p>
                            <p className="text-gray-500">Letter of Verification</p>
                          </div>
                          <div className="space-y-3 text-gray-700">
                            <p>Date: {new Date().toLocaleDateString()}</p>
                            <p>To Whom It May Concern,</p>
                            <p>This letter serves as verification that <strong>[Buyer Name]</strong> has readily available funds in the amount of <strong>$[Amount]</strong> to complete the purchase of the property located at:</p>
                            <p className="pl-4 border-l-2 border-gray-300">[Property Address]</p>
                            <p>These funds are liquid and available for immediate use in a real estate transaction.</p>
                            <div className="mt-8 pt-4 border-t">
                              <p>Authorized Signature: _________________</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <motion.div
                      className="mt-6 pt-6 border-t border-white/[0.06]"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h4 className="font-medium mb-3">Recently Generated</h4>
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        {["1234 Oak St - $150K", "567 Maple Ave - $120K", "890 Pine Rd - $95K", "321 Elm St - $200K"].map((item, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + i * 0.05 }}
                            className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between hover:bg-white/[0.04] transition-colors"
                          >
                            <span className="text-sm truncate">{item}</span>
                            <Button variant="ghost" size="icon" className="size-6">
                              <Send className="size-3" />
                            </Button>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
