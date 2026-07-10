"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Search,
  Plus,
  MoreHorizontal,
  Phone,
  Mail,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Star,
  TrendingUp,
  Activity,
  MessageSquare,
  Video,
  FileText,
  Target,
  Award,
  Timer,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { GlowCard, TiltCard, NumberTicker, BorderBeam } from "@/components/motion";

type TeamRole = "acquisitions" | "dispositions" | "admin" | "cold_caller" | "lead_manager";
type MemberStatus = "online" | "away" | "offline";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: TeamRole;
  status: MemberStatus;
  avatar?: string;
  location: string;
  timezone: string;
  startDate: string;
  tasksCompleted: number;
  tasksTotal: number;
  leadsHandled: number;
  callsMade: number;
  responseTime: number; // minutes
  rating: number;
  isVA: boolean;
}

interface Task {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "in_progress" | "completed";
  category: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Maria Santos",
    email: "maria@team.com",
    phone: "+1 (216) 555-0001",
    role: "cold_caller",
    status: "online",
    location: "Philippines",
    timezone: "PHT (UTC+8)",
    startDate: "2023-06-15",
    tasksCompleted: 145,
    tasksTotal: 150,
    leadsHandled: 892,
    callsMade: 2340,
    responseTime: 12,
    rating: 4.8,
    isVA: true,
  },
  {
    id: "2",
    name: "John Rodriguez",
    email: "john@team.com",
    phone: "+1 (216) 555-0002",
    role: "acquisitions",
    status: "online",
    location: "Cleveland, OH",
    timezone: "EST (UTC-5)",
    startDate: "2022-01-10",
    tasksCompleted: 78,
    tasksTotal: 85,
    leadsHandled: 156,
    callsMade: 890,
    responseTime: 8,
    rating: 4.9,
    isVA: false,
  },
  {
    id: "3",
    name: "Anna Reyes",
    email: "anna@team.com",
    phone: "+1 (216) 555-0003",
    role: "lead_manager",
    status: "away",
    location: "Philippines",
    timezone: "PHT (UTC+8)",
    startDate: "2023-09-01",
    tasksCompleted: 234,
    tasksTotal: 250,
    leadsHandled: 1205,
    callsMade: 156,
    responseTime: 15,
    rating: 4.7,
    isVA: true,
  },
  {
    id: "4",
    name: "Mike Thompson",
    email: "mike@team.com",
    phone: "+1 (216) 555-0004",
    role: "dispositions",
    status: "online",
    location: "Columbus, OH",
    timezone: "EST (UTC-5)",
    startDate: "2022-08-20",
    tasksCompleted: 92,
    tasksTotal: 100,
    leadsHandled: 89,
    callsMade: 450,
    responseTime: 5,
    rating: 4.9,
    isVA: false,
  },
  {
    id: "5",
    name: "Sarah Chen",
    email: "sarah@team.com",
    phone: "+1 (216) 555-0005",
    role: "admin",
    status: "offline",
    location: "Remote",
    timezone: "PST (UTC-8)",
    startDate: "2023-02-15",
    tasksCompleted: 189,
    tasksTotal: 200,
    leadsHandled: 0,
    callsMade: 0,
    responseTime: 20,
    rating: 4.6,
    isVA: true,
  },
];

const PENDING_TASKS: Task[] = [
  {
    id: "1",
    title: "Follow up with Robert Martinez - Hot Lead",
    assignee: "John Rodriguez",
    dueDate: "Today, 2:00 PM",
    priority: "high",
    status: "pending",
    category: "Acquisitions",
  },
  {
    id: "2",
    title: "Send contract to Mike Johnson",
    assignee: "Mike Thompson",
    dueDate: "Today, 4:00 PM",
    priority: "high",
    status: "in_progress",
    category: "Dispositions",
  },
  {
    id: "3",
    title: "Call 50 leads from probate list",
    assignee: "Maria Santos",
    dueDate: "Today, 6:00 PM",
    priority: "medium",
    status: "in_progress",
    category: "Cold Calling",
  },
  {
    id: "4",
    title: "Update CRM with new buyer contacts",
    assignee: "Anna Reyes",
    dueDate: "Tomorrow",
    priority: "low",
    status: "pending",
    category: "Admin",
  },
];

const STATS = [
  { label: "Team Members", value: 5, displayValue: "5", icon: Users, color: "orange" },
  { label: "Tasks Today", value: 23, displayValue: "23", icon: Target, color: "blue" },
  { label: "Avg Response", value: 12, displayValue: "12m", icon: Timer, color: "green", suffix: "m" },
  { label: "Team Rating", value: 4.8, displayValue: "4.8", icon: Star, color: "yellow", decimalPlaces: 1 },
];

function getRoleBadge(role: TeamRole) {
  const styles: Record<TeamRole, string> = {
    acquisitions: "bg-green-500/20 text-green-400",
    dispositions: "bg-blue-500/20 text-blue-400",
    admin: "bg-purple-500/20 text-purple-400",
    cold_caller: "bg-orange-500/20 text-orange-400",
    lead_manager: "bg-cyan-500/20 text-cyan-400",
  };

  const labels: Record<TeamRole, string> = {
    acquisitions: "Acquisitions",
    dispositions: "Dispositions",
    admin: "Admin",
    cold_caller: "Cold Caller",
    lead_manager: "Lead Manager",
  };

  return (
    <Badge className={`${styles[role]} border-0`}>
      {labels[role]}
    </Badge>
  );
}

function getStatusIndicator(status: MemberStatus) {
  const colors: Record<MemberStatus, string> = {
    online: "bg-green-500",
    away: "bg-yellow-500",
    offline: "bg-white/20",
  };

  const pulseColors: Record<MemberStatus, string> = {
    online: "bg-green-500",
    away: "bg-yellow-500",
    offline: "bg-white/20",
  };

  return (
    <div className="relative">
      <div className={`size-3 rounded-full ${colors[status]} ring-2 ring-[#0a0a0f]`} />
      {status !== "offline" && (
        <motion.div
          className={`absolute inset-0 size-3 rounded-full ${pulseColors[status]}`}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.7, 0, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
      )}
    </div>
  );
}

function getPriorityBadge(priority: string) {
  const styles: Record<string, string> = {
    high: "bg-red-500/20 text-red-400 border-red-500/30",
    medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    low: "bg-white/10 text-white/60 border-white/10",
  };

  return (
    <Badge variant="outline" className={styles[priority]}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </Badge>
  );
}

function getTaskStatusBadge(status: string) {
  const styles: Record<string, string> = {
    pending: "bg-white/10 text-white/60",
    in_progress: "bg-blue-500/20 text-blue-400",
    completed: "bg-green-500/20 text-green-400",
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
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const tabContentVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
  exit: {
    opacity: 0,
    x: 20,
    transition: {
      duration: 0.2,
    },
  },
};

export default function TeamPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"members" | "tasks" | "performance">("members");

  const filteredMembers = TEAM_MEMBERS.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const onlineCount = TEAM_MEMBERS.filter(m => m.status === "online").length;
  const vaCount = TEAM_MEMBERS.filter(m => m.isVA).length;

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Team" subtitle="Manage your team and VAs" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Stats with GlowCard and NumberTicker */}
          <motion.div
            className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {STATS.map((stat, index) => (
              <motion.div key={stat.label} variants={itemVariants}>
                <GlowCard
                  className="min-w-[140px] sm:min-w-0 flex-shrink-0 sm:flex-shrink"
                  glowColor={
                    stat.color === "orange" ? "rgba(249, 115, 22, 0.4)" :
                    stat.color === "blue" ? "rgba(59, 130, 246, 0.4)" :
                    stat.color === "green" ? "rgba(34, 197, 94, 0.4)" :
                    "rgba(234, 179, 8, 0.4)"
                  }
                >
                  <Card className="bg-transparent border-0">
                    <CardContent className="p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                      <div className={`size-9 sm:size-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                        <stat.icon className={`size-4 sm:size-5 text-${stat.color}-400`} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xl sm:text-2xl font-bold truncate">
                          <NumberTicker
                            value={stat.value}
                            suffix={stat.suffix || ""}
                            decimalPlaces={stat.decimalPlaces || 0}
                            delay={index * 0.1}
                          />
                        </p>
                        <p className="text-[10px] sm:text-xs text-white/40 truncate">{stat.label}</p>
                      </div>
                    </CardContent>
                  </Card>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Quick Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-[#0a0a0f] border-white/[0.06] mb-6">
              <CardContent className="p-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <div className="size-3 rounded-full bg-green-500" />
                        <motion.div
                          className="absolute inset-0 size-3 rounded-full bg-green-500"
                          animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" as const }}
                        />
                      </div>
                      <span className="text-sm"><strong>{onlineCount}</strong> Online</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <div className="size-3 rounded-full bg-yellow-500" />
                        <motion.div
                          className="absolute inset-0 size-3 rounded-full bg-yellow-500"
                          animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" as const, delay: 0.5 }}
                        />
                      </div>
                      <span className="text-sm"><strong>{TEAM_MEMBERS.filter(m => m.status === "away").length}</strong> Away</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full bg-white/20" />
                      <span className="text-sm"><strong>{TEAM_MEMBERS.filter(m => m.status === "offline").length}</strong> Offline</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-orange-500/20 text-orange-400 border-0">
                      {vaCount} VAs
                    </Badge>
                    <Badge className="bg-blue-500/20 text-blue-400 border-0">
                      {TEAM_MEMBERS.length - vaCount} In-House
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tabs */}
          <div className="flex items-center justify-between mb-4 border-b border-white/[0.06] pb-2">
            <div className="flex items-center gap-2">
              {[
                { id: "members", label: "Team Members" },
                { id: "tasks", label: "Tasks" },
                { id: "performance", label: "Performance" },
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors relative ${
                    activeTab === tab.id
                      ? "text-orange-400"
                      : "text-white/50 hover:text-white hover:bg-white/[0.04]"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      className="absolute inset-0 bg-orange-500/20 rounded-lg"
                      layoutId="activeTab"
                      transition={{ type: "spring" as const, stiffness: 500, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              ))}
            </div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="bg-gradient-to-r from-orange-500 to-pink-600 text-white border-0">
                <Plus className="size-4 mr-2" />
                Add Member
              </Button>
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "members" && (
              <motion.div
                key="members"
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {/* Search */}
                <div className="mb-4">
                  <div className="relative max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/30" />
                    <Input
                      placeholder="Search team..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30 focus-visible:ring-orange-500/50"
                    />
                  </div>
                </div>

                {/* Team Grid with staggered animation */}
                <motion.div
                  className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {filteredMembers.map((member, index) => {
                    const taskProgress = Math.round((member.tasksCompleted / member.tasksTotal) * 100);

                    return (
                      <motion.div key={member.id} variants={itemVariants}>
                        <TiltCard tiltAmount={8}>
                          <Card className="bg-[#0a0a0f] border-white/[0.06] hover:border-white/[0.12] transition-all relative overflow-hidden">
                            <BorderBeam size={100} duration={8} delay={index * 0.5} />
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                  <div className="relative">
                                    <motion.div
                                      whileHover={{ scale: 1.1 }}
                                      transition={{ type: "spring" as const, stiffness: 400, damping: 17 }}
                                    >
                                      <Avatar className="size-12 ring-2 ring-white/10">
                                        <AvatarFallback className="bg-gradient-to-br from-orange-500/50 to-pink-600/50 text-white">
                                          {member.name.split(" ").map((n) => n[0]).join("")}
                                        </AvatarFallback>
                                      </Avatar>
                                    </motion.div>
                                    <div className="absolute -bottom-0.5 -right-0.5">
                                      {getStatusIndicator(member.status)}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <h3 className="font-semibold">{member.name}</h3>
                                      {member.isVA && (
                                        <Badge className="bg-purple-500/20 text-purple-400 border-0 text-[10px]">VA</Badge>
                                      )}
                                    </div>
                                    {getRoleBadge(member.role)}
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
                                      <MessageSquare className="size-4 mr-2" />
                                      Message
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-white/70">
                                      <Video className="size-4 mr-2" />
                                      Video Call
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-white/70">
                                      <FileText className="size-4 mr-2" />
                                      View Tasks
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-white/[0.06]" />
                                    <DropdownMenuItem className="text-white/70">
                                      <BarChart3 className="size-4 mr-2" />
                                      Performance
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>

                              <div className="space-y-3">
                                <div className="flex items-center gap-2 text-xs text-white/50">
                                  <Clock className="size-3" />
                                  <span>{member.timezone}</span>
                                  <span className="text-white/20">|</span>
                                  <span>{member.location}</span>
                                </div>

                                {/* Task Progress */}
                                <div>
                                  <div className="flex justify-between text-xs mb-1">
                                    <span className="text-white/50">Tasks</span>
                                    <span className="font-mono">{member.tasksCompleted}/{member.tasksTotal}</span>
                                  </div>
                                  <Progress value={taskProgress} className="h-1.5 bg-white/[0.06]" />
                                </div>

                                {/* Stats Row */}
                                <div className="grid grid-cols-3 gap-2 pt-2">
                                  <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                                    <p className="text-[10px] text-white/40">Leads</p>
                                    <p className="font-bold text-sm">{member.leadsHandled}</p>
                                  </div>
                                  <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                                    <p className="text-[10px] text-white/40">Calls</p>
                                    <p className="font-bold text-sm">{member.callsMade}</p>
                                  </div>
                                  <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                                    <p className="text-[10px] text-white/40">Rating</p>
                                    <p className="font-bold text-sm text-yellow-400 flex items-center justify-center gap-1">
                                      <Star className="size-3 fill-yellow-400" />
                                      {member.rating}
                                    </p>
                                  </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="flex gap-2 pt-2">
                                  <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Button variant="outline" size="sm" className="w-full border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white">
                                      <Phone className="size-3 mr-1.5" />
                                      Call
                                    </Button>
                                  </motion.div>
                                  <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Button variant="outline" size="sm" className="w-full border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white">
                                      <Mail className="size-3 mr-1.5" />
                                      Email
                                    </Button>
                                  </motion.div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TiltCard>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}

            {activeTab === "tasks" && (
              <motion.div
                key="tasks"
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">Pending Tasks</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {PENDING_TASKS.map((task, index) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-colors"
                        whileHover={{ scale: 1.01, x: 4 }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="size-10 rounded-lg bg-white/[0.04] flex items-center justify-center">
                            <Target className="size-5 text-orange-400" />
                          </div>
                          <div>
                            <p className="font-medium">{task.title}</p>
                            <div className="flex items-center gap-2 text-xs text-white/50 mt-1">
                              <span>{task.assignee}</span>
                              <span className="text-white/20">|</span>
                              <span>{task.category}</span>
                              <span className="text-white/20">|</span>
                              <span className="flex items-center gap-1">
                                <Clock className="size-3" />
                                {task.dueDate}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getPriorityBadge(task.priority)}
                          {getTaskStatusBadge(task.status)}
                        </div>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "performance" && (
              <motion.div
                key="performance"
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid gap-6 lg:grid-cols-2"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="bg-[#0a0a0f] border-white/[0.06]">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Award className="size-5 text-yellow-400" />
                        Top Performers
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {TEAM_MEMBERS.sort((a, b) => b.rating - a.rating).slice(0, 3).map((member, index) => (
                        <motion.div
                          key={member.id}
                          className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02]"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.15 }}
                          whileHover={{ scale: 1.02, x: 4 }}
                        >
                          <div className="flex items-center gap-3">
                            <motion.div
                              className={`size-8 rounded-full flex items-center justify-center font-bold text-sm ${
                                index === 0 ? "bg-yellow-500/20 text-yellow-400" :
                                index === 1 ? "bg-white/20 text-white/60" :
                                "bg-orange-500/20 text-orange-400"
                              }`}
                              animate={index === 0 ? { scale: [1, 1.1, 1] } : {}}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              #{index + 1}
                            </motion.div>
                            <div>
                              <p className="font-medium">{member.name}</p>
                              <p className="text-xs text-white/40">{member.role.replace("_", " ")}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-yellow-400">
                            <Star className="size-4 fill-yellow-400" />
                            <span className="font-bold">{member.rating}</span>
                          </div>
                        </motion.div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="bg-[#0a0a0f] border-white/[0.06]">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Activity className="size-5 text-green-400" />
                        Team Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { label: "Total Calls Today", value: 234, color: "text-green-400" },
                        { label: "Leads Contacted", value: 89, color: "text-cyan-400" },
                        { label: "Tasks Completed", value: 45, color: "text-orange-400" },
                        { label: "Avg Response Time", value: 12, suffix: " min", color: "text-white" },
                      ].map((item, index) => (
                        <motion.div
                          key={item.label}
                          className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02]"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + index * 0.1 }}
                          whileHover={{ scale: 1.02, x: 4 }}
                        >
                          <span className="text-sm text-white/70">{item.label}</span>
                          <span className={`font-bold ${item.color}`}>
                            <NumberTicker value={item.value} suffix={item.suffix || ""} delay={0.5 + index * 0.1} />
                          </span>
                        </motion.div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
