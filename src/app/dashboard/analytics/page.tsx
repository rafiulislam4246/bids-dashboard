"use client";

import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Send,
  MessageSquare,
  DollarSign,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const WEEKLY_DATA = [
  { day: "Mon", sent: 45, responses: 12, interested: 4 },
  { day: "Tue", sent: 62, responses: 18, interested: 7 },
  { day: "Wed", sent: 38, responses: 9, interested: 3 },
  { day: "Thu", sent: 71, responses: 21, interested: 8 },
  { day: "Fri", sent: 55, responses: 15, interested: 5 },
  { day: "Sat", sent: 28, responses: 8, interested: 3 },
  { day: "Sun", sent: 12, responses: 4, interested: 2 },
];

const TOP_AREAS = [
  { name: "Cleveland", buyers: 847, responseRate: 28.5, deals: 12 },
  { name: "Columbus", buyers: 623, responseRate: 25.2, deals: 8 },
  { name: "Akron", buyers: 412, responseRate: 31.1, deals: 6 },
  { name: "Cincinnati", buyers: 389, responseRate: 22.8, deals: 5 },
  { name: "Toledo", buyers: 287, responseRate: 26.4, deals: 4 },
];

const PROPERTY_TYPES = [
  { type: "SFR", percentage: 68, count: 2208 },
  { type: "Duplex", percentage: 18, count: 584 },
  { type: "Multi-Family", percentage: 9, count: 292 },
  { type: "Townhouse", percentage: 5, count: 163 },
];

const KPI_CARDS = [
  {
    title: "Total Buyers",
    value: "3,247",
    change: "+12%",
    changeType: "positive",
    icon: Users,
    subtitle: "vs last month",
  },
  {
    title: "Messages Sent",
    value: "847",
    change: "+23%",
    changeType: "positive",
    icon: Send,
    subtitle: "this month",
  },
  {
    title: "Response Rate",
    value: "24.8%",
    change: "+2.3%",
    changeType: "positive",
    icon: MessageSquare,
    subtitle: "avg this month",
  },
  {
    title: "Revenue",
    value: "$47,500",
    change: "+15%",
    changeType: "positive",
    icon: DollarSign,
    subtitle: "from closed deals",
  },
];

function MiniBarChart({ data }: { data: typeof WEEKLY_DATA }) {
  const maxSent = Math.max(...data.map((d) => d.sent));

  return (
    <div className="flex items-end justify-between gap-2 h-32">
      {data.map((day) => (
        <div key={day.day} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full flex flex-col gap-0.5">
            <div
              className="w-full bg-indigo-500/80 rounded-t"
              style={{ height: `${(day.sent / maxSent) * 80}px` }}
            />
            <div
              className="w-full bg-cyan-500/80 rounded"
              style={{ height: `${(day.responses / maxSent) * 80}px` }}
            />
            <div
              className="w-full bg-green-500/80 rounded-b"
              style={{ height: `${(day.interested / maxSent) * 80}px` }}
            />
          </div>
          <span className="text-xs text-zinc-500">{day.day}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-zinc-400 text-sm">Performance insights</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_CARDS.map((kpi) => (
          <Card key={kpi.title} className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="size-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <kpi.icon className="size-5 text-indigo-400" />
                </div>
                <Badge
                  variant="secondary"
                  className={`${
                    kpi.changeType === "positive"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  } border-0 text-xs`}
                >
                  {kpi.changeType === "positive" ? (
                    <TrendingUp className="size-3 mr-1" />
                  ) : (
                    <TrendingDown className="size-3 mr-1" />
                  )}
                  {kpi.change}
                </Badge>
              </div>
              <p className="text-2xl font-bold text-white">{kpi.value}</p>
              <p className="text-sm text-zinc-500 mt-1">{kpi.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Performance */}
        <div className="lg:col-span-2">
          <Card className="bg-zinc-900/50 border-zinc-800 h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-base font-semibold text-white">
                  Weekly Performance
                </CardTitle>
                <p className="text-sm text-zinc-500">Messages, responses & interested</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="size-2 rounded bg-indigo-500" />
                  <span className="text-zinc-500">Sent</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="size-2 rounded bg-cyan-500" />
                  <span className="text-zinc-500">Responses</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="size-2 rounded bg-green-500" />
                  <span className="text-zinc-500">Interested</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <MiniBarChart data={WEEKLY_DATA} />
            </CardContent>
          </Card>
        </div>

        {/* Property Types */}
        <Card className="bg-zinc-900/50 border-zinc-800 h-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-white">
              Buyer Property Types
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {PROPERTY_TYPES.map((type) => (
              <div key={type.type}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-white">{type.type}</span>
                  <span className="text-sm text-zinc-500">{type.count} buyers</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${type.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Top Markets */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-semibold text-white">
            Top Markets
          </CardTitle>
          <Button variant="ghost" size="sm" className="text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10">
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {TOP_AREAS.map((area, idx) => (
              <Card key={area.name} className="bg-zinc-800/50 border-zinc-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-zinc-600">#{idx + 1}</span>
                    <Badge
                      variant="secondary"
                      className="bg-green-500/20 text-green-400 border-0 text-xs"
                    >
                      {area.responseRate}%
                    </Badge>
                  </div>
                  <p className="font-semibold text-white">{area.name}</p>
                  <p className="text-sm text-zinc-500">{area.buyers} buyers</p>
                  <div className="mt-3 pt-3 border-t border-zinc-700 flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Deals closed</span>
                    <span className="font-bold text-green-400">{area.deals}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="bg-indigo-500/10 border-indigo-500/20">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">Best Day</p>
                <p className="text-2xl font-bold text-white">Thursday</p>
                <p className="text-sm text-green-400 mt-1">31% higher response</p>
              </div>
              <Calendar className="size-10 text-indigo-400/50" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-violet-500/10 border-violet-500/20">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">Best Time</p>
                <p className="text-2xl font-bold text-white">10:30 AM</p>
                <p className="text-sm text-green-400 mt-1">Peak engagement</p>
              </div>
              <BarChart3 className="size-10 text-violet-400/50" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-cyan-500/10 border-cyan-500/20">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">Avg Deal Close</p>
                <p className="text-2xl font-bold text-white">4.2 days</p>
                <p className="text-sm text-green-400 mt-1">From first blast</p>
              </div>
              <TrendingUp className="size-10 text-cyan-400/50" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
