"use client";

import { useState } from "react";
import {
  Users,
  Search,
  Filter,
  Download,
  Plus,
  Star,
  MoreHorizontal,
  Phone,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

const BUYERS = [
  {
    id: "1",
    name: "Mike Johnson",
    company: "Cleveland Cash Buyers",
    phone: "+1 (216) 555-0123",
    email: "mike@clevelandcash.com",
    areas: ["Cleveland", "Parma", "Lakewood"],
    priceRange: "$50K - $150K",
    propertyTypes: ["SFR", "Duplex"],
    score: 95,
    vipStatus: "VIP",
    dealsResponded: 47,
    dealsClosed: 23,
    responseRate: 89,
    active: true,
  },
  {
    id: "2",
    name: "Sarah Williams",
    company: "Ohio Flip Masters",
    phone: "+1 (330) 555-0456",
    email: "sarah@ohioflip.com",
    areas: ["Akron", "Canton", "Youngstown"],
    priceRange: "$75K - $200K",
    propertyTypes: ["SFR", "Multi-Family"],
    score: 92,
    vipStatus: "VIP",
    dealsResponded: 38,
    dealsClosed: 19,
    responseRate: 82,
    active: true,
  },
  {
    id: "3",
    name: "David Chen",
    company: "Midwest Investments",
    phone: "+1 (614) 555-0789",
    email: "david@midwestinv.com",
    areas: ["Columbus", "Dublin", "Westerville"],
    priceRange: "$100K - $300K",
    propertyTypes: ["SFR", "Townhouse"],
    score: 88,
    vipStatus: "Active",
    dealsResponded: 29,
    dealsClosed: 17,
    responseRate: 76,
    active: true,
  },
  {
    id: "4",
    name: "Emily Brown",
    company: "Quick Close Properties",
    phone: "+1 (419) 555-0321",
    email: "emily@quickclose.com",
    areas: ["Toledo", "Bowling Green"],
    priceRange: "$40K - $100K",
    propertyTypes: ["SFR"],
    score: 85,
    vipStatus: "Active",
    dealsResponded: 22,
    dealsClosed: 15,
    responseRate: 71,
    active: true,
  },
  {
    id: "5",
    name: "James Wilson",
    company: "Capital City Buyers",
    phone: "+1 (513) 555-0654",
    email: "james@capitalcity.com",
    areas: ["Cincinnati", "Mason", "Hamilton"],
    priceRange: "$80K - $180K",
    propertyTypes: ["SFR", "Duplex", "Triplex"],
    score: 78,
    vipStatus: "Standard",
    dealsResponded: 18,
    dealsClosed: 8,
    responseRate: 65,
    active: true,
  },
];

const STATS = [
  { label: "Total Buyers", value: 3247, icon: Users },
  { label: "VIP Buyers", value: 127, icon: Star },
  { label: "Active", value: 2891, icon: CheckCircle2 },
  { label: "Avg Response", value: "68%", icon: Phone },
];

function getStatusBadge(status: string) {
  const styles: Record<string, string> = {
    VIP: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Active: "bg-green-500/20 text-green-400 border-green-500/30",
    Standard: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
  };

  return (
    <Badge variant="outline" className={styles[status] || styles.Standard}>
      {status === "VIP" && <Star className="size-3 mr-1" />}
      {status}
    </Badge>
  );
}

function getScoreColor(score: number) {
  if (score >= 90) return "text-green-400";
  if (score >= 70) return "text-yellow-400";
  return "text-red-400";
}

export default function BuyersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBuyers = BUYERS.filter(
    (buyer) =>
      buyer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      buyer.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      buyer.areas.some((area) => area.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Buyers</h1>
          <p className="text-zinc-400 text-sm">Manage your buyer database</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-zinc-700 bg-zinc-900/50 text-zinc-300">
            <Download className="size-4 mr-2" />
            Export
          </Button>
          <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
            <Plus className="size-4 mr-2" />
            Add Buyer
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
                <p className="text-2xl font-bold text-white">{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</p>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
          <Input
            placeholder="Search buyers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-zinc-900/50 border-zinc-700 text-white"
          />
        </div>
        <Button variant="outline" className="border-zinc-700 bg-zinc-900/50 text-zinc-300">
          <Filter className="size-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Buyers Table */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800">
                <TableHead className="text-zinc-400">Buyer</TableHead>
                <TableHead className="text-zinc-400">Status</TableHead>
                <TableHead className="text-zinc-400 text-center">Score</TableHead>
                <TableHead className="text-zinc-400">Areas</TableHead>
                <TableHead className="text-zinc-400">Price Range</TableHead>
                <TableHead className="text-zinc-400 text-center">Response</TableHead>
                <TableHead className="text-zinc-400 text-center">Closed</TableHead>
                <TableHead className="text-zinc-400"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBuyers.map((buyer) => (
                <TableRow key={buyer.id} className="border-zinc-800 hover:bg-zinc-800/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9">
                        <AvatarFallback className="bg-indigo-500/20 text-indigo-400 text-sm">
                          {buyer.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-white">{buyer.name}</p>
                        <p className="text-xs text-zinc-500">{buyer.company}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(buyer.vipStatus)}</TableCell>
                  <TableCell className="text-center">
                    <span className={`font-mono font-bold ${getScoreColor(buyer.score)}`}>
                      {buyer.score}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-[180px]">
                      {buyer.areas.slice(0, 2).map((area) => (
                        <Badge key={area} variant="secondary" className="bg-zinc-800 text-zinc-400 border-0 text-xs">
                          {area}
                        </Badge>
                      ))}
                      {buyer.areas.length > 2 && (
                        <Badge variant="secondary" className="bg-zinc-800 text-zinc-500 border-0 text-xs">
                          +{buyer.areas.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-zinc-400">{buyer.priceRange}</TableCell>
                  <TableCell className="text-center">
                    <span className="text-cyan-400 font-medium">{buyer.responseRate}%</span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-green-400 font-bold">{buyer.dealsClosed}</span>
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
                          Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-indigo-400">
                          <Star className="size-4 mr-2" />
                          Make VIP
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
        <p>Showing <span className="text-indigo-400">{filteredBuyers.length}</span> of 3,247 buyers</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-900/50" disabled>Previous</Button>
          <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-900/50">Next</Button>
        </div>
      </div>
    </div>
  );
}
