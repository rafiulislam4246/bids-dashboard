"use client";

import {
  Plus,
  Play,
  Pause,
  Users,
  Send,
  CheckCircle2,
  Clock,
  TrendingUp,
  MoreHorizontal,
  Eye,
  BarChart3,
  Copy,
  Calendar,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

const CAMPAIGNS = [
  {
    id: "1",
    name: "Cleveland Tax Delinquent",
    status: "Active",
    leads: 847,
    sent: 3420,
    responses: 856,
    interested: 127,
    responseRate: 25.8,
    currentStep: 4,
    startDate: "Apr 12, 2026",
  },
  {
    id: "2",
    name: "Akron Pre-Foreclosure",
    status: "Active",
    leads: 523,
    sent: 1892,
    responses: 412,
    interested: 68,
    responseRate: 22.3,
    currentStep: 3,
    startDate: "Apr 15, 2026",
  },
  {
    id: "3",
    name: "Columbus High Equity",
    status: "Paused",
    leads: 689,
    sent: 2756,
    responses: 623,
    interested: 89,
    responseRate: 23.2,
    currentStep: 5,
    startDate: "Apr 8, 2026",
  },
  {
    id: "4",
    name: "Cincinnati Absentee",
    status: "Draft",
    leads: 456,
    sent: 0,
    responses: 0,
    interested: 0,
    responseRate: 0,
    currentStep: 0,
    startDate: null,
  },
  {
    id: "5",
    name: "Toledo Code Violations",
    status: "Completed",
    leads: 312,
    sent: 1872,
    responses: 498,
    interested: 72,
    responseRate: 27.3,
    currentStep: 6,
    startDate: "Mar 28, 2026",
  },
];

const STATS = [
  { label: "Active Campaigns", value: 2, icon: Play },
  { label: "Total Leads", value: 2827, icon: Users },
  { label: "Messages Sent", value: 9940, icon: Send },
  { label: "Avg Response Rate", value: "24.7%", icon: TrendingUp },
];

const SEQUENCE_STEPS = [
  { day: 1, label: "Day 1", desc: "Initial outreach" },
  { day: 3, label: "Day 3", desc: "Follow-up #1" },
  { day: 5, label: "Day 5", desc: "Follow-up #2" },
  { day: 8, label: "Day 8", desc: "Value add" },
  { day: 12, label: "Day 12", desc: "Soft push" },
  { day: 17, label: "Day 17", desc: "Final attempt" },
];

function getStatusBadge(status: string) {
  const styles: Record<string, { bg: string; icon: typeof Play }> = {
    "Active": { bg: "bg-green-500/20 text-green-400 border-green-500/30", icon: Play },
    "Paused": { bg: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", icon: Pause },
    "Draft": { bg: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30", icon: Clock },
    "Completed": { bg: "bg-blue-500/20 text-blue-400 border-blue-500/30", icon: CheckCircle2 },
  };
  const style = styles[status] || styles["Draft"];
  const Icon = style.icon;
  return (
    <Badge variant="outline" className={style.bg}>
      <Icon className="size-3 mr-1" />
      {status}
    </Badge>
  );
}

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">SMS Campaigns</h1>
          <p className="text-zinc-400 text-sm">Manage your 6-sequence outreach campaigns</p>
        </div>
        <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
          <Plus className="size-4 mr-2" />
          New Campaign
        </Button>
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
                <p className="text-2xl font-bold text-white">{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</p>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 6-Sequence Overview */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-white flex items-center gap-2">
            <Calendar className="size-5 text-indigo-400" />
            6-Touch Sequence
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
            {SEQUENCE_STEPS.map((step, i) => (
              <div key={step.day} className="flex flex-col items-center min-w-[70px]">
                <div className="flex items-center w-full">
                  <div className={`size-10 rounded-full flex items-center justify-center ${
                    i === 0 ? "bg-indigo-500 text-white" : "bg-zinc-800 text-zinc-400"
                  } font-bold text-sm`}>
                    {step.day}
                  </div>
                  {i < SEQUENCE_STEPS.length - 1 && <div className="flex-1 h-0.5 bg-zinc-700 mx-1" />}
                </div>
                <p className="text-xs text-zinc-400 mt-2">{step.label}</p>
                <p className="text-[10px] text-zinc-600">{step.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-500 mt-4 text-center">17-day proven sequence with auto-stop on reply</p>
        </CardContent>
      </Card>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 flex-wrap">
        <Button variant="outline" className="border-zinc-700 bg-zinc-900/50 text-zinc-300">
          <Filter className="size-4 mr-2" />
          All Campaigns
        </Button>
        <Button variant="outline" size="sm" className="border-green-500/30 bg-green-500/10 text-green-400">
          <Play className="size-3 mr-1" />
          Active (2)
        </Button>
        <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-900/50 text-zinc-400">
          <Pause className="size-3 mr-1" />
          Paused (1)
        </Button>
        <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-900/50 text-zinc-400">
          <CheckCircle2 className="size-3 mr-1" />
          Completed (1)
        </Button>
      </div>

      {/* Campaigns Table */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800">
                <TableHead className="text-zinc-400">Campaign</TableHead>
                <TableHead className="text-zinc-400">Status</TableHead>
                <TableHead className="text-zinc-400 text-center">Leads</TableHead>
                <TableHead className="text-zinc-400 text-center">Sent</TableHead>
                <TableHead className="text-zinc-400 text-center">Responses</TableHead>
                <TableHead className="text-zinc-400 text-center">Rate</TableHead>
                <TableHead className="text-zinc-400 text-center">Interested</TableHead>
                <TableHead className="text-zinc-400">Progress</TableHead>
                <TableHead className="text-zinc-400"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {CAMPAIGNS.map((campaign) => (
                <TableRow key={campaign.id} className="border-zinc-800 hover:bg-zinc-800/50">
                  <TableCell>
                    <div>
                      <p className="font-medium text-white">{campaign.name}</p>
                      {campaign.startDate && <p className="text-xs text-zinc-500">Started {campaign.startDate}</p>}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(campaign.status)}</TableCell>
                  <TableCell className="text-center text-white">{campaign.leads.toLocaleString()}</TableCell>
                  <TableCell className="text-center text-zinc-400">{campaign.sent.toLocaleString()}</TableCell>
                  <TableCell className="text-center text-cyan-400">{campaign.responses.toLocaleString()}</TableCell>
                  <TableCell className="text-center">
                    <span className={`font-bold ${
                      campaign.responseRate >= 25 ? "text-green-400" :
                      campaign.responseRate >= 20 ? "text-yellow-400" :
                      campaign.responseRate > 0 ? "text-orange-400" : "text-zinc-500"
                    }`}>
                      {campaign.responseRate}%
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-yellow-400 font-bold">{campaign.interested}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden max-w-[80px]">
                        <div
                          className="h-full bg-indigo-500 rounded-full"
                          style={{ width: `${(campaign.currentStep / 6) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-zinc-500">{campaign.currentStep}/6</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8 text-zinc-500">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800">
                        <DropdownMenuItem className="text-zinc-300">
                          <Eye className="size-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-zinc-300">
                          <BarChart3 className="size-4 mr-2" />
                          Analytics
                        </DropdownMenuItem>
                        {campaign.status === "Active" && (
                          <DropdownMenuItem className="text-yellow-400">
                            <Pause className="size-4 mr-2" />
                            Pause
                          </DropdownMenuItem>
                        )}
                        {campaign.status === "Paused" && (
                          <DropdownMenuItem className="text-green-400">
                            <Play className="size-4 mr-2" />
                            Resume
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem className="text-zinc-300">
                          <Copy className="size-4 mr-2" />
                          Duplicate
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

      {/* Quick Tips */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { title: "Best Send Time", value: "10:30 AM", desc: "Highest open rates", icon: Clock },
          { title: "Top Day", value: "Tuesday", desc: "31% more responses", icon: Calendar },
          { title: "Avg Replies", value: "Step 3", desc: "Most engage here", icon: TrendingUp },
        ].map((tip) => (
          <Card key={tip.title} className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-zinc-500">{tip.title}</p>
                  <p className="text-xl font-bold text-white">{tip.value}</p>
                  <p className="text-xs text-green-400">{tip.desc}</p>
                </div>
                <tip.icon className="size-8 text-indigo-400/30" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
