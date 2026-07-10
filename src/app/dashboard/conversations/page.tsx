"use client";

import { useState } from "react";
import {
  MessageSquare,
  Send,
  Reply,
  Zap,
  Search,
  Flame,
  Phone,
  Mail,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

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
];

const STATUS_FILTERS = [
  { key: "all", label: "All", count: CONVERSATIONS.length },
  { key: "hot", label: "Hot", count: CONVERSATIONS.filter(c => c.status === "hot").length },
  { key: "interested", label: "Interested", count: CONVERSATIONS.filter(c => c.status === "interested").length },
  { key: "dnc", label: "DNC", count: CONVERSATIONS.filter(c => c.status === "dnc").length },
];

export default function ConversationsPage() {
  const [selectedConversation, setSelectedConversation] = useState<number>(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = CONVERSATIONS.filter(conv => {
    const matchesStatus = statusFilter === "all" || conv.status === statusFilter;
    const matchesSearch = conv.buyer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          conv.deal.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const selectedConv = CONVERSATIONS.find(c => c.id === selectedConversation);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Conversations</h1>
          <p className="text-zinc-400 text-sm">Track all buyer communications</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-zinc-900/50 border-zinc-700 text-white"
          />
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {STATUS_FILTERS.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setStatusFilter(filter.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              statusFilter === filter.key
                ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                : "bg-zinc-800/50 text-zinc-400 border border-transparent hover:bg-zinc-800"
            }`}
          >
            {filter.label}
            <span className="ml-2 text-zinc-500">({filter.count})</span>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardContent className="p-0">
          <div className="flex flex-col lg:flex-row min-h-[500px]">
            {/* Conversation List */}
            <div className="w-full lg:w-[350px] border-b lg:border-b-0 lg:border-r border-zinc-800 max-h-[300px] lg:max-h-none overflow-y-auto">
              {filteredConversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`p-4 border-b border-zinc-800 cursor-pointer transition-colors ${
                    selectedConversation === conv.id ? "bg-indigo-500/10" : "hover:bg-zinc-800/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar className="size-11">
                        <AvatarFallback className={`text-white text-sm font-medium ${
                          conv.status === "hot" ? "bg-red-500" :
                          conv.status === "interested" ? "bg-green-500" :
                          "bg-zinc-500"
                        }`}>
                          {conv.avatar}
                        </AvatarFallback>
                      </Avatar>
                      {conv.status === "hot" && (
                        <div className="absolute -top-1 -right-1 size-5 bg-red-500 rounded-full flex items-center justify-center">
                          <Flame className="size-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className={`font-semibold text-sm truncate ${conv.status === "hot" ? "text-red-400" : "text-white"}`}>
                          {conv.buyer}
                        </p>
                        <span className="text-[10px] text-zinc-600 whitespace-nowrap ml-2">{conv.lastActivity}</span>
                      </div>
                      <p className="text-xs text-indigo-400 truncate">{conv.deal}</p>
                      <p className="text-xs text-zinc-500 truncate mt-1">
                        {conv.timeline[conv.timeline.length - 1].message}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Conversation Detail */}
            <div className="flex-1 flex flex-col">
              {selectedConv && (
                <>
                  {/* Conversation Header */}
                  <div className="p-4 border-b border-zinc-800 bg-zinc-900/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="size-12">
                          <AvatarFallback className={`text-white text-sm font-medium ${
                            selectedConv.status === "hot" ? "bg-red-500" :
                            selectedConv.status === "interested" ? "bg-green-500" :
                            "bg-zinc-500"
                          }`}>
                            {selectedConv.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className={`font-semibold ${selectedConv.status === "hot" ? "text-red-400" : "text-white"}`}>
                              {selectedConv.buyer}
                            </h3>
                            <Badge variant="secondary" className={`text-[10px] border-0 ${
                              selectedConv.status === "hot" ? "bg-red-500/20 text-red-400" :
                              selectedConv.status === "interested" ? "bg-green-500/20 text-green-400" :
                              "bg-zinc-500/20 text-zinc-400"
                            }`}>
                              {selectedConv.status === "hot" ? "HOT LEAD" : selectedConv.status === "interested" ? "INTERESTED" : "DNC"}
                            </Badge>
                          </div>
                          <p className="text-sm text-zinc-500">{selectedConv.buyerCompany}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-800/50">
                          <Phone className="size-4 mr-2" />
                          Call
                        </Button>
                        <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-800/50">
                          <Mail className="size-4 mr-2" />
                          Email
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3 text-sm text-zinc-500">
                      <span>Deal: <span className="text-indigo-400">{selectedConv.deal}</span></span>
                      <span>-</span>
                      <span>{selectedConv.dealCity}</span>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {selectedConv.timeline.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.type === "reply" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[70%] ${
                            msg.type === "sent" ? "bg-indigo-500/10 border border-indigo-500/20" :
                            msg.type === "reply" ? "bg-cyan-500/10 border border-cyan-500/20" :
                            "bg-violet-500/10 border border-violet-500/20"
                          } rounded-2xl p-4`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            {msg.type === "sent" && <Send className="size-3 text-indigo-400" />}
                            {msg.type === "reply" && <Reply className="size-3 text-cyan-400" />}
                            {msg.type === "auto" && <Zap className="size-3 text-violet-400" />}
                            <span className={`text-xs font-medium ${
                              msg.type === "sent" ? "text-indigo-400" :
                              msg.type === "reply" ? "text-cyan-400" :
                              "text-violet-400"
                            }`}>
                              {msg.by}
                            </span>
                            <span className="text-xs text-zinc-600">{msg.time}</span>
                          </div>
                          <p className="text-sm text-zinc-300 leading-relaxed">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Reply */}
                  <div className="p-4 border-t border-zinc-800 bg-zinc-900/30">
                    <div className="flex items-center gap-3">
                      <Input
                        placeholder="Type a message..."
                        className="flex-1 bg-zinc-800/50 border-zinc-700"
                      />
                      <Button className="bg-indigo-500 hover:bg-indigo-600">
                        <Send className="size-4" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
