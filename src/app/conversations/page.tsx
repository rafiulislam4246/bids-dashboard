"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Send,
  Reply,
  Zap,
  Search,
  Filter,
  Flame,
  ThumbsUp,
  Ban,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { GlowCard, BorderBeam, GradientText, TiltCard } from "@/components/motion";

// Animation variants
const listItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.3,
      ease: "easeOut" as const,
    },
  }),
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
};

const messageVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.3,
      ease: "easeOut" as const,
    },
  }),
  exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } },
};

const tabVariants = {
  inactive: { scale: 1 },
  active: { scale: 1.02, transition: { type: "spring" as const, stiffness: 300, damping: 20 } },
};

const pulseAnimation = {
  scale: [1, 1.2, 1],
  opacity: [1, 0.8, 1],
  transition: {
    duration: 1.5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

// Conversation Log - Shows deal sends, buyer replies, and system responses
const CONVERSATIONS = [
  {
    id: 1,
    deal: "1423 Oak Street",
    dealCity: "Cleveland, OH",
    buyer: "Mike Johnson",
    buyerCompany: "Cleveland Cash Buyers",
    phone: "+1 (216) 555-0123",
    avatar: "MJ",
    timeline: [
      { type: "sent", message: "New deal: 1423 Oak Street, Cleveland OH - $85K asking, ARV $145K. 3bd/2ba, 1450sqft. Interested?", time: "2 hours ago", by: "System" },
      { type: "reply", message: "Very interested! What's the repair estimate?", time: "1 hour ago", by: "Buyer" },
      { type: "auto", message: "Thanks for your interest! Repair estimate is $25K. Want more details or schedule a showing?", time: "1 hour ago", by: "Auto-Reply" },
      { type: "reply", message: "Yes, I want to put an offer in. Can we talk?", time: "5 min ago", by: "Buyer" },
    ],
    status: "hot",
    lastActivity: "5 min ago",
  },
  {
    id: 2,
    deal: "892 Maple Ave",
    dealCity: "Akron, OH",
    buyer: "Sarah Williams",
    buyerCompany: "Ohio Flip Masters",
    phone: "+1 (330) 555-0456",
    avatar: "SW",
    timeline: [
      { type: "sent", message: "New deal: 892 Maple Ave, Akron OH - $62K asking, ARV $110K. 4bd/1ba, 1680sqft.", time: "5 hours ago", by: "System" },
      { type: "reply", message: "Looks good! Can I see photos?", time: "4 hours ago", by: "Buyer" },
      { type: "auto", message: "Photos attached! This one's moving fast. Let me know if you have questions.", time: "4 hours ago", by: "Auto-Reply" },
      { type: "reply", message: "Can we schedule a call today?", time: "15 min ago", by: "Buyer" },
    ],
    status: "interested",
    lastActivity: "15 min ago",
  },
  {
    id: 3,
    deal: "2156 Pine Rd",
    dealCity: "Columbus, OH",
    buyer: "James Wilson",
    buyerCompany: "Capital City Buyers",
    phone: "+1 (614) 555-0789",
    avatar: "JW",
    timeline: [
      { type: "sent", message: "New deal: 2156 Pine Rd, Columbus OH - $125K asking, ARV $195K. Duplex, great rental potential!", time: "1 day ago", by: "System" },
      { type: "reply", message: "STOP - remove me from list", time: "1 day ago", by: "Buyer" },
      { type: "auto", message: "You've been removed from our list. Reply START to resubscribe anytime.", time: "1 day ago", by: "Auto-Reply" },
    ],
    status: "dnc",
    lastActivity: "1 day ago",
  },
  {
    id: 4,
    deal: "445 Birch Lane",
    dealCity: "Toledo, OH",
    buyer: "Emily Brown",
    buyerCompany: "Quick Close Properties",
    phone: "+1 (419) 555-0321",
    avatar: "EB",
    timeline: [
      { type: "sent", message: "New deal: 445 Birch Lane, Toledo OH - $48K asking, ARV $82K. Great starter flip!", time: "3 days ago", by: "System" },
      { type: "reply", message: "Interesting. What area is this in?", time: "3 days ago", by: "Buyer" },
      { type: "auto", message: "It's in the Old West End neighborhood. Lots of recent flips in the area. Want me to send comps?", time: "3 days ago", by: "Auto-Reply" },
      { type: "reply", message: "Yes please send comps", time: "2 days ago", by: "Buyer" },
      { type: "sent", message: "Here are 3 recent comps within 0.5 miles: 421 Birch ($89K), 502 Oak ($78K), 388 Elm ($85K)", time: "2 days ago", by: "System" },
      { type: "reply", message: "Thanks! I'll think about it", time: "2 days ago", by: "Buyer" },
    ],
    status: "interested",
    lastActivity: "2 days ago",
  },
  {
    id: 5,
    deal: "1423 Oak Street",
    dealCity: "Cleveland, OH",
    buyer: "David Chen",
    buyerCompany: "Midwest Investments",
    phone: "+1 (614) 555-0654",
    avatar: "DC",
    timeline: [
      { type: "sent", message: "New deal: 1423 Oak Street, Cleveland OH - $85K asking, ARV $145K. 3bd/2ba, 1450sqft.", time: "2 hours ago", by: "System" },
      { type: "reply", message: "I know this area well. Very interested!", time: "1.5 hours ago", by: "Buyer" },
      { type: "auto", message: "Great! This one's getting a lot of attention. Want to schedule a showing?", time: "1.5 hours ago", by: "Auto-Reply" },
      { type: "reply", message: "Yes, can I see it tomorrow morning?", time: "1 hour ago", by: "Buyer" },
    ],
    status: "hot",
    lastActivity: "1 hour ago",
  },
];

const STATUS_FILTERS = [
  { key: "all", label: "All", count: CONVERSATIONS.length },
  { key: "hot", label: "Hot", count: CONVERSATIONS.filter(c => c.status === "hot").length, color: "text-red-400" },
  { key: "interested", label: "Interested", count: CONVERSATIONS.filter(c => c.status === "interested").length, color: "text-green-400" },
  { key: "dnc", label: "DNC", count: CONVERSATIONS.filter(c => c.status === "dnc").length, color: "text-white/50" },
];

export default function ConversationsPage() {
  const [selectedConversation, setSelectedConversation] = useState<number>(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Simulate typing indicator for demo
  useEffect(() => {
    const selectedConv = CONVERSATIONS.find(c => c.id === selectedConversation);
    if (selectedConv?.status === "hot") {
      const timer = setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 3000);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [selectedConversation]);

  const filteredConversations = CONVERSATIONS.filter(conv => {
    const matchesStatus = statusFilter === "all" || conv.status === statusFilter;
    const matchesSearch = conv.buyer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          conv.deal.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const selectedConv = CONVERSATIONS.find(c => c.id === selectedConversation);

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Conversations" subtitle="Buyer responses and messages" />
        <main className="flex-1 p-4 sm:p-6 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Conversations</h1>
            <p className="text-white/50 text-xs sm:text-sm">Track all buyer communications</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/30" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
            />
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible">
          {STATUS_FILTERS.map((filter) => (
            <motion.button
              key={filter.key}
              onClick={() => setStatusFilter(filter.key)}
              variants={tabVariants}
              animate={statusFilter === filter.key ? "active" : "inactive"}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${
                statusFilter === filter.key
                  ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                  : "bg-white/[0.04] text-white/60 border border-transparent hover:bg-white/[0.08]"
              }`}
            >
              <span className={filter.color}>{filter.label}</span>
              <span className="ml-1 sm:ml-2 text-white/40">({filter.count})</span>
            </motion.button>
          ))}
        </div>

        {/* Main Content */}
        <GlowCard className="flex-1 overflow-hidden" glowColor="rgba(249, 115, 22, 0.3)">
          <Card className="bg-transparent border-white/[0.06] h-full">
            <CardContent className="p-0 h-full">
              <div className="flex flex-col lg:flex-row h-full">
                {/* Conversation List */}
                <div className="w-full lg:w-[350px] border-b lg:border-b-0 lg:border-r border-white/[0.06] flex flex-col max-h-[300px] lg:max-h-none">
                  <div className="flex-1 overflow-y-auto">
                    <AnimatePresence mode="popLayout">
                      {filteredConversations.map((conv, index) => (
                        <motion.div
                          key={conv.id}
                          custom={index}
                          variants={listItemVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          layout
                        >
                          <TiltCard tiltAmount={3} className="relative">
                            <motion.div
                              onClick={() => setSelectedConversation(conv.id)}
                              whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
                              whileTap={{ scale: 0.98 }}
                              className={`p-4 border-b border-white/[0.06] cursor-pointer transition-colors relative ${
                                selectedConversation === conv.id ? "bg-orange-500/10" : ""
                              }`}
                            >
                              {/* BorderBeam for HOT leads */}
                              {conv.status === "hot" && selectedConversation === conv.id && (
                                <BorderBeam size={100} duration={8} colorFrom="#ef4444" colorTo="#f97316" />
                              )}
                              <div className="flex items-start gap-3">
                                <div className="relative">
                                  <Avatar className="size-11">
                                    <AvatarFallback className={`text-white text-sm font-medium ${
                                      conv.status === "hot" ? "bg-gradient-to-br from-red-500 to-orange-500" :
                                      conv.status === "interested" ? "bg-gradient-to-br from-green-500 to-emerald-500" :
                                      "bg-gradient-to-br from-gray-500 to-gray-600"
                                    }`}>
                                      {conv.avatar}
                                    </AvatarFallback>
                                  </Avatar>
                                  {conv.status === "hot" && (
                                    <motion.div
                                      className="absolute -top-1 -right-1 size-5 bg-red-500 rounded-full flex items-center justify-center"
                                      animate={pulseAnimation}
                                    >
                                      <Flame className="size-3 text-white" />
                                    </motion.div>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between mb-1">
                                    <p className="font-semibold text-sm truncate">
                                      {conv.status === "hot" ? (
                                        <GradientText gradient="from-red-400 via-orange-400 to-yellow-400" animate>
                                          {conv.buyer}
                                        </GradientText>
                                      ) : (
                                        conv.buyer
                                      )}
                                    </p>
                                    <span className="text-[10px] text-white/30 whitespace-nowrap ml-2">{conv.lastActivity}</span>
                                  </div>
                                  <p className="text-xs text-orange-400 truncate">{conv.deal}</p>
                                  <p className="text-xs text-white/40 truncate mt-1">
                                    {conv.timeline[conv.timeline.length - 1].message}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          </TiltCard>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

              {/* Conversation Detail */}
              <div className="flex-1 flex flex-col">
                <AnimatePresence mode="wait">
                  {selectedConv && (
                    <motion.div
                      key={selectedConv.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3, ease: "easeOut" as const }}
                      className="flex-1 flex flex-col"
                    >
                      {/* Conversation Header */}
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="p-4 border-b border-white/[0.06] bg-white/[0.02]"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <motion.div
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring" as const, stiffness: 300, damping: 20 }}
                            >
                              <Avatar className="size-12">
                                <AvatarFallback className={`text-white text-sm font-medium ${
                                  selectedConv.status === "hot" ? "bg-gradient-to-br from-red-500 to-orange-500" :
                                  selectedConv.status === "interested" ? "bg-gradient-to-br from-green-500 to-emerald-500" :
                                  "bg-gradient-to-br from-gray-500 to-gray-600"
                                }`}>
                                  {selectedConv.avatar}
                                </AvatarFallback>
                              </Avatar>
                            </motion.div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">
                                  {selectedConv.status === "hot" ? (
                                    <GradientText gradient="from-red-400 via-orange-400 to-yellow-400" animate>
                                      {selectedConv.buyer}
                                    </GradientText>
                                  ) : (
                                    selectedConv.buyer
                                  )}
                                </h3>
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring" as const, stiffness: 500, damping: 25, delay: 0.2 }}
                                >
                                  <Badge variant="secondary" className={`text-[10px] border-0 ${
                                    selectedConv.status === "hot" ? "bg-red-500/20 text-red-400" :
                                    selectedConv.status === "interested" ? "bg-green-500/20 text-green-400" :
                                    "bg-white/10 text-white/50"
                                  }`}>
                                    {selectedConv.status === "hot" ? "HOT LEAD" : selectedConv.status === "interested" ? "INTERESTED" : "DNC"}
                                  </Badge>
                                </motion.div>
                              </div>
                              <p className="text-sm text-white/50">{selectedConv.buyerCompany}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02]">
                                <Phone className="size-4 mr-2" />
                                Call
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02]">
                                <Mail className="size-4 mr-2" />
                                Email
                              </Button>
                            </motion.div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 mt-3 text-sm text-white/40">
                          <span>Deal: <span className="text-orange-400">{selectedConv.deal}</span></span>
                          <span>•</span>
                          <span>{selectedConv.dealCity}</span>
                          <span>•</span>
                          <span>{selectedConv.phone}</span>
                        </div>
                      </motion.div>

                      {/* Messages */}
                      <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        <AnimatePresence mode="popLayout">
                          {selectedConv.timeline.map((msg, idx) => (
                            <motion.div
                              key={`${selectedConv.id}-${idx}`}
                              custom={idx}
                              variants={messageVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                              layout
                              className={`flex ${msg.type === "reply" ? "justify-end" : "justify-start"}`}
                            >
                              <motion.div
                                whileHover={{ scale: 1.01 }}
                                className={`max-w-[70%] ${
                                  msg.type === "sent" ? "bg-orange-500/10 border border-orange-500/20" :
                                  msg.type === "reply" ? "bg-cyan-500/10 border border-cyan-500/20" :
                                  "bg-purple-500/10 border border-purple-500/20"
                                } rounded-2xl p-4`}
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  {msg.type === "sent" && <Send className="size-3 text-orange-400" />}
                                  {msg.type === "reply" && <Reply className="size-3 text-cyan-400" />}
                                  {msg.type === "auto" && <Zap className="size-3 text-purple-400" />}
                                  <span className={`text-xs font-medium ${
                                    msg.type === "sent" ? "text-orange-400" :
                                    msg.type === "reply" ? "text-cyan-400" :
                                    "text-purple-400"
                                  }`}>
                                    {msg.by}
                                  </span>
                                  <span className="text-xs text-white/30">{msg.time}</span>
                                </div>
                                <p className="text-sm text-white/90 leading-relaxed">{msg.message}</p>
                              </motion.div>
                            </motion.div>
                          ))}
                        </AnimatePresence>

                        {/* Typing Indicator */}
                        <AnimatePresence>
                          {isTyping && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              className="flex justify-end"
                            >
                              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl px-4 py-3">
                                <div className="flex items-center gap-1">
                                  <motion.span
                                    className="size-2 bg-cyan-400 rounded-full"
                                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                                  />
                                  <motion.span
                                    className="size-2 bg-cyan-400 rounded-full"
                                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                                  />
                                  <motion.span
                                    className="size-2 bg-cyan-400 rounded-full"
                                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                                  />
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Quick Reply (for future) */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="p-4 border-t border-white/[0.06] bg-white/[0.02]"
                      >
                        <div className="flex items-center gap-3">
                          <Input
                            placeholder="Type a message..."
                            className="flex-1 bg-white/[0.04] border-white/[0.08]"
                          />
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700">
                              <Send className="size-4" />
                            </Button>
                          </motion.div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </CardContent>
        </Card>
        </GlowCard>
      </main>
      </div>
    </div>
  );
}
