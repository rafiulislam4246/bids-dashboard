"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  Clock,
  ArrowRight,
  GripVertical,
  Calendar,
  CheckCircle2,
  Flame,
  ThermometerSun,
  Snowflake,
  MessageSquare,
  Bot,
  Target,
  Zap,
  Upload,
  Play,
  PhoneCall,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { GlowCard, BorderBeam, NumberTicker, GradientText, TiltCard, ShinyButton } from "@/components/motion";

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
      damping: 12,
    },
  },
};

const kanbanColumnVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  }),
};

const cardHoverVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.02, transition: { type: "spring" as const, stiffness: 400, damping: 17 } },
};

const hotLeadPulse = {
  animate: {
    boxShadow: [
      "0 0 0 0 rgba(239, 68, 68, 0)",
      "0 0 20px 5px rgba(239, 68, 68, 0.3)",
      "0 0 0 0 rgba(239, 68, 68, 0)",
    ],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

type LeadStatus = "new" | "contacted" | "qualified" | "negotiating" | "under_contract" | "closed" | "dead";

interface SellerLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  askingPrice: number;
  arv: number;
  motivation: "hot" | "warm" | "cold";
  status: LeadStatus;
  source: string;
  lastContact: string;
  daysInPipeline: number;
  notes: string;
}

const SELLER_LEADS: SellerLead[] = [
  {
    id: "1",
    name: "Robert Martinez",
    phone: "+1 (216) 555-0111",
    email: "rmartinez@email.com",
    address: "1234 Oak Street",
    city: "Cleveland",
    askingPrice: 85000,
    arv: 145000,
    motivation: "hot",
    status: "negotiating",
    source: "Direct Mail",
    lastContact: "2 hours ago",
    daysInPipeline: 5,
    notes: "Motivated seller, inherited property",
  },
  {
    id: "2",
    name: "Jennifer Thompson",
    phone: "+1 (216) 555-0222",
    email: "jthompson@email.com",
    address: "567 Maple Avenue",
    city: "Parma",
    askingPrice: 120000,
    arv: 185000,
    motivation: "hot",
    status: "qualified",
    source: "Cold Call",
    lastContact: "1 day ago",
    daysInPipeline: 8,
    notes: "Relocating for work, needs to sell fast",
  },
  {
    id: "3",
    name: "William Davis",
    phone: "+1 (330) 555-0333",
    email: "wdavis@email.com",
    address: "890 Pine Road",
    city: "Akron",
    askingPrice: 95000,
    arv: 160000,
    motivation: "warm",
    status: "contacted",
    source: "Driving for Dollars",
    lastContact: "3 days ago",
    daysInPipeline: 12,
    notes: "Vacant property, tax issues",
  },
  {
    id: "4",
    name: "Patricia Wilson",
    phone: "+1 (419) 555-0444",
    email: "pwilson@email.com",
    address: "321 Elm Street",
    city: "Toledo",
    askingPrice: 68000,
    arv: 110000,
    motivation: "cold",
    status: "new",
    source: "Facebook Ad",
    lastContact: "Just now",
    daysInPipeline: 0,
    notes: "New lead, needs follow up",
  },
  {
    id: "5",
    name: "Michael Brown",
    phone: "+1 (614) 555-0555",
    email: "mbrown@email.com",
    address: "654 Cedar Lane",
    city: "Columbus",
    askingPrice: 155000,
    arv: 220000,
    motivation: "hot",
    status: "under_contract",
    source: "Referral",
    lastContact: "4 hours ago",
    daysInPipeline: 21,
    notes: "Contract signed, closing in 2 weeks",
  },
  {
    id: "6",
    name: "Susan Garcia",
    phone: "+1 (513) 555-0666",
    email: "sgarcia@email.com",
    address: "987 Birch Court",
    city: "Cincinnati",
    askingPrice: 78000,
    arv: 130000,
    motivation: "warm",
    status: "negotiating",
    source: "Bandit Signs",
    lastContact: "1 day ago",
    daysInPipeline: 15,
    notes: "Divorce situation, both parties agreeing",
  },
];

const PIPELINE_STAGES: { id: LeadStatus; label: string; color: string }[] = [
  { id: "new", label: "New Leads", color: "blue" },
  { id: "contacted", label: "Contacted", color: "purple" },
  { id: "qualified", label: "Qualified", color: "cyan" },
  { id: "negotiating", label: "Negotiating", color: "yellow" },
  { id: "under_contract", label: "Under Contract", color: "orange" },
  { id: "closed", label: "Closed", color: "green" },
];

const STATS = [
  { label: "Total Leads", value: "127", icon: Users, color: "orange" },
  { label: "Hot Leads", value: "23", icon: Flame, color: "red" },
  { label: "In Negotiation", value: "18", icon: DollarSign, color: "yellow" },
  { label: "Under Contract", value: "7", icon: CheckCircle2, color: "green" },
];

// Outreach Stats
const OUTREACH_STATS = {
  smsToday: { sent: 347, delivered: 312, responses: 28, rate: "9%" },
  callsToday: { made: 156, connected: 42, callbacks: 8, rate: "27%" },
  skipTraced: { total: 1523, withPhone: 1412, mobile: 892 },
};

// Quick Actions for Seller Outreach
const QUICK_ACTIONS = [
  {
    label: "Start SMS Campaign",
    icon: MessageSquare,
    color: "green",
    description: "Send automated texts to new leads",
    action: "sms"
  },
  {
    label: "AI Voice Dialer",
    icon: Bot,
    color: "purple",
    description: "Launch AI agent calling session",
    action: "ai-call"
  },
  {
    label: "Power Dialer",
    icon: PhoneCall,
    color: "cyan",
    description: "Triple-line manual calling",
    action: "power-dial"
  },
  {
    label: "Skip Trace Leads",
    icon: Target,
    color: "orange",
    description: "Find phones for property addresses",
    action: "skip-trace"
  },
];

function getMotivationIcon(motivation: string) {
  switch (motivation) {
    case "hot":
      return <Flame className="size-3.5 text-red-400" />;
    case "warm":
      return <ThermometerSun className="size-3.5 text-yellow-400" />;
    case "cold":
      return <Snowflake className="size-3.5 text-blue-400" />;
    default:
      return null;
  }
}

function getMotivationBadge(motivation: string) {
  const styles = {
    hot: "bg-red-500/20 text-red-400 border-red-500/30",
    warm: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    cold: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  };

  return (
    <Badge variant="outline" className={`${styles[motivation as keyof typeof styles]} flex items-center gap-1`}>
      {getMotivationIcon(motivation)}
      {motivation.charAt(0).toUpperCase() + motivation.slice(1)}
    </Badge>
  );
}

function LeadCard({ lead }: { lead: SellerLead }) {
  const potentialProfit = lead.arv - lead.askingPrice;
  const profitMargin = Math.round((potentialProfit / lead.arv) * 100);
  const isHot = lead.motivation === "hot";

  return (
    <GlowCard
      glowColor={isHot ? "rgba(239, 68, 68, 0.4)" : "rgba(249, 115, 22, 0.3)"}
      className="w-full"
    >
      <motion.div
        className="bg-[#0d0d14] border border-white/[0.08] rounded-xl p-4 cursor-grab active:cursor-grabbing group relative"
        variants={cardHoverVariants}
        initial="rest"
        whileHover="hover"
        {...(isHot && hotLeadPulse)}
      >
        {isHot && (
          <motion.div
            className="absolute -top-1 -right-1 size-3 bg-red-500 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [1, 0.7, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut" as const,
            }}
          />
        )}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Avatar className="size-8 ring-2 ring-white/10">
              <AvatarFallback className="bg-gradient-to-br from-orange-500/50 to-pink-600/50 text-white text-xs">
                {lead.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-sm">{lead.name}</p>
              <p className="text-[10px] text-white/40">{lead.city}</p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="size-6 text-white/30 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#0a0a0f] border-white/[0.08]">
              <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                <Phone className="size-4 mr-2" />
                Call Now
              </DropdownMenuItem>
              <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                <Bot className="size-4 mr-2" />
                AI Voice Call
              </DropdownMenuItem>
              <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                <MessageSquare className="size-4 mr-2" />
                Send SMS
              </DropdownMenuItem>
              <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                <Mail className="size-4 mr-2" />
                Email
              </DropdownMenuItem>
              <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                <Calendar className="size-4 mr-2" />
                Schedule Callback
              </DropdownMenuItem>
              <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                <Target className="size-4 mr-2" />
                Skip Trace
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-white/50">
            <MapPin className="size-3" />
            <span className="truncate">{lead.address}</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-white/40">Asking</p>
              <p className="font-bold text-orange-400">${lead.askingPrice.toLocaleString()}</p>
            </div>
            <ArrowRight className="size-4 text-white/20" />
            <div className="text-right">
              <p className="text-[10px] text-white/40">ARV</p>
              <p className="font-bold text-green-400">${lead.arv.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
            {getMotivationBadge(lead.motivation)}
            <div className="flex items-center gap-1 text-xs text-white/40">
              <Clock className="size-3" />
              {lead.lastContact}
            </div>
          </div>

          <div className="bg-white/[0.04] rounded-lg p-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/50">Potential Profit</span>
              <span className={`font-bold ${profitMargin >= 30 ? "text-green-400" : profitMargin >= 20 ? "text-yellow-400" : "text-red-400"}`}>
                ${potentialProfit.toLocaleString()} ({profitMargin}%)
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </GlowCard>
  );
}

export default function SellersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");

  const filteredLeads = SELLER_LEADS.filter(
    (lead) =>
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getLeadsByStatus = (status: LeadStatus) =>
    filteredLeads.filter((lead) => lead.status === status);

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Seller Pipeline" subtitle="Track and manage seller leads" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Stats */}
          <motion.div
            className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {STATS.map((stat, index) => (
              <motion.div key={stat.label} variants={itemVariants}>
                <TiltCard tiltAmount={8}>
                  <Card className="bg-[#0a0a0f] border-white/[0.06] min-w-[140px] sm:min-w-0 flex-shrink-0 sm:flex-shrink overflow-hidden">
                    <CardContent className="p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                      <motion.div
                        className={`size-9 sm:size-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center flex-shrink-0`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring" as const, stiffness: 300 }}
                      >
                        <stat.icon className={`size-4 sm:size-5 text-${stat.color}-400`} />
                      </motion.div>
                      <div className="min-w-0">
                        <p className="text-xl sm:text-2xl font-bold truncate">
                          <NumberTicker value={parseInt(stat.value)} delay={index * 0.1} />
                        </p>
                        <p className="text-[10px] sm:text-xs text-white/40 truncate">{stat.label}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Outreach Section */}
          <motion.div
            className="mb-6 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="relative rounded-2xl border border-white/[0.08] p-4 bg-[#0a0a0f]/50 overflow-hidden">
              <BorderBeam size={300} duration={15} colorFrom="#f97316" colorTo="#22c55e" />
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                  >
                    <Zap className="size-4 text-orange-400" />
                  </motion.div>
                  <h2 className="font-semibold text-sm">Seller Outreach</h2>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-[10px]">ACTIVE</Badge>
                  </motion.div>
                </div>
                <div className="flex items-center gap-3 text-xs text-white/50">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="size-3" />
                    <NumberTicker value={OUTREACH_STATS.smsToday.responses} delay={0.5} /> SMS replies
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="size-3" />
                    <NumberTicker value={OUTREACH_STATS.callsToday.connected} delay={0.6} /> calls connected
                  </span>
                </div>
              </div>

              <motion.div
                className="grid grid-cols-2 lg:grid-cols-4 gap-3"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {QUICK_ACTIONS.map((action, index) => (
                  <motion.button
                    key={action.action}
                    variants={itemVariants}
                    className={`p-4 rounded-xl bg-${action.color}-500/10 border border-${action.color}-500/20 hover:bg-${action.color}-500/20 hover:border-${action.color}-500/30 transition-all text-left group relative overflow-hidden`}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="flex items-center gap-3 mb-2 relative z-10">
                      <motion.div
                        className={`size-10 rounded-lg bg-${action.color}-500/20 flex items-center justify-center`}
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.4 }}
                      >
                        <action.icon className={`size-5 text-${action.color}-400`} />
                      </motion.div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{action.label}</p>
                        <p className="text-[11px] text-white/40">{action.description}</p>
                      </div>
                      <motion.div
                        initial={{ x: 0 }}
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring" as const, stiffness: 300 }}
                      >
                        <Play className="size-4 text-white/30 group-hover:text-white/60 transition-colors" />
                      </motion.div>
                    </div>
                  </motion.button>
                ))}
              </motion.div>

              {/* Outreach Performance Bar */}
              <motion.div
                className="mt-4 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex flex-wrap items-center gap-6 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-white/40">Today's SMS:</span>
                    <span className="font-medium"><NumberTicker value={OUTREACH_STATS.smsToday.sent} delay={0.7} /> sent</span>
                    <span className="text-green-400">→ {OUTREACH_STATS.smsToday.responses} responses ({OUTREACH_STATS.smsToday.rate})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white/40">Calls:</span>
                    <span className="font-medium"><NumberTicker value={OUTREACH_STATS.callsToday.made} delay={0.8} /> made</span>
                    <span className="text-cyan-400">→ {OUTREACH_STATS.callsToday.connected} connected ({OUTREACH_STATS.callsToday.rate})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white/40">Skip Traced:</span>
                    <span className="font-medium"><NumberTicker value={OUTREACH_STATS.skipTraced.total} delay={0.9} /></span>
                    <span className="text-orange-400">→ {OUTREACH_STATS.skipTraced.mobile} mobile phones</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/30" />
                <Input
                  placeholder="Search sellers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30 focus-visible:ring-orange-500/50"
                />
              </div>
              <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]">
                <Filter className="size-4 mr-2" />
                Filters
              </Button>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex rounded-lg border border-white/[0.08] overflow-hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-none px-3 ${viewMode === "kanban" ? "bg-white/[0.08] text-white" : "text-white/50"}`}
                  onClick={() => setViewMode("kanban")}
                >
                  <GripVertical className="size-4 mr-1.5" />
                  Kanban
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-none px-3 ${viewMode === "list" ? "bg-white/[0.08] text-white" : "text-white/50"}`}
                  onClick={() => setViewMode("list")}
                >
                  List
                </Button>
              </div>
              <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]">
                <Upload className="size-4 mr-2" />
                Import
              </Button>
              <Button variant="outline" className="border-cyan-500/30 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20">
                <Target className="size-4 mr-2" />
                Skip Trace
              </Button>
              <ShinyButton className="h-10 text-sm">
                <Plus className="size-4 mr-2" />
                <GradientText gradient="from-white via-orange-100 to-white" animate>
                  Add Lead
                </GradientText>
              </ShinyButton>
            </div>
          </div>

          {/* Kanban Board */}
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex gap-4 min-w-max pb-4">
              {PIPELINE_STAGES.map((stage, columnIndex) => {
                const stageLeads = getLeadsByStatus(stage.id);
                return (
                  <motion.div
                    key={stage.id}
                    className="w-[300px] flex-shrink-0"
                    custom={columnIndex}
                    variants={kanbanColumnVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <motion.div
                          className={`size-2.5 rounded-full bg-${stage.color}-500`}
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.7, 1, 0.7],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: columnIndex * 0.2,
                          }}
                        />
                        <h3 className="font-semibold text-sm">{stage.label}</h3>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 + columnIndex * 0.1, type: "spring" as const }}
                        >
                          <Badge variant="secondary" className="bg-white/[0.06] text-white/50 border-0 text-xs">
                            {stageLeads.length}
                          </Badge>
                        </motion.div>
                      </div>
                      <motion.div whileHover={{ scale: 1.1, rotate: 90 }} transition={{ type: "spring" as const, stiffness: 300 }}>
                        <Button variant="ghost" size="icon" className="size-6 text-white/30 hover:text-white">
                          <Plus className="size-4" />
                        </Button>
                      </motion.div>
                    </div>
                    <motion.div
                      className="space-y-3 min-h-[200px] bg-white/[0.02] rounded-xl p-2 border border-white/[0.04]"
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 + columnIndex * 0.1 }}
                    >
                      <AnimatePresence mode="popLayout">
                        {stageLeads.map((lead, leadIndex) => (
                          <motion.div
                            key={lead.id}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{
                              delay: leadIndex * 0.05 + columnIndex * 0.1,
                              type: "spring" as const,
                              stiffness: 200,
                              damping: 20,
                            }}
                            layout
                          >
                            <LeadCard lead={lead} />
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      {stageLeads.length === 0 && (
                        <motion.div
                          className="flex items-center justify-center h-[100px] text-white/20 text-sm"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        >
                          No leads
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
