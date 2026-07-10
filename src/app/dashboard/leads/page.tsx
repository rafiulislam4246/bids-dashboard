"use client";

import { useState } from "react";
import {
  Search,
  Upload,
  Download,
  Plus,
  Filter,
  Map,
  Target,
  Phone,
  Mail,
  Home,
  MoreHorizontal,
  Layers,
  FileSearch,
  Zap,
  Users,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

const LEADS = [
  {
    id: "1",
    address: "1234 Oak Street",
    city: "Cleveland",
    state: "OH",
    zip: "44114",
    ownerName: "John Smith",
    phone: "+1 (216) 555-0123",
    email: "john.smith@email.com",
    equity: 85000,
    distressScore: 8,
    listSources: ["Tax Delinquent", "Pre-Foreclosure"],
    status: "New",
    propertyType: "SFR",
  },
  {
    id: "2",
    address: "567 Maple Avenue",
    city: "Akron",
    state: "OH",
    zip: "44302",
    ownerName: "Sarah Johnson",
    phone: "+1 (330) 555-0456",
    email: "sarah.j@email.com",
    equity: 62000,
    distressScore: 7,
    listSources: ["Code Violation", "High Equity"],
    status: "Contacted",
    propertyType: "Duplex",
  },
  {
    id: "3",
    address: "890 Pine Road",
    city: "Columbus",
    state: "OH",
    zip: "43215",
    ownerName: "Michael Brown",
    phone: "+1 (614) 555-0789",
    email: null,
    equity: 120000,
    distressScore: 9,
    listSources: ["Tax Delinquent", "Vacant", "Code Violation"],
    status: "Hot Lead",
    propertyType: "SFR",
  },
  {
    id: "4",
    address: "321 Elm Court",
    city: "Toledo",
    state: "OH",
    zip: "43604",
    ownerName: "Emily Davis",
    phone: "+1 (419) 555-0321",
    email: "emily.d@email.com",
    equity: 45000,
    distressScore: 5,
    listSources: ["Pre-Foreclosure"],
    status: "New",
    propertyType: "SFR",
  },
  {
    id: "5",
    address: "654 Cedar Lane",
    city: "Cincinnati",
    state: "OH",
    zip: "45202",
    ownerName: "David Wilson",
    phone: null,
    email: "david.w@email.com",
    equity: 95000,
    distressScore: 6,
    listSources: ["High Equity", "Absentee Owner"],
    status: "Skip Trace Pending",
    propertyType: "Multi-Family",
  },
];

const STATS = [
  { label: "Total Leads", value: 2847, icon: Users },
  { label: "Skip Traced", value: 2156, icon: Target },
  { label: "Hot Leads", value: 89, icon: Zap },
  { label: "Avg Distress", value: "6.8/10", icon: TrendingUp },
];

const LIST_SOURCES = [
  { name: "Tax Delinquent", count: 847 },
  { name: "Pre-Foreclosure", count: 523 },
  { name: "Code Violation", count: 312 },
  { name: "High Equity", count: 689 },
  { name: "Vacant", count: 234 },
  { name: "Absentee Owner", count: 456 },
];

function getStatusBadge(status: string) {
  const styles: Record<string, string> = {
    "New": "bg-blue-500/20 text-blue-400 border-blue-500/30",
    "Contacted": "bg-violet-500/20 text-violet-400 border-violet-500/30",
    "Hot Lead": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    "Skip Trace Pending": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  };
  return <Badge variant="outline" className={styles[status] || styles["New"]}>{status}</Badge>;
}

function getDistressColor(score: number) {
  if (score >= 8) return "text-red-400";
  if (score >= 6) return "text-yellow-400";
  return "text-green-400";
}

export default function LeadsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLeads = LEADS.filter(
    (lead) =>
      lead.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Leads</h1>
          <p className="text-zinc-400 text-sm">Manage your motivated seller leads</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-zinc-700 bg-zinc-900/50 text-zinc-300">
            <Upload className="size-4 mr-2" />
            Import List
          </Button>
          <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
            <Plus className="size-4 mr-2" />
            Add Lead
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
                <p className="text-2xl font-bold text-white">{stat.value.toLocaleString()}</p>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* List Sources */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-white flex items-center gap-2">
            <Layers className="size-5 text-indigo-400" />
            List Sources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {LIST_SOURCES.map((source) => (
              <div key={source.name} className="p-3 rounded-lg bg-zinc-800/50 border border-zinc-700 text-center">
                <p className="text-lg font-bold text-indigo-400">{source.count}</p>
                <p className="text-xs text-zinc-400">{source.name}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Skip Trace List", icon: Target, desc: "95% hit rate" },
          { label: "Driving for Dollars", icon: Map, desc: "Start scanning" },
          { label: "Stack Lists", icon: Layers, desc: "Find overlaps" },
          { label: "Code Violations", icon: FileSearch, desc: "Auto-import" },
        ].map((action) => (
          <Button
            key={action.label}
            variant="outline"
            className="w-full h-auto p-4 border-zinc-700 bg-zinc-900/50 hover:bg-zinc-800 flex flex-col items-start gap-1"
          >
            <action.icon className="size-5 text-indigo-400" />
            <span className="text-white font-medium">{action.label}</span>
            <span className="text-xs text-zinc-500">{action.desc}</span>
          </Button>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
          <Input
            placeholder="Search leads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-zinc-900/50 border-zinc-700 text-white"
          />
        </div>
        <Button variant="outline" className="border-zinc-700 bg-zinc-900/50 text-zinc-300">
          <Filter className="size-4 mr-2" />
          Filters
        </Button>
        <Button variant="outline" className="border-zinc-700 bg-zinc-900/50 text-zinc-300">
          <Download className="size-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Leads Table */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800">
                <TableHead className="text-zinc-400">Property</TableHead>
                <TableHead className="text-zinc-400">Owner</TableHead>
                <TableHead className="text-zinc-400">Contact</TableHead>
                <TableHead className="text-zinc-400 text-center">Distress</TableHead>
                <TableHead className="text-zinc-400">Lists</TableHead>
                <TableHead className="text-zinc-400">Status</TableHead>
                <TableHead className="text-zinc-400 text-right">Equity</TableHead>
                <TableHead className="text-zinc-400"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow key={lead.id} className="border-zinc-800 hover:bg-zinc-800/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                        <Home className="size-4 text-indigo-400" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{lead.address}</p>
                        <p className="text-xs text-zinc-500">{lead.city}, {lead.state} {lead.zip}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-white">{lead.ownerName}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {lead.phone && <Phone className="size-3 text-green-400" />}
                      {lead.email && <Mail className="size-3 text-blue-400" />}
                      {!lead.phone && !lead.email && <span className="text-xs text-orange-400">Needs Skip Trace</span>}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={`font-mono font-bold ${getDistressColor(lead.distressScore)}`}>
                      {lead.distressScore}/10
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-[150px]">
                      {lead.listSources.slice(0, 2).map((source) => (
                        <Badge key={source} variant="secondary" className="bg-zinc-800 text-zinc-400 border-0 text-[10px]">
                          {source}
                        </Badge>
                      ))}
                      {lead.listSources.length > 2 && (
                        <Badge variant="secondary" className="bg-zinc-800 text-zinc-500 border-0 text-[10px]">
                          +{lead.listSources.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(lead.status)}</TableCell>
                  <TableCell className="text-right">
                    <span className="text-green-400 font-medium">${lead.equity.toLocaleString()}</span>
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
                          <Phone className="size-4 mr-2" />
                          Call
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-zinc-300">
                          <Mail className="size-4 mr-2" />
                          Send SMS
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

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-zinc-500">
        <p>Showing <span className="text-indigo-400">{filteredLeads.length}</span> of 2,847 leads</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-900/50" disabled>Previous</Button>
          <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-900/50">Next</Button>
        </div>
      </div>
    </div>
  );
}
