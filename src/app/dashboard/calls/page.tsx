"use client";

import { useState } from "react";
import {
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Voicemail,
  Play,
  Clock,
  Zap,
  Calendar,
  MoreHorizontal,
  Headphones,
  Bot,
  XCircle,
  AlertTriangle,
  BarChart3,
  Volume2,
  FileText,
  Settings2,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const RECENT_CALLS = [
  { id: "1", leadName: "John Smith", phone: "+1 (216) 555-0123", type: "outbound", outcome: "hot_lead", duration: "4:32", time: "10 min ago", transcript: true, notes: "Very interested, wants follow-up" },
  { id: "2", leadName: "Sarah Johnson", phone: "+1 (330) 555-0456", type: "inbound", outcome: "callback", duration: "2:15", time: "25 min ago", transcript: true, notes: "Scheduled callback for tomorrow" },
  { id: "3", leadName: "Michael Brown", phone: "+1 (614) 555-0789", type: "outbound", outcome: "voicemail", duration: "0:45", time: "1 hour ago", transcript: false, notes: "Left VM - Script 3" },
  { id: "4", leadName: "Emily Davis", phone: "+1 (419) 555-0321", type: "outbound", outcome: "not_interested", duration: "1:23", time: "2 hours ago", transcript: true, notes: "Not selling" },
  { id: "5", leadName: "David Wilson", phone: "+1 (513) 555-0654", type: "outbound", outcome: "no_answer", duration: "0:30", time: "3 hours ago", transcript: false, notes: "Will retry" },
  { id: "6", leadName: "Lisa Anderson", phone: "+1 (216) 555-0987", type: "inbound", outcome: "hot_lead", duration: "6:12", time: "3 hours ago", transcript: true, notes: "Inherited property, motivated" },
];

const STATS = [
  { label: "Calls Today", value: 127, icon: PhoneCall },
  { label: "Outbound", value: 98, icon: PhoneOutgoing },
  { label: "Inbound", value: 29, icon: PhoneIncoming },
  { label: "Hot Leads", value: 12, icon: Zap },
];

const CALL_OUTCOMES = [
  { label: "Hot Lead", count: 12, icon: Zap },
  { label: "Callback", count: 18, icon: Calendar },
  { label: "Voicemail", count: 34, icon: Voicemail },
  { label: "No Answer", count: 28, icon: PhoneMissed },
  { label: "Not Interested", count: 23, icon: XCircle },
  { label: "DNC", count: 12, icon: AlertTriangle },
];

function getOutcomeBadge(outcome: string) {
  const styles: Record<string, string> = {
    hot_lead: "bg-green-500/20 text-green-400 border-green-500/30",
    callback: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    voicemail: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    no_answer: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
    not_interested: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    dnc: "bg-red-500/20 text-red-400 border-red-500/30",
  };
  const label = outcome.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  return <Badge variant="outline" className={styles[outcome] || styles.no_answer}>{label}</Badge>;
}

export default function CallsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "outbound" | "inbound">("all");

  const filteredCalls = RECENT_CALLS.filter((call) => {
    if (activeTab === "all") return true;
    return call.type === activeTab;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">AI Calls</h1>
          <p className="text-zinc-400 text-sm">Inbound & outbound AI voice agent</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-zinc-700 bg-zinc-900/50 text-zinc-300">
            <BarChart3 className="size-4 mr-2" />
            Analytics
          </Button>
          <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
            <Phone className="size-4 mr-2" />
            Start Calling
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <Card key={stat.label} className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="size-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <stat.icon className="size-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Outbound vs Inbound */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-zinc-900/50 border-zinc-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PhoneOutgoing className="size-5 text-violet-400" />
                Outbound Calling
              </div>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <Play className="size-3 mr-1" />
                Active
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-lg bg-zinc-800/50">
                <p className="text-2xl font-bold text-violet-400">98</p>
                <p className="text-xs text-zinc-500">Calls Today</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-zinc-800/50">
                <p className="text-2xl font-bold text-green-400">23%</p>
                <p className="text-xs text-zinc-500">Connect Rate</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-zinc-800/50">
                <p className="text-2xl font-bold text-yellow-400">8</p>
                <p className="text-xs text-zinc-500">Hot Leads</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/20">
              <p className="text-sm text-violet-400 font-medium">6-Call Sequence Active</p>
              <p className="text-xs text-zinc-400 mt-1">Day 1 → 3 → 5 → 8 → 12 → 17</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/50 border-zinc-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PhoneIncoming className="size-5 text-cyan-400" />
                Inbound Reception
              </div>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <Headphones className="size-3 mr-1" />
                24/7 Live
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-lg bg-zinc-800/50">
                <p className="text-2xl font-bold text-cyan-400">29</p>
                <p className="text-xs text-zinc-500">Calls Today</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-zinc-800/50">
                <p className="text-2xl font-bold text-green-400">0</p>
                <p className="text-xs text-zinc-500">Missed</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-zinc-800/50">
                <p className="text-2xl font-bold text-yellow-400">4</p>
                <p className="text-xs text-zinc-500">Hot Leads</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
              <p className="text-sm text-cyan-400 font-medium">AI Answers Instantly</p>
              <p className="text-xs text-zinc-400 mt-1">Qualifies, answers FAQs, transfers hot leads</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Call Outcomes */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-white flex items-center gap-2">
            <BarChart3 className="size-5 text-indigo-400" />
            Today's Call Outcomes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CALL_OUTCOMES.map((outcome) => (
              <div key={outcome.label} className="p-4 rounded-lg bg-zinc-800/50 border border-zinc-700 text-center">
                <outcome.icon className="size-5 mx-auto mb-2 text-indigo-400" />
                <p className="text-xl font-bold text-white">{outcome.count}</p>
                <p className="text-xs text-zinc-400">{outcome.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Call Tabs */}
      <div className="flex items-center gap-2">
        {[
          { id: "all", label: "All Calls" },
          { id: "outbound", label: "Outbound" },
          { id: "inbound", label: "Inbound" },
        ].map((tab) => (
          <Button
            key={tab.id}
            variant="outline"
            size="sm"
            onClick={() => setActiveTab(tab.id as "all" | "outbound" | "inbound")}
            className={activeTab === tab.id
              ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-400"
              : "border-zinc-700 bg-zinc-900/50 text-zinc-400"
            }
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Recent Calls Table */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800">
                <TableHead className="text-zinc-400">Lead</TableHead>
                <TableHead className="text-zinc-400">Type</TableHead>
                <TableHead className="text-zinc-400">Outcome</TableHead>
                <TableHead className="text-zinc-400 text-center">Duration</TableHead>
                <TableHead className="text-zinc-400">Notes</TableHead>
                <TableHead className="text-zinc-400">Time</TableHead>
                <TableHead className="text-zinc-400"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCalls.map((call) => (
                <TableRow key={call.id} className="border-zinc-800 hover:bg-zinc-800/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9">
                        <AvatarFallback className="bg-indigo-500/20 text-indigo-400 text-sm">
                          {call.leadName.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-white">{call.leadName}</p>
                        <p className="text-xs text-zinc-500">{call.phone}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={call.type === "outbound"
                      ? "bg-violet-500/20 text-violet-400 border-violet-500/30"
                      : "bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                    }>
                      {call.type === "outbound" ? <PhoneOutgoing className="size-3 mr-1" /> : <PhoneIncoming className="size-3 mr-1" />}
                      {call.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{getOutcomeBadge(call.outcome)}</TableCell>
                  <TableCell className="text-center text-zinc-400 font-mono">{call.duration}</TableCell>
                  <TableCell>
                    <p className="text-sm text-zinc-400 max-w-[200px] truncate">{call.notes}</p>
                  </TableCell>
                  <TableCell className="text-zinc-500 text-sm">{call.time}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8 text-zinc-500">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800">
                        {call.transcript && (
                          <DropdownMenuItem className="text-zinc-300">
                            <FileText className="size-4 mr-2" />
                            View Transcript
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem className="text-zinc-300">
                          <Volume2 className="size-4 mr-2" />
                          Play Recording
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-zinc-300">
                          <Phone className="size-4 mr-2" />
                          Call Back
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-indigo-400">
                          <Zap className="size-4 mr-2" />
                          Mark Hot Lead
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* AI Agent Status */}
      <Card className="bg-indigo-500/10 border-indigo-500/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-14 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <Bot className="size-7 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">AI Voice Agent</h3>
                <p className="text-sm text-zinc-400">Laura - Title Voice SDR</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-zinc-400">Status</p>
                <p className="text-lg font-bold text-green-400 flex items-center gap-1">
                  <span className="size-2 rounded-full bg-green-400" />
                  Online
                </p>
              </div>
              <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
                <Settings2 className="size-4 mr-2" />
                Configure
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
