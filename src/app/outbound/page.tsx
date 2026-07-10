"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  PhoneCall,
  PhoneOff,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Voicemail,
  Calendar,
  Clock,
  User,
  MapPin,
  Play,
  SkipForward,
  X,
  CheckCircle2,
  XCircle,
  AlertCircle,
  TrendingUp,
  Users,
  Target,
  Flame,
  Snowflake,
  ThermometerSun,
  RotateCcw,
  Ban,
  MessageSquare,
  ArrowRight,
  Filter,
  RefreshCw,
  MoreVertical,
  ChevronRight,
  Headphones,
  Pause,
  Volume2,
  Bot,
  Zap,
  Activity,
  Radio,
  Mic,
  MicOff,
  Settings,
  BarChart3,
  DollarSign,
  Timer,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Brain,
  Wifi,
  WifiOff,
  CircleDot,
  Square,
  PlayCircle,
  StopCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import {
  GlowCard,
  BorderBeam,
  NumberTicker,
  TiltCard,
  Particles,
  ShinyButton,
} from "@/components/motion";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 24,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 200, damping: 20 },
  },
};

// ============ OUTBOUND DATA ============
const CALL_QUEUE = [
  {
    id: "1",
    name: "Mike Johnson",
    phone: "(216) 555-0142",
    address: "123 Main St, Cleveland",
    propertyType: "SFH",
    callNumber: 2,
    totalCalls: 6,
    dueTime: "Now",
    motivation: "high",
    source: "Probate",
    lastOutcome: "No Answer",
    notes: "Left VM, seemed interested in first call",
  },
  {
    id: "2",
    name: "Sarah Williams",
    phone: "(330) 555-0198",
    address: "456 Oak Ave, Akron",
    propertyType: "Duplex",
    callNumber: 1,
    totalCalls: 6,
    dueTime: "2:30 PM",
    motivation: "medium",
    source: "Tax Delinquent",
    lastOutcome: null,
    notes: "New lead from skip trace batch",
  },
  {
    id: "3",
    name: "Robert Chen",
    phone: "(440) 555-0167",
    address: "789 Elm Dr, Mentor",
    propertyType: "SFH",
    callNumber: 3,
    totalCalls: 6,
    dueTime: "3:00 PM",
    motivation: "high",
    source: "Pre-Foreclosure",
    lastOutcome: "Callback",
    notes: "Asked to call back after 2pm",
  },
  {
    id: "4",
    name: "Lisa Martinez",
    phone: "(216) 555-0234",
    address: "321 Pine St, Lakewood",
    propertyType: "SFH",
    callNumber: 4,
    totalCalls: 6,
    dueTime: "3:15 PM",
    motivation: "low",
    source: "Absentee",
    lastOutcome: "Voicemail",
    notes: "No response to VMs yet",
  },
  {
    id: "5",
    name: "James Wilson",
    phone: "(330) 555-0321",
    address: "654 Maple Ln, Canton",
    propertyType: "Multi",
    callNumber: 1,
    totalCalls: 6,
    dueTime: "3:30 PM",
    motivation: "medium",
    source: "Driving 4 Dollars",
    lastOutcome: null,
    notes: "Vacant property, boarded windows",
  },
];

// ============ INBOUND DATA ============
const INBOUND_CALLS = [
  {
    id: "i1",
    name: "Unknown Caller",
    phone: "(216) 555-8821",
    time: "Just now",
    status: "ringing",
    source: "Direct Mail Campaign",
    duration: null,
  },
  {
    id: "i2",
    name: "David Thompson",
    phone: "(330) 555-4455",
    time: "2 min ago",
    status: "missed",
    source: "Bandit Sign",
    duration: null,
  },
  {
    id: "i3",
    name: "Jennifer Adams",
    phone: "(440) 555-7789",
    time: "15 min ago",
    status: "completed",
    source: "RVM Callback",
    duration: "4:23",
    outcome: "hot_lead",
    notes: "Wants to sell inherited property ASAP",
  },
  {
    id: "i4",
    name: "Mark Stevens",
    phone: "(216) 555-3321",
    time: "32 min ago",
    status: "completed",
    source: "Google Ads",
    duration: "2:15",
    outcome: "callback",
    notes: "Needs to discuss with spouse",
  },
  {
    id: "i5",
    name: "Unknown Caller",
    phone: "(330) 555-9988",
    time: "1 hr ago",
    status: "voicemail",
    source: "Unknown",
    duration: "0:45",
    notes: "Left message about selling duplex",
  },
];

const INBOUND_STATS = {
  todayTotal: 23,
  answered: 18,
  missed: 3,
  voicemails: 2,
  avgWaitTime: "0:12",
  avgCallDuration: "3:45",
  hotLeads: 4,
  conversionRate: 17.4,
};

// ============ AI AGENT DATA ============
const AI_AGENT_STATS = {
  totalCalls: 156,
  connected: 89,
  avgDuration: "2:34",
  hotLeads: 12,
  appointmentsBooked: 5,
  costPerLead: 2.34,
  totalSpend: 28.08,
  minutesUsed: 234,
};

const AI_RECENT_CALLS = [
  {
    id: "ai1",
    name: "Tom Richards",
    phone: "(216) 555-1234",
    time: "3 min ago",
    duration: "3:45",
    outcome: "hot_lead",
    summary: "Motivated seller, inherited property. Wants offer within 48hrs.",
    sentiment: "positive",
    transcript: true,
  },
  {
    id: "ai2",
    name: "Nancy White",
    phone: "(330) 555-5678",
    time: "8 min ago",
    duration: "1:22",
    outcome: "not_interested",
    summary: "Not selling, recently refinanced.",
    sentiment: "neutral",
    transcript: true,
  },
  {
    id: "ai3",
    name: "Voicemail",
    phone: "(440) 555-9012",
    time: "12 min ago",
    duration: "0:32",
    outcome: "voicemail",
    summary: "Left personalized voicemail mentioning property address.",
    sentiment: "neutral",
    transcript: true,
  },
  {
    id: "ai4",
    name: "Greg Martinez",
    phone: "(216) 555-3456",
    time: "18 min ago",
    duration: "4:12",
    outcome: "callback",
    summary: "Interested but needs to check with co-owner. Callback scheduled.",
    sentiment: "positive",
    transcript: true,
  },
  {
    id: "ai5",
    name: "Susan Clark",
    phone: "(330) 555-7890",
    time: "25 min ago",
    duration: "2:56",
    outcome: "appointment",
    summary: "Booked walkthrough for Thursday 2pm. Very motivated.",
    sentiment: "very_positive",
    transcript: true,
  },
];

// ============ POWER DIALER DATA ============
const DIALER_SESSION = {
  isActive: false,
  currentCall: null,
  callsInSession: 0,
  connectsInSession: 0,
  hotLeadsInSession: 0,
  sessionDuration: "00:00:00",
  linesActive: 3,
  maxLines: 3,
};

// Recent calls
const RECENT_CALLS = [
  {
    id: "r1",
    name: "John Smith",
    outcome: "hot_lead",
    time: "12 min ago",
    duration: "4:32",
    notes: "Very motivated, needs to sell in 30 days. Scheduling walkthrough.",
  },
  {
    id: "r2",
    name: "Mary Johnson",
    outcome: "voicemail",
    time: "18 min ago",
    duration: "0:42",
    notes: "Left VM with callback number",
  },
  {
    id: "r3",
    name: "Bob Anderson",
    outcome: "dnc",
    time: "25 min ago",
    duration: "0:15",
    notes: "Requested do not call",
  },
  {
    id: "r4",
    name: "Carol Davis",
    outcome: "callback",
    time: "32 min ago",
    duration: "1:24",
    notes: "Busy now, call back tomorrow at 10am",
  },
  {
    id: "r5",
    name: "David Lee",
    outcome: "not_interested",
    time: "45 min ago",
    duration: "0:52",
    notes: "Not selling, happy in home",
  },
];

// Callbacks
const CALLBACKS = [
  {
    id: "cb1",
    name: "Carol Davis",
    phone: "(216) 555-0456",
    scheduledTime: "Tomorrow 10:00 AM",
    reason: "Busy at work",
  },
  {
    id: "cb2",
    name: "Tom Harris",
    phone: "(330) 555-0789",
    scheduledTime: "Today 4:30 PM",
    reason: "Waiting for spouse",
  },
  {
    id: "cb3",
    name: "Nancy Clark",
    phone: "(440) 555-0321",
    scheduledTime: "Wed 2:00 PM",
    reason: "Reviewing other offers",
  },
];

// Stats data
const TODAY_STATS = {
  totalCalls: 47,
  connected: 12,
  voicemails: 18,
  noAnswer: 14,
  hotLeads: 3,
  callbacks: 4,
  dnc: 2,
  notInterested: 6,
  queueRemaining: 24,
  avgCallDuration: "2:34",
  connectRate: 25.5,
};

const SEQUENCE_STATS = [
  { call: 1, count: 45, label: "Call #1" },
  { call: 2, count: 32, label: "Call #2" },
  { call: 3, count: 24, label: "Call #3" },
  { call: 4, count: 18, label: "Call #4" },
  { call: 5, count: 12, label: "Call #5" },
  { call: 6, count: 8, label: "Call #6" },
];

const OUTCOME_COLORS: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  hot_lead: { bg: "bg-red-500/20", text: "text-red-400", icon: Flame },
  appointment: { bg: "bg-green-500/20", text: "text-green-400", icon: Calendar },
  callback: { bg: "bg-blue-500/20", text: "text-blue-400", icon: Calendar },
  voicemail: { bg: "bg-purple-500/20", text: "text-purple-400", icon: Voicemail },
  no_answer: { bg: "bg-yellow-500/20", text: "text-yellow-400", icon: PhoneMissed },
  not_interested: { bg: "bg-gray-500/20", text: "text-gray-400", icon: ThermometerSun },
  dnc: { bg: "bg-red-900/20", text: "text-red-300", icon: Ban },
};

const MOTIVATION_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  high: { bg: "bg-red-500/20", text: "text-red-400", label: "Hot" },
  medium: { bg: "bg-orange-500/20", text: "text-orange-400", label: "Warm" },
  low: { bg: "bg-blue-500/20", text: "text-blue-400", label: "Cold" },
};

const INBOUND_STATUS_COLORS: Record<string, { bg: string; text: string; label: string; icon: React.ElementType }> = {
  ringing: { bg: "bg-green-500/20", text: "text-green-400", label: "Ringing", icon: PhoneIncoming },
  missed: { bg: "bg-red-500/20", text: "text-red-400", label: "Missed", icon: PhoneMissed },
  completed: { bg: "bg-blue-500/20", text: "text-blue-400", label: "Completed", icon: PhoneCall },
  voicemail: { bg: "bg-purple-500/20", text: "text-purple-400", label: "Voicemail", icon: Voicemail },
};

function getOutcomeDisplay(outcome: string) {
  const config = OUTCOME_COLORS[outcome] || OUTCOME_COLORS.no_answer;
  const labels: Record<string, string> = {
    hot_lead: "Hot Lead",
    appointment: "Appointment",
    callback: "Callback",
    voicemail: "Voicemail",
    no_answer: "No Answer",
    not_interested: "Not Interested",
    dnc: "DNC",
  };
  return { ...config, label: labels[outcome] || outcome };
}

// Stats card component with TiltCard and NumberTicker
function StatCard({
  icon: Icon,
  value,
  label,
  iconColor = "text-white/40",
  valueColor = "",
  isNumeric = true,
  delay = 0,
}: {
  icon: React.ElementType;
  value: number | string;
  label: string;
  iconColor?: string;
  valueColor?: string;
  isNumeric?: boolean;
  delay?: number;
}) {
  return (
    <TiltCard tiltAmount={8}>
      <Card className="bg-[#0a0a0f] border-white/[0.06] h-full">
        <CardContent className="p-4 text-center">
          <Icon className={`size-5 ${iconColor} mx-auto mb-2`} />
          {isNumeric && typeof value === "number" ? (
            <p className={`text-2xl font-bold ${valueColor}`}>
              <NumberTicker value={value} delay={delay} />
            </p>
          ) : (
            <p className={`text-2xl font-bold ${valueColor}`}>{value}</p>
          )}
          <p className="text-xs text-white/40">{label}</p>
        </CardContent>
      </Card>
    </TiltCard>
  );
}

export default function CallingCenterPage() {
  const [activeTab, setActiveTab] = useState("outbound");
  const [selectedLead, setSelectedLead] = useState<string | null>(null);
  const [isDialing, setIsDialing] = useState(false);
  const [filter, setFilter] = useState("all");
  const [dialerActive, setDialerActive] = useState(false);
  const [aiAgentActive, setAiAgentActive] = useState(false);
  const [currentRingingCall, setCurrentRingingCall] = useState<string | null>("i1");

  // Simulate live ringing effect
  useEffect(() => {
    if (currentRingingCall) {
      const interval = setInterval(() => {
        // Pulse effect handled by CSS
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentRingingCall]);

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Calling Center" subtitle="Outbound, Inbound & AI Voice Agent" />

        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Main Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="bg-white/[0.02] border border-white/[0.06] p-1">
                <TabsTrigger
                  value="outbound"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-pink-500/20 data-[state=active]:text-orange-400 gap-2"
                >
                  <PhoneOutgoing className="size-4" />
                  Outbound
                  <Badge className="bg-orange-500/20 text-orange-400 border-0 text-[10px]">24</Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="inbound"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500/20 data-[state=active]:to-emerald-500/20 data-[state=active]:text-green-400 gap-2"
                >
                  <PhoneIncoming className="size-4" />
                  Inbound
                  {currentRingingCall && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                  )}
                </TabsTrigger>
                <TabsTrigger
                  value="ai-agent"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/20 data-[state=active]:to-pink-500/20 data-[state=active]:text-purple-400 gap-2"
                >
                  <Bot className="size-4" />
                  AI Agent
                  <Badge className="bg-purple-500/20 text-purple-400 border-0 text-[10px]">NEW</Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="power-dialer"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-500/20 data-[state=active]:text-cyan-400 gap-2"
                >
                  <Zap className="size-4" />
                  Power Dialer
                </TabsTrigger>
              </TabsList>

              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02]">
                  <Settings className="size-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02]">
                  <BarChart3 className="size-4 mr-2" />
                  Reports
                </Button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {/* ============ OUTBOUND TAB ============ */}
              <TabsContent value="outbound" className="space-y-6 mt-0">
                <motion.div
                  key="outbound-tab"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-3 mb-6">
                    <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02]">
                      <RefreshCw className="size-4 mr-2" />
                      Sync Queue
                    </Button>
                    <ShinyButton className="h-9 px-4 text-sm font-medium">
                      <Play className="size-4 mr-2" />
                      Start Calling
                    </ShinyButton>
                  </div>

                  {/* Today's Stats */}
                  <motion.div
                    className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Phone} value={TODAY_STATS.totalCalls} label="Total Calls" delay={0} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={PhoneCall} value={TODAY_STATS.connected} label="Connected" iconColor="text-green-400" valueColor="text-green-400" delay={0.05} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Voicemail} value={TODAY_STATS.voicemails} label="Voicemails" iconColor="text-purple-400" valueColor="text-purple-400" delay={0.1} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Flame} value={TODAY_STATS.hotLeads} label="Hot Leads" iconColor="text-red-400" valueColor="text-red-400" delay={0.15} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Calendar} value={TODAY_STATS.callbacks} label="Callbacks" iconColor="text-blue-400" valueColor="text-blue-400" delay={0.2} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Ban} value={TODAY_STATS.dnc} label="DNC" iconColor="text-red-300" valueColor="text-red-300" delay={0.25} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Target} value={TODAY_STATS.connectRate} label="Connect Rate" iconColor="text-orange-400" valueColor="text-orange-400" isNumeric={false} delay={0.3} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Users} value={TODAY_STATS.queueRemaining} label="In Queue" delay={0.35} />
                    </motion.div>
                  </motion.div>

                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Call Queue */}
                    <div className="lg:col-span-2 space-y-4">
                      <GlowCard glowColor="rgba(249, 115, 22, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg flex items-center gap-2">
                                <Headphones className="size-5 text-orange-400" />
                                Call Queue
                              </CardTitle>
                              <div className="flex items-center gap-2">
                                <Select value={filter} onValueChange={(v) => v && setFilter(v)}>
                                  <SelectTrigger className="w-[140px] h-8 bg-white/[0.02] border-white/[0.08] text-sm">
                                    <SelectValue placeholder="Filter" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="all">All Leads</SelectItem>
                                    <SelectItem value="due-now">Due Now</SelectItem>
                                    <SelectItem value="high">High Motivation</SelectItem>
                                    <SelectItem value="callbacks">Callbacks</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            {CALL_QUEUE.map((lead, index) => {
                              const motivation = MOTIVATION_COLORS[lead.motivation];
                              const isFirst = index === 0;
                              return (
                                <motion.div
                                  key={lead.id}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.05 }}
                                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                                    isFirst
                                      ? "bg-gradient-to-r from-orange-500/10 to-pink-500/5 border-orange-500/30"
                                      : selectedLead === lead.id
                                      ? "bg-white/[0.04] border-white/[0.12]"
                                      : "bg-white/[0.02] border-white/[0.06] hover:border-white/[0.1]"
                                  }`}
                                  onClick={() => setSelectedLead(lead.id)}
                                  whileHover={{ scale: 1.01 }}
                                  whileTap={{ scale: 0.99 }}
                                >
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-semibold">{lead.name}</span>
                                        <Badge className={`${motivation.bg} ${motivation.text} border-0 text-[10px]`}>
                                          {motivation.label}
                                        </Badge>
                                        <Badge className="bg-white/[0.06] text-white/50 border-0 text-[10px]">
                                          {lead.source}
                                        </Badge>
                                      </div>
                                      <div className="flex items-center gap-4 text-sm text-white/50 mb-2">
                                        <span className="flex items-center gap-1">
                                          <Phone className="size-3" />
                                          {lead.phone}
                                        </span>
                                        <span className="flex items-center gap-1">
                                          <MapPin className="size-3" />
                                          {lead.address}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-3 text-xs">
                                        <span className="text-white/40">
                                          Call #{lead.callNumber} of {lead.totalCalls}
                                        </span>
                                        {lead.lastOutcome && (
                                          <span className="text-white/40">
                                            Last: {lead.lastOutcome}
                                          </span>
                                        )}
                                        <span className="text-white/30">{lead.propertyType}</span>
                                      </div>
                                      {lead.notes && (
                                        <p className="text-xs text-white/40 mt-2 italic">"{lead.notes}"</p>
                                      )}
                                    </div>
                                    <div className="flex flex-col items-end gap-2 shrink-0">
                                      <Badge className={`${
                                        lead.dueTime === "Now"
                                          ? "bg-green-500/20 text-green-400 border-green-500/30"
                                          : "bg-white/[0.06] text-white/60 border-0"
                                      }`}>
                                        <Clock className="size-3 mr-1" />
                                        {lead.dueTime}
                                      </Badge>
                                      <div className="flex items-center gap-1">
                                        {isFirst ? (
                                          <Button
                                            size="sm"
                                            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 h-8"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setIsDialing(true);
                                            }}
                                          >
                                            <Phone className="size-3 mr-1" />
                                            Call Now
                                          </Button>
                                        ) : (
                                          <>
                                            <Button
                                              size="sm"
                                              variant="ghost"
                                              className="h-8 px-2 text-white/50 hover:text-white"
                                              onClick={(e) => e.stopPropagation()}
                                            >
                                              <SkipForward className="size-4" />
                                            </Button>
                                            <Button
                                              size="sm"
                                              variant="ghost"
                                              className="h-8 px-2 text-white/50 hover:text-red-400"
                                              onClick={(e) => e.stopPropagation()}
                                            >
                                              <X className="size-4" />
                                            </Button>
                                          </>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  {/* Call Progress Bar */}
                                  <div className="mt-3 pt-3 border-t border-white/[0.06]">
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] text-white/30 w-16">Sequence</span>
                                      <div className="flex-1 flex items-center gap-1">
                                        {[1, 2, 3, 4, 5, 6].map((n) => (
                                          <div
                                            key={n}
                                            className={`h-1.5 flex-1 rounded-full ${
                                              n < lead.callNumber
                                                ? "bg-orange-500"
                                                : n === lead.callNumber
                                                ? "bg-orange-500/50"
                                                : "bg-white/10"
                                            }`}
                                          />
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </CardContent>
                        </Card>
                      </GlowCard>
                    </div>

                    {/* Right Sidebar */}
                    <div className="space-y-4">
                      {/* Recent Calls */}
                      <GlowCard glowColor="rgba(34, 197, 94, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <Phone className="size-5 text-green-400" />
                              Recent Calls
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            {RECENT_CALLS.slice(0, 5).map((call, index) => {
                              const outcome = getOutcomeDisplay(call.outcome);
                              const OutcomeIcon = outcome.icon;
                              return (
                                <motion.div
                                  key={call.id}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: index * 0.05 }}
                                  className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] transition-colors cursor-pointer"
                                >
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="font-medium text-sm">{call.name}</span>
                                    <Badge className={`${outcome.bg} ${outcome.text} border-0 text-[10px]`}>
                                      <OutcomeIcon className="size-3 mr-1" />
                                      {outcome.label}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center justify-between text-xs text-white/40">
                                    <span>{call.time}</span>
                                    <span>{call.duration}</span>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </CardContent>
                        </Card>
                      </GlowCard>

                      {/* Scheduled Callbacks */}
                      <GlowCard glowColor="rgba(59, 130, 246, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <Calendar className="size-5 text-blue-400" />
                              Callbacks
                              <Badge className="bg-blue-500/20 text-blue-400 border-0 ml-auto">
                                {CALLBACKS.length}
                              </Badge>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            {CALLBACKS.map((cb, index) => (
                              <motion.div
                                key={cb.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] transition-colors"
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-medium text-sm">{cb.name}</span>
                                  <Button size="sm" variant="ghost" className="h-7 px-2 text-green-400">
                                    <Phone className="size-3" />
                                  </Button>
                                </div>
                                <p className="text-xs text-blue-400 mb-1">{cb.scheduledTime}</p>
                                <p className="text-xs text-white/40 italic">"{cb.reason}"</p>
                              </motion.div>
                            ))}
                          </CardContent>
                        </Card>
                      </GlowCard>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              {/* ============ INBOUND TAB ============ */}
              <TabsContent value="inbound" className="space-y-6 mt-0">
                <motion.div
                  key="inbound-tab"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Inbound Stats */}
                  <motion.div
                    className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.div variants={itemVariants}>
                      <StatCard icon={PhoneIncoming} value={INBOUND_STATS.todayTotal} label="Today's Calls" iconColor="text-green-400" valueColor="text-green-400" delay={0} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={PhoneCall} value={INBOUND_STATS.answered} label="Answered" iconColor="text-blue-400" valueColor="text-blue-400" delay={0.05} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={PhoneMissed} value={INBOUND_STATS.missed} label="Missed" iconColor="text-red-400" valueColor="text-red-400" delay={0.1} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Voicemail} value={INBOUND_STATS.voicemails} label="Voicemails" iconColor="text-purple-400" valueColor="text-purple-400" delay={0.15} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Timer} value={INBOUND_STATS.avgWaitTime} label="Avg Wait" iconColor="text-yellow-400" valueColor="text-yellow-400" isNumeric={false} delay={0.2} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Clock} value={INBOUND_STATS.avgCallDuration} label="Avg Duration" iconColor="text-cyan-400" valueColor="text-cyan-400" isNumeric={false} delay={0.25} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Flame} value={INBOUND_STATS.hotLeads} label="Hot Leads" iconColor="text-red-400" valueColor="text-red-400" delay={0.3} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Target} value={INBOUND_STATS.conversionRate} label="Conversion" iconColor="text-orange-400" valueColor="text-orange-400" isNumeric={false} delay={0.35} />
                    </motion.div>
                  </motion.div>

                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Live Incoming Calls */}
                    <div className="lg:col-span-2 space-y-4">
                      {/* Currently Ringing - with BorderBeam */}
                      {currentRingingCall && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ type: "spring" as const, stiffness: 200, damping: 20 }}
                        >
                          <Card className="bg-gradient-to-r from-green-500/10 to-emerald-500/5 border-green-500/30 relative overflow-hidden">
                            {/* BorderBeam effect */}
                            <BorderBeam
                              size={300}
                              duration={8}
                              colorFrom="#22c55e"
                              colorTo="#10b981"
                              borderWidth={2}
                            />
                            {/* Animated border glow */}
                            <div className="absolute inset-0 rounded-xl">
                              <div className="absolute inset-0 rounded-xl border-2 border-green-400/50 animate-[ping_1.5s_ease-in-out_infinite]" />
                            </div>
                            <CardContent className="p-6 relative">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  {/* Animated phone icon with ring effect */}
                                  <div className="relative">
                                    <motion.div
                                      className="absolute inset-0 rounded-full bg-green-500/30"
                                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                      transition={{ duration: 1, repeat: Infinity }}
                                    />
                                    <motion.div
                                      className="absolute inset-[-8px] rounded-full border-2 border-green-400/30"
                                      animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
                                      transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                                    />
                                    <motion.div
                                      className="absolute inset-[-16px] rounded-full border border-green-400/20"
                                      animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0, 0.2] }}
                                      transition={{ duration: 2, repeat: Infinity, delay: 0.25 }}
                                    />
                                    <div className="relative size-14 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/50">
                                      <motion.div
                                        animate={{ rotate: [-10, 10, -10] }}
                                        transition={{ duration: 0.3, repeat: Infinity }}
                                      >
                                        <PhoneIncoming className="size-7 text-white" />
                                      </motion.div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <p className="text-xl font-bold text-green-400">Incoming Call</p>
                                      <motion.span
                                        className="relative flex h-3 w-3"
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 0.5, repeat: Infinity }}
                                      >
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                      </motion.span>
                                      <motion.div
                                        animate={{ opacity: [1, 0.5, 1] }}
                                        transition={{ duration: 0.8, repeat: Infinity }}
                                      >
                                        <Badge className="bg-green-500 text-white border-0">LIVE</Badge>
                                      </motion.div>
                                    </div>
                                    <p className="text-lg font-mono">(216) 555-8821</p>
                                    <p className="text-sm text-white/50">Source: Direct Mail Campaign</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3">
                                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button
                                      size="lg"
                                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 h-12 px-6 shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-shadow"
                                      onClick={() => setCurrentRingingCall(null)}
                                    >
                                      <Phone className="size-5 mr-2" />
                                      Answer
                                    </Button>
                                  </motion.div>
                                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button
                                      size="lg"
                                      variant="outline"
                                      className="border-red-500/30 text-red-400 hover:bg-red-500/10 h-12 px-6"
                                      onClick={() => setCurrentRingingCall(null)}
                                    >
                                      <PhoneOff className="size-5 mr-2" />
                                      Decline
                                    </Button>
                                  </motion.div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )}

                      {/* Recent Inbound Calls */}
                      <GlowCard glowColor="rgba(34, 197, 94, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg flex items-center gap-2">
                                <PhoneIncoming className="size-5 text-green-400" />
                                Recent Inbound Calls
                              </CardTitle>
                              <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02]">
                                <Filter className="size-4 mr-2" />
                                Filter
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            {INBOUND_CALLS.map((call, index) => {
                              const status = INBOUND_STATUS_COLORS[call.status];
                              const StatusIcon = status.icon;
                              const outcome = call.outcome ? getOutcomeDisplay(call.outcome) : null;

                              return (
                                <motion.div
                                  key={call.id}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.05 }}
                                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                                    call.status === "ringing"
                                      ? "bg-gradient-to-r from-green-500/10 to-emerald-500/5 border-green-500/30"
                                      : "bg-white/[0.02] border-white/[0.06] hover:border-white/[0.1]"
                                  }`}
                                >
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-semibold">{call.name}</span>
                                        <Badge className={`${status.bg} ${status.text} border-0 text-[10px]`}>
                                          <StatusIcon className="size-3 mr-1" />
                                          {status.label}
                                        </Badge>
                                        {outcome && (
                                          <Badge className={`${outcome.bg} ${outcome.text} border-0 text-[10px]`}>
                                            {outcome.label}
                                          </Badge>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-4 text-sm text-white/50 mb-2">
                                        <span className="flex items-center gap-1">
                                          <Phone className="size-3" />
                                          {call.phone}
                                        </span>
                                        <span>{call.time}</span>
                                        {call.duration && <span>{call.duration}</span>}
                                      </div>
                                      {call.source && (
                                        <Badge className="bg-white/[0.06] text-white/50 border-0 text-[10px]">
                                          {call.source}
                                        </Badge>
                                      )}
                                      {call.notes && (
                                        <p className="text-xs text-white/40 mt-2 italic">"{call.notes}"</p>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      {call.status === "missed" && (
                                        <Button size="sm" className="bg-green-500/20 text-green-400 border-0 h-8">
                                          <Phone className="size-3 mr-1" />
                                          Call Back
                                        </Button>
                                      )}
                                      {call.status === "voicemail" && (
                                        <Button size="sm" variant="outline" className="border-white/[0.08] h-8">
                                          <Play className="size-3 mr-1" />
                                          Play
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </CardContent>
                        </Card>
                      </GlowCard>
                    </div>

                    {/* Inbound Sidebar */}
                    <div className="space-y-4">
                      {/* Call Sources */}
                      <GlowCard glowColor="rgba(249, 115, 22, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg">Call Sources Today</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            {[
                              { source: "Direct Mail", calls: 8, hot: 2, color: "from-orange-500 to-red-500" },
                              { source: "Google Ads", calls: 6, hot: 1, color: "from-blue-500 to-cyan-500" },
                              { source: "Bandit Signs", calls: 4, hot: 1, color: "from-green-500 to-emerald-500" },
                              { source: "RVM Callback", calls: 3, hot: 0, color: "from-purple-500 to-pink-500" },
                              { source: "Referral", calls: 2, hot: 0, color: "from-yellow-500 to-orange-500" },
                            ].map((item, index) => (
                              <motion.div
                                key={item.source}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center justify-between"
                              >
                                <div className="flex items-center gap-3">
                                  <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${item.color}`} />
                                  <div>
                                    <p className="text-sm font-medium">{item.source}</p>
                                    <p className="text-xs text-white/40">{item.calls} calls</p>
                                  </div>
                                </div>
                                {item.hot > 0 && (
                                  <Badge className="bg-red-500/20 text-red-400 border-0">
                                    <Flame className="size-3 mr-1" />
                                    {item.hot}
                                  </Badge>
                                )}
                              </motion.div>
                            ))}
                          </CardContent>
                        </Card>
                      </GlowCard>

                      {/* Voicemails */}
                      <GlowCard glowColor="rgba(168, 85, 247, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <Voicemail className="size-5 text-purple-400" />
                              Voicemails
                              <Badge className="bg-purple-500/20 text-purple-400 border-0 ml-auto">2</Badge>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            {INBOUND_CALLS.filter(c => c.status === "voicemail").map((vm, index) => (
                              <motion.div
                                key={vm.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]"
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium text-sm">{vm.phone}</span>
                                  <span className="text-xs text-white/40">{vm.duration}</span>
                                </div>
                                <p className="text-xs text-white/50 mb-2">"{vm.notes}"</p>
                                <div className="flex items-center gap-2">
                                  <Button size="sm" variant="outline" className="h-7 text-xs border-white/[0.08]">
                                    <Play className="size-3 mr-1" />
                                    Play
                                  </Button>
                                  <Button size="sm" className="h-7 text-xs bg-green-500/20 text-green-400 border-0">
                                    <Phone className="size-3 mr-1" />
                                    Call
                                  </Button>
                                </div>
                              </motion.div>
                            ))}
                          </CardContent>
                        </Card>
                      </GlowCard>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              {/* ============ AI AGENT TAB ============ */}
              <TabsContent value="ai-agent" className="space-y-6 mt-0">
                <motion.div
                  key="ai-agent-tab"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* AI Agent Control Panel - with Particles */}
                  <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/5 border-purple-500/20 relative overflow-hidden">
                    <Particles
                      quantity={30}
                      color="#a855f7"
                      size={1.5}
                      speed={0.3}
                      className="opacity-50"
                    />
                    <CardContent className="p-6 relative z-10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <motion.div
                            className={`size-16 rounded-2xl flex items-center justify-center ${
                              aiAgentActive
                                ? "bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/30"
                                : "bg-white/[0.06]"
                            }`}
                            animate={aiAgentActive ? {
                              boxShadow: [
                                "0 10px 40px rgba(168, 85, 247, 0.3)",
                                "0 10px 60px rgba(168, 85, 247, 0.5)",
                                "0 10px 40px rgba(168, 85, 247, 0.3)",
                              ],
                            } : {}}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Bot className={`size-8 ${aiAgentActive ? "text-white" : "text-white/40"}`} />
                          </motion.div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-xl font-bold">AI Voice Agent</h3>
                              <Badge className={`${
                                aiAgentActive
                                  ? "bg-green-500/20 text-green-400 border-green-500/30"
                                  : "bg-white/[0.06] text-white/40 border-0"
                              }`}>
                                {aiAgentActive ? (
                                  <motion.span
                                    className="flex items-center gap-1"
                                    animate={{ opacity: [1, 0.5, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                  >
                                    <span className="size-2 rounded-full bg-green-400" />
                                    Active
                                  </motion.span>
                                ) : "Inactive"}
                              </Badge>
                            </div>
                            <p className="text-white/50">Powered by Retell AI - Automated seller outreach</p>
                            <div className="flex items-center gap-4 mt-2 text-sm">
                              <span className="text-white/40">Model: <span className="text-white/60">GPT-4</span></span>
                              <span className="text-white/40">Voice: <span className="text-white/60">Kate (Female)</span></span>
                              <span className="text-white/40">Rate: <span className="text-green-400">$0.15/min</span></span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button variant="outline" className="border-white/[0.08]">
                            <Settings className="size-4 mr-2" />
                            Configure
                          </Button>
                          <ShinyButton
                            className={`h-11 px-6 ${
                              aiAgentActive
                                ? "!bg-red-500 hover:!bg-red-600 !from-red-500 !to-red-600"
                                : ""
                            }`}
                            onClick={() => setAiAgentActive(!aiAgentActive)}
                          >
                            {aiAgentActive ? (
                              <>
                                <StopCircle className="size-5 mr-2" />
                                Stop Agent
                              </>
                            ) : (
                              <>
                                <PlayCircle className="size-5 mr-2" />
                                Start Agent
                              </>
                            )}
                          </ShinyButton>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* AI Stats */}
                  <motion.div
                    className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Phone} value={AI_AGENT_STATS.totalCalls} label="Total Calls" iconColor="text-purple-400" valueColor="text-purple-400" delay={0} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={PhoneCall} value={AI_AGENT_STATS.connected} label="Connected" iconColor="text-green-400" valueColor="text-green-400" delay={0.05} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Clock} value={AI_AGENT_STATS.avgDuration} label="Avg Duration" iconColor="text-cyan-400" valueColor="text-cyan-400" isNumeric={false} delay={0.1} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Flame} value={AI_AGENT_STATS.hotLeads} label="Hot Leads" iconColor="text-red-400" valueColor="text-red-400" delay={0.15} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Calendar} value={AI_AGENT_STATS.appointmentsBooked} label="Appointments" iconColor="text-blue-400" valueColor="text-blue-400" delay={0.2} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={Timer} value={AI_AGENT_STATS.minutesUsed} label="Minutes Used" iconColor="text-orange-400" valueColor="text-orange-400" delay={0.25} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={DollarSign} value={AI_AGENT_STATS.costPerLead} label="Cost/Lead" iconColor="text-green-400" valueColor="text-green-400" isNumeric={false} delay={0.3} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <StatCard icon={DollarSign} value={AI_AGENT_STATS.totalSpend} label="Total Spend" iconColor="text-yellow-400" valueColor="text-yellow-400" isNumeric={false} delay={0.35} />
                    </motion.div>
                  </motion.div>

                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* AI Call Log */}
                    <div className="lg:col-span-2">
                      <GlowCard glowColor="rgba(168, 85, 247, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg flex items-center gap-2">
                                <Brain className="size-5 text-purple-400" />
                                AI Call Log
                              </CardTitle>
                              <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02]">
                                <Filter className="size-4 mr-2" />
                                Filter
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            {AI_RECENT_CALLS.map((call, index) => {
                              const outcome = getOutcomeDisplay(call.outcome);
                              const OutcomeIcon = outcome.icon;
                              const sentimentColors: Record<string, string> = {
                                very_positive: "text-green-400",
                                positive: "text-green-300",
                                neutral: "text-white/50",
                                negative: "text-red-400",
                              };

                              return (
                                <motion.div
                                  key={call.id}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.05 }}
                                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.1] transition-all cursor-pointer"
                                  whileHover={{ scale: 1.01 }}
                                >
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-semibold">{call.name}</span>
                                        <Badge className={`${outcome.bg} ${outcome.text} border-0 text-[10px]`}>
                                          <OutcomeIcon className="size-3 mr-1" />
                                          {outcome.label}
                                        </Badge>
                                        <Badge className="bg-purple-500/20 text-purple-400 border-0 text-[10px]">
                                          <Bot className="size-3 mr-1" />
                                          AI
                                        </Badge>
                                      </div>
                                      <div className="flex items-center gap-4 text-sm text-white/50 mb-2">
                                        <span>{call.phone}</span>
                                        <span>{call.time}</span>
                                        <span>{call.duration}</span>
                                      </div>
                                      <p className="text-sm text-white/70 bg-white/[0.02] p-2 rounded-lg">
                                        <Sparkles className="size-3 inline mr-1 text-purple-400" />
                                        {call.summary}
                                      </p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                      <span className={`text-xs ${sentimentColors[call.sentiment]}`}>
                                        {call.sentiment.replace("_", " ")}
                                      </span>
                                      {call.transcript && (
                                        <Button size="sm" variant="outline" className="h-7 text-xs border-white/[0.08]">
                                          <MessageSquare className="size-3 mr-1" />
                                          Transcript
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </CardContent>
                        </Card>
                      </GlowCard>
                    </div>

                    {/* AI Sidebar */}
                    <div className="space-y-4">
                      {/* AI Performance */}
                      <GlowCard glowColor="rgba(168, 85, 247, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg">AI Performance</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            {[
                              { label: "Connect Rate", value: 57, target: 60, color: "from-green-500 to-emerald-500" },
                              { label: "Hot Lead Rate", value: 13.5, target: 15, color: "from-red-500 to-orange-500" },
                              { label: "Appointment Rate", value: 5.6, target: 8, color: "from-blue-500 to-cyan-500" },
                              { label: "Avg Sentiment", value: 72, target: 75, color: "from-purple-500 to-pink-500" },
                            ].map((item, index) => (
                              <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                              >
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span className="text-white/60">{item.label}</span>
                                  <span className="font-medium">{item.value}%</span>
                                </div>
                                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                                  <motion.div
                                    className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(item.value / item.target) * 100}%` }}
                                    transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" as const }}
                                  />
                                </div>
                                <p className="text-[10px] text-white/30 mt-1">Target: {item.target}%</p>
                              </motion.div>
                            ))}
                          </CardContent>
                        </Card>
                      </GlowCard>

                      {/* Cost Breakdown */}
                      <GlowCard glowColor="rgba(34, 197, 94, 0.3)">
                        <Card className="bg-transparent border-0">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <DollarSign className="size-5 text-green-400" />
                              Cost Breakdown
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-white/60">Retell AI (234 min)</span>
                                <span className="font-medium">$17.55</span>
                              </div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-white/60">Telephony</span>
                                <span className="font-medium">$3.51</span>
                              </div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-white/60">LLM (GPT-4)</span>
                                <span className="font-medium">$7.02</span>
                              </div>
                              <div className="border-t border-white/[0.06] mt-2 pt-2">
                                <div className="flex items-center justify-between">
                                  <span className="font-medium">Total</span>
                                  <span className="font-bold text-green-400">${AI_AGENT_STATS.totalSpend}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                              <span className="text-sm">ROI (12 hot leads)</span>
                              <span className="font-bold text-green-400">4,271%</span>
                            </div>
                          </CardContent>
                        </Card>
                      </GlowCard>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              {/* ============ POWER DIALER TAB ============ */}
              <TabsContent value="power-dialer" className="space-y-6 mt-0">
                <motion.div
                  key="power-dialer-tab"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Dialer Control Panel - with glow effect when active */}
                  <Card className={`border-cyan-500/20 relative overflow-hidden transition-all duration-500 ${
                    dialerActive
                      ? "bg-gradient-to-r from-cyan-500/15 to-blue-500/10 shadow-lg shadow-cyan-500/20"
                      : "bg-gradient-to-r from-cyan-500/10 to-blue-500/5"
                  }`}>
                    {dialerActive && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                    <CardContent className="p-6 relative z-10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                          <motion.div
                            className={`size-16 rounded-2xl flex items-center justify-center ${
                              dialerActive
                                ? "bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/30"
                                : "bg-white/[0.06]"
                            }`}
                            animate={dialerActive ? {
                              boxShadow: [
                                "0 10px 40px rgba(6, 182, 212, 0.3)",
                                "0 10px 60px rgba(6, 182, 212, 0.5)",
                                "0 10px 40px rgba(6, 182, 212, 0.3)",
                              ],
                            } : {}}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Zap className={`size-8 ${dialerActive ? "text-white" : "text-white/40"}`} />
                          </motion.div>
                          <div>
                            <div className="flex items-center gap-3">
                              <h3 className="text-xl font-bold">Power Dialer</h3>
                              <Badge className={`${
                                dialerActive
                                  ? "bg-green-500/20 text-green-400 border-green-500/30"
                                  : "bg-white/[0.06] text-white/40 border-0"
                              }`}>
                                {dialerActive ? (
                                  <motion.span
                                    className="flex items-center gap-1"
                                    animate={{ opacity: [1, 0.5, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                  >
                                    <span className="size-2 rounded-full bg-green-400" />
                                    Session Active
                                  </motion.span>
                                ) : "Ready"}
                              </Badge>
                            </div>
                            <p className="text-white/50">Triple-line parallel dialing - 3x faster outreach</p>
                          </div>

                          {/* Line Status */}
                          <div className="flex items-center gap-3 ml-8">
                            {[1, 2, 3].map((line) => (
                              <motion.div
                                key={line}
                                className="text-center"
                                animate={dialerActive && line <= 2 ? { scale: [1, 1.05, 1] } : {}}
                                transition={{ duration: 0.5, repeat: Infinity, delay: line * 0.1 }}
                              >
                                <div className={`size-10 rounded-lg flex items-center justify-center mb-1 ${
                                  dialerActive
                                    ? line === 1 ? "bg-green-500/20 border border-green-500/30"
                                    : line === 2 ? "bg-yellow-500/20 border border-yellow-500/30"
                                    : "bg-white/[0.04] border border-white/[0.08]"
                                    : "bg-white/[0.04] border border-white/[0.08]"
                                }`}>
                                  <Phone className={`size-4 ${
                                    dialerActive
                                      ? line === 1 ? "text-green-400" : line === 2 ? "text-yellow-400" : "text-white/30"
                                      : "text-white/30"
                                  }`} />
                                </div>
                                <span className="text-[10px] text-white/40">Line {line}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Select defaultValue="3">
                            <SelectTrigger className="w-[120px] bg-white/[0.02] border-white/[0.08]">
                              <SelectValue placeholder="Lines" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1 Line</SelectItem>
                              <SelectItem value="2">2 Lines</SelectItem>
                              <SelectItem value="3">3 Lines</SelectItem>
                            </SelectContent>
                          </Select>
                          <ShinyButton
                            className={`h-11 px-6 ${
                              dialerActive
                                ? "!bg-red-500 hover:!bg-red-600 !from-red-500 !to-red-600"
                                : "!from-cyan-500 !to-blue-600"
                            }`}
                            onClick={() => setDialerActive(!dialerActive)}
                          >
                            {dialerActive ? (
                              <>
                                <Square className="size-5 mr-2" />
                                Stop Session
                              </>
                            ) : (
                              <>
                                <Play className="size-5 mr-2" />
                                Start Session
                              </>
                            )}
                          </ShinyButton>
                        </div>
                      </div>

                      {/* Session Stats */}
                      <AnimatePresence>
                        {dialerActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-5 gap-4 mt-6 pt-6 border-t border-white/[0.06]"
                          >
                            <div className="text-center">
                              <p className="text-3xl font-bold font-mono">00:23:45</p>
                              <p className="text-xs text-white/40">Session Time</p>
                            </div>
                            <div className="text-center">
                              <p className="text-3xl font-bold">
                                <NumberTicker value={47} />
                              </p>
                              <p className="text-xs text-white/40">Calls Made</p>
                            </div>
                            <div className="text-center">
                              <p className="text-3xl font-bold text-green-400">
                                <NumberTicker value={12} />
                              </p>
                              <p className="text-xs text-white/40">Connects</p>
                            </div>
                            <div className="text-center">
                              <p className="text-3xl font-bold text-red-400">
                                <NumberTicker value={3} />
                              </p>
                              <p className="text-xs text-white/40">Hot Leads</p>
                            </div>
                            <div className="text-center">
                              <p className="text-3xl font-bold text-cyan-400">120/hr</p>
                              <p className="text-xs text-white/40">Call Rate</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CardContent>
                  </Card>

                  {/* Comparison */}
                  <motion.div
                    className="grid md:grid-cols-3 gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.div variants={itemVariants}>
                      <TiltCard tiltAmount={6}>
                        <Card className="bg-[#0a0a0f] border-white/[0.06]">
                          <CardContent className="p-6 text-center">
                            <div className="size-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3">
                              <Phone className="size-6 text-white/40" />
                            </div>
                            <h4 className="font-semibold mb-1">Manual Dialing</h4>
                            <p className="text-3xl font-bold text-white/40 mb-2">15-20</p>
                            <p className="text-sm text-white/40">calls per hour</p>
                          </CardContent>
                        </Card>
                      </TiltCard>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <TiltCard tiltAmount={6}>
                        <Card className="bg-[#0a0a0f] border-white/[0.06]">
                          <CardContent className="p-6 text-center">
                            <div className="size-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mx-auto mb-3">
                              <Zap className="size-6 text-cyan-400" />
                            </div>
                            <h4 className="font-semibold mb-1">Single Line Power</h4>
                            <p className="text-3xl font-bold text-cyan-400 mb-2">40-60</p>
                            <p className="text-sm text-white/40">calls per hour</p>
                          </CardContent>
                        </Card>
                      </TiltCard>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <TiltCard tiltAmount={6}>
                        <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border-cyan-500/30">
                          <CardContent className="p-6 text-center">
                            <div className="size-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-cyan-500/30">
                              <Layers className="size-6 text-white" />
                            </div>
                            <h4 className="font-semibold mb-1">Triple Line Power</h4>
                            <p className="text-3xl font-bold text-cyan-400 mb-2">100-150</p>
                            <p className="text-sm text-white/40">calls per hour</p>
                            <Badge className="bg-green-500/20 text-green-400 border-0 mt-2">
                              <ArrowUpRight className="size-3 mr-1" />
                              5-7x faster
                            </Badge>
                          </CardContent>
                        </Card>
                      </TiltCard>
                    </motion.div>
                  </motion.div>

                  {/* Features */}
                  <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {[
                      { icon: Layers, title: "Multi-Line Dialing", desc: "Dial 3 numbers simultaneously", color: "text-cyan-400" },
                      { icon: Radio, title: "Auto Local Presence", desc: "Match caller ID to area code", color: "text-green-400" },
                      { icon: Voicemail, title: "Voicemail Drop", desc: "Pre-recorded VM in 1 click", color: "text-purple-400" },
                      { icon: Activity, title: "Live Analytics", desc: "Real-time call metrics", color: "text-orange-400" },
                    ].map((feature, index) => (
                      <motion.div key={feature.title} variants={itemVariants}>
                        <TiltCard tiltAmount={8}>
                          <Card className="bg-[#0a0a0f] border-white/[0.06]">
                            <CardContent className="p-4">
                              <feature.icon className={`size-8 ${feature.color} mb-3`} />
                              <h4 className="font-semibold mb-1">{feature.title}</h4>
                              <p className="text-sm text-white/50">{feature.desc}</p>
                            </CardContent>
                          </Card>
                        </TiltCard>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </main>
      </div>

      {/* Dialing Modal Overlay */}
      <AnimatePresence>
        {isDialing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring" as const, stiffness: 200, damping: 20 }}
            >
              <Card className="bg-[#0a0a0f] border-white/[0.08] w-full max-w-md mx-4">
                <CardContent className="p-8 text-center">
                  <motion.div
                    className="size-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-6"
                    animate={{
                      scale: [1, 1.1, 1],
                      boxShadow: [
                        "0 0 20px rgba(34, 197, 94, 0.3)",
                        "0 0 40px rgba(34, 197, 94, 0.5)",
                        "0 0 20px rgba(34, 197, 94, 0.3)",
                      ],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Phone className="size-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">Calling Mike Johnson</h3>
                  <p className="text-white/50 mb-1">(216) 555-0142</p>
                  <p className="text-sm text-white/30 mb-6">123 Main St, Cleveland</p>

                  <div className="flex items-center justify-center gap-2 mb-6">
                    <motion.div
                      className="size-2 rounded-full bg-green-400"
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                    <span className="text-green-400">Connecting...</span>
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white/[0.1] bg-white/[0.02]"
                      onClick={() => setIsDialing(false)}
                    >
                      <Pause className="size-5 mr-2" />
                      Pause
                    </Button>
                    <Button
                      size="lg"
                      className="bg-red-500 hover:bg-red-600 text-white border-0"
                      onClick={() => setIsDialing(false)}
                    >
                      <PhoneOff className="size-5 mr-2" />
                      End Call
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
