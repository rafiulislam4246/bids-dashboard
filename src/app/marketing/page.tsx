"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Megaphone,
  Mail,
  Phone,
  MessageSquare,
  Search,
  Filter,
  Plus,
  Play,
  Pause,
  BarChart3,
  Target,
  Users,
  DollarSign,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  Edit,
  MoreHorizontal,
  Send,
  FileText,
  Volume2,
  MapPin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GlowCard, TiltCard, NumberTicker, BorderBeam } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

type CampaignType = "direct_mail" | "cold_call" | "rvm" | "sms" | "ppc";
type CampaignStatus = "active" | "paused" | "scheduled" | "completed" | "draft";

interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  targetList: string;
  totalRecords: number;
  sent: number;
  delivered: number;
  responses: number;
  leads: number;
  cost: number;
  startDate: string;
  endDate?: string;
}

const CAMPAIGNS: Campaign[] = [
  {
    id: "1",
    name: "Cuyahoga Probate Mailer",
    type: "direct_mail",
    status: "active",
    targetList: "Probate Leads - Cuyahoga",
    totalRecords: 2500,
    sent: 2500,
    delivered: 2387,
    responses: 127,
    leads: 23,
    cost: 1875,
    startDate: "2024-03-01",
  },
  {
    id: "2",
    name: "Summit County Cold Calls",
    type: "cold_call",
    status: "active",
    targetList: "Absentee Owners - Summit",
    totalRecords: 1200,
    sent: 847,
    delivered: 423,
    responses: 89,
    leads: 12,
    cost: 450,
    startDate: "2024-03-05",
  },
  {
    id: "3",
    name: "Tax Lien RVM Blast",
    type: "rvm",
    status: "completed",
    targetList: "Tax Lien Properties",
    totalRecords: 5000,
    sent: 5000,
    delivered: 4750,
    responses: 312,
    leads: 47,
    cost: 500,
    startDate: "2024-02-20",
    endDate: "2024-02-21",
  },
  {
    id: "4",
    name: "Vacant Property SMS",
    type: "sms",
    status: "paused",
    targetList: "Vacant Properties - All",
    totalRecords: 3500,
    sent: 1200,
    delivered: 1150,
    responses: 78,
    leads: 15,
    cost: 120,
    startDate: "2024-03-08",
  },
  {
    id: "5",
    name: "Google Ads - Cash Buyers",
    type: "ppc",
    status: "active",
    targetList: "Google Keywords",
    totalRecords: 0,
    sent: 15000,
    delivered: 15000,
    responses: 234,
    leads: 18,
    cost: 2340,
    startDate: "2024-02-01",
  },
  {
    id: "6",
    name: "Pre-Foreclosure Mailer Q2",
    type: "direct_mail",
    status: "scheduled",
    targetList: "Pre-Foreclosure - OH",
    totalRecords: 4000,
    sent: 0,
    delivered: 0,
    responses: 0,
    leads: 0,
    cost: 0,
    startDate: "2024-04-01",
  },
];

const STATS = [
  { label: "Active Campaigns", value: 8, displayValue: "8", icon: Megaphone, color: "orange", prefix: "", suffix: "" },
  { label: "Total Leads (MTD)", value: 127, displayValue: "127", icon: Target, color: "green", prefix: "", suffix: "" },
  { label: "Response Rate", value: 5.2, displayValue: "5.2%", icon: TrendingUp, color: "cyan", prefix: "", suffix: "%", decimals: 1 },
  { label: "Spend (MTD)", value: 4285, displayValue: "$4,285", icon: DollarSign, color: "yellow", prefix: "$", suffix: "" },
];

const CHANNEL_STATS = [
  {
    channel: "Direct Mail",
    icon: Mail,
    campaigns: 4,
    leads: 52,
    spend: 2875,
    cpl: 55.29,
    color: "orange"
  },
  {
    channel: "Cold Calling",
    icon: Phone,
    campaigns: 2,
    leads: 28,
    spend: 650,
    cpl: 23.21,
    color: "blue"
  },
  {
    channel: "RVM",
    icon: Volume2,
    campaigns: 3,
    leads: 67,
    spend: 750,
    cpl: 11.19,
    color: "purple"
  },
  {
    channel: "SMS",
    icon: MessageSquare,
    campaigns: 2,
    leads: 35,
    spend: 280,
    cpl: 8.00,
    color: "green"
  },
];

function getCampaignTypeIcon(type: CampaignType) {
  switch (type) {
    case "direct_mail":
      return <Mail className="size-4" />;
    case "cold_call":
      return <Phone className="size-4" />;
    case "rvm":
      return <Volume2 className="size-4" />;
    case "sms":
      return <MessageSquare className="size-4" />;
    case "ppc":
      return <Target className="size-4" />;
  }
}

function getCampaignTypeBadge(type: CampaignType) {
  const styles: Record<CampaignType, string> = {
    direct_mail: "bg-orange-500/20 text-orange-400",
    cold_call: "bg-blue-500/20 text-blue-400",
    rvm: "bg-purple-500/20 text-purple-400",
    sms: "bg-green-500/20 text-green-400",
    ppc: "bg-cyan-500/20 text-cyan-400",
  };

  const labels: Record<CampaignType, string> = {
    direct_mail: "Direct Mail",
    cold_call: "Cold Call",
    rvm: "RVM",
    sms: "SMS",
    ppc: "PPC",
  };

  return (
    <Badge className={`${styles[type]} border-0 flex items-center gap-1.5`}>
      {getCampaignTypeIcon(type)}
      {labels[type]}
    </Badge>
  );
}

function getStatusBadge(status: CampaignStatus) {
  const styles: Record<CampaignStatus, string> = {
    active: "bg-green-500/20 text-green-400 border-green-500/30",
    paused: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    scheduled: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    completed: "bg-white/10 text-white/60 border-white/10",
    draft: "bg-white/10 text-white/40 border-white/10",
  };

  const icons: Record<CampaignStatus, React.ReactNode> = {
    active: <Play className="size-3 mr-1" />,
    paused: <Pause className="size-3 mr-1" />,
    scheduled: <Clock className="size-3 mr-1" />,
    completed: <CheckCircle2 className="size-3 mr-1" />,
    draft: <FileText className="size-3 mr-1" />,
  };

  return (
    <Badge variant="outline" className={`${styles[status]} flex items-center`}>
      {icons[status]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

export default function MarketingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"campaigns" | "lists" | "templates">("campaigns");

  const filteredCampaigns = CAMPAIGNS.filter(
    (campaign) =>
      campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.targetList.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Marketing" subtitle="Manage campaigns and lead generation" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Stats */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlowCard
                  className="min-w-[140px] sm:min-w-0 flex-shrink-0 sm:flex-shrink"
                  glowColor={stat.color === "orange" ? "rgba(249, 115, 22, 0.4)" :
                            stat.color === "green" ? "rgba(34, 197, 94, 0.4)" :
                            stat.color === "cyan" ? "rgba(6, 182, 212, 0.4)" :
                            "rgba(234, 179, 8, 0.4)"}
                >
                  <Card className="bg-transparent border-white/[0.06]">
                    <CardContent className="p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                      <div className={`size-9 sm:size-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                        <stat.icon className={`size-4 sm:size-5 text-${stat.color}-400`} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xl sm:text-2xl font-bold truncate">
                          <NumberTicker
                            value={stat.value}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                            decimalPlaces={stat.decimals || 0}
                          />
                        </p>
                        <p className="text-[10px] sm:text-xs text-white/40 truncate">{stat.label}</p>
                      </div>
                    </CardContent>
                  </Card>
                </GlowCard>
              </motion.div>
            ))}
          </div>

          {/* Channel Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="bg-[#0a0a0f] border-white/[0.06] mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <BarChart3 className="size-5 text-orange-400" />
                  Channel Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {CHANNEL_STATS.map((channel, index) => (
                    <motion.div
                      key={channel.channel}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                      className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-colors relative overflow-hidden"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`size-8 rounded-lg bg-${channel.color}-500/20 flex items-center justify-center`}>
                          <channel.icon className={`size-4 text-${channel.color}-400`} />
                        </div>
                        <span className="font-medium text-sm">{channel.channel}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-[10px] text-white/40 mb-0.5">Leads</p>
                          <p className="font-bold text-green-400">{channel.leads}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-white/40 mb-0.5">Cost/Lead</p>
                          <p className="font-bold">${channel.cpl.toFixed(2)}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tabs */}
          <div className="flex items-center gap-2 mb-4 border-b border-white/[0.06] pb-2">
            {[
              { id: "campaigns", label: "Campaigns" },
              { id: "lists", label: "Target Lists" },
              { id: "templates", label: "Templates" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? "bg-orange-500/20 text-orange-400"
                    : "text-white/50 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-orange-500/20 rounded-lg -z-10"
                    transition={{ type: "spring" as const, stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/30" />
                <Input
                  placeholder="Search campaigns..."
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
            <div className="flex items-center gap-2">
              <Button className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0">
                <Plus className="size-4 mr-2" />
                New Campaign
              </Button>
            </div>
          </div>

          {/* Campaigns Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
            >
              {filteredCampaigns.map((campaign, index) => {
                const deliveryRate = campaign.sent > 0 ? Math.round((campaign.delivered / campaign.sent) * 100) : 0;
                const responseRate = campaign.delivered > 0 ? ((campaign.responses / campaign.delivered) * 100).toFixed(1) : "0";
                const conversionRate = campaign.responses > 0 ? ((campaign.leads / campaign.responses) * 100).toFixed(1) : "0";
                const cpl = campaign.leads > 0 ? (campaign.cost / campaign.leads).toFixed(2) : "0";

                return (
                  <motion.div
                    key={campaign.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                  >
                    <TiltCard tiltAmount={5}>
                      <Card className="bg-[#0a0a0f] border-white/[0.06] hover:border-white/[0.12] transition-all relative overflow-hidden">
                        {campaign.status === "active" && (
                          <BorderBeam size={150} duration={10} colorFrom="#f97316" colorTo="#22c55e" />
                        )}
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold truncate mb-1">{campaign.name}</h3>
                              <div className="flex items-center gap-2 flex-wrap">
                                {getCampaignTypeBadge(campaign.type)}
                                {getStatusBadge(campaign.status)}
                              </div>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="size-8 text-white/40 hover:text-white">
                                  <MoreHorizontal className="size-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-[#0a0a0f] border-white/[0.08]">
                                <DropdownMenuItem className="text-white/70">
                                  <Eye className="size-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-white/70">
                                  <Edit className="size-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-white/70">
                                  {campaign.status === "active" ? (
                                    <>
                                      <Pause className="size-4 mr-2" />
                                      Pause
                                    </>
                                  ) : (
                                    <>
                                      <Play className="size-4 mr-2" />
                                      Resume
                                    </>
                                  )}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>

                          <div className="flex items-center gap-1.5 text-xs text-white/50 mb-4">
                            <MapPin className="size-3" />
                            <span className="truncate">{campaign.targetList}</span>
                          </div>

                          {/* Progress */}
                          <div className="mb-4">
                            <div className="flex justify-between text-xs mb-1.5">
                              <span className="text-white/50">Delivery Progress</span>
                              <span className="text-white/70">{campaign.sent.toLocaleString()} / {campaign.totalRecords.toLocaleString() || "∞"}</span>
                            </div>
                            <Progress
                              value={campaign.totalRecords > 0 ? (campaign.sent / campaign.totalRecords) * 100 : 100}
                              className="h-2 bg-white/[0.06]"
                            />
                          </div>

                          {/* Stats Grid */}
                          <div className="grid grid-cols-4 gap-2 mb-3">
                            <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                              <p className="text-[10px] text-white/40 mb-0.5">Delivered</p>
                              <p className="font-bold text-sm">{deliveryRate}%</p>
                            </div>
                            <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                              <p className="text-[10px] text-white/40 mb-0.5">Response</p>
                              <p className="font-bold text-sm text-cyan-400">{responseRate}%</p>
                            </div>
                            <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                              <p className="text-[10px] text-white/40 mb-0.5">Leads</p>
                              <p className="font-bold text-sm text-green-400">{campaign.leads}</p>
                            </div>
                            <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                              <p className="text-[10px] text-white/40 mb-0.5">CPL</p>
                              <p className="font-bold text-sm text-yellow-400">${cpl}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-xs text-white/40 pt-3 border-t border-white/[0.06]">
                            <div className="flex items-center gap-1">
                              <Calendar className="size-3" />
                              Started {campaign.startDate}
                            </div>
                            <span className="font-medium text-white/60">${campaign.cost.toLocaleString()} spent</span>
                          </div>
                        </CardContent>
                      </Card>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
