"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Search,
  Filter,
  Plus,
  Download,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Eye,
  Edit,
  Send,
  Copy,
  Calendar,
  DollarSign,
  Home,
  User,
  FileSignature,
  Printer,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GlowCard, TiltCard, NumberTicker } from "@/components/motion";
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
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

type ContractStatus = "draft" | "sent" | "viewed" | "signed" | "expired" | "cancelled";
type ContractType = "purchase" | "assignment" | "jv" | "option";

interface Contract {
  id: string;
  type: ContractType;
  status: ContractStatus;
  property: string;
  city: string;
  seller: string;
  buyer?: string;
  purchasePrice: number;
  assignmentFee?: number;
  createdAt: string;
  expiresAt: string;
  closingDate?: string;
  titleCompany?: string;
  emdAmount?: number;
  emdStatus?: "pending" | "received" | "released";
}

const CONTRACTS: Contract[] = [
  {
    id: "C-001",
    type: "purchase",
    status: "signed",
    property: "1234 Oak Street",
    city: "Cleveland",
    seller: "Robert Martinez",
    purchasePrice: 85000,
    createdAt: "2024-03-10",
    expiresAt: "2024-04-10",
    closingDate: "2024-03-28",
    titleCompany: "First American Title",
    emdAmount: 1000,
    emdStatus: "received",
  },
  {
    id: "C-002",
    type: "assignment",
    status: "sent",
    property: "567 Maple Avenue",
    city: "Parma",
    seller: "Jennifer Thompson",
    buyer: "Mike Johnson",
    purchasePrice: 120000,
    assignmentFee: 15000,
    createdAt: "2024-03-12",
    expiresAt: "2024-03-19",
    emdAmount: 2000,
    emdStatus: "pending",
  },
  {
    id: "C-003",
    type: "purchase",
    status: "viewed",
    property: "890 Pine Road",
    city: "Akron",
    seller: "William Davis",
    purchasePrice: 95000,
    createdAt: "2024-03-11",
    expiresAt: "2024-03-25",
    emdAmount: 1500,
    emdStatus: "pending",
  },
  {
    id: "C-004",
    type: "jv",
    status: "draft",
    property: "321 Elm Street",
    city: "Toledo",
    seller: "Patricia Wilson",
    buyer: "Sarah Williams",
    purchasePrice: 68000,
    assignmentFee: 8000,
    createdAt: "2024-03-13",
    expiresAt: "2024-03-27",
  },
  {
    id: "C-005",
    type: "assignment",
    status: "signed",
    property: "654 Cedar Lane",
    city: "Columbus",
    seller: "Michael Brown",
    buyer: "David Chen",
    purchasePrice: 155000,
    assignmentFee: 22000,
    createdAt: "2024-03-08",
    expiresAt: "2024-04-08",
    closingDate: "2024-03-25",
    titleCompany: "Chicago Title",
    emdAmount: 3000,
    emdStatus: "released",
  },
  {
    id: "C-006",
    type: "option",
    status: "expired",
    property: "987 Birch Court",
    city: "Cincinnati",
    seller: "Susan Garcia",
    purchasePrice: 78000,
    createdAt: "2024-02-15",
    expiresAt: "2024-03-01",
  },
];

const CONTRACT_TEMPLATES = [
  { name: "Purchase Agreement", description: "Standard purchase contract for acquisitions" },
  { name: "Assignment Contract", description: "Assign your contract to end buyer" },
  { name: "JV Agreement", description: "Joint venture partnership contract" },
  { name: "Option Contract", description: "Option to purchase agreement" },
  { name: "Double Close Docs", description: "A-B/B-C closing documents" },
];

const STATS = [
  { label: "Active Contracts", value: "12", icon: FileText, color: "orange" },
  { label: "Pending Signatures", value: "5", icon: Clock, color: "yellow" },
  { label: "Closed This Month", value: "8", icon: CheckCircle2, color: "green" },
  { label: "Expiring Soon", value: "2", icon: AlertTriangle, color: "red" },
];

function getStatusBadge(status: ContractStatus) {
  const styles: Record<ContractStatus, string> = {
    draft: "bg-white/10 text-white/60 border-white/10",
    sent: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    viewed: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    signed: "bg-green-500/20 text-green-400 border-green-500/30",
    expired: "bg-red-500/20 text-red-400 border-red-500/30",
    cancelled: "bg-white/10 text-white/40 border-white/10",
  };

  const icons: Record<ContractStatus, React.ReactNode> = {
    draft: <Edit className="size-3 mr-1" />,
    sent: <Send className="size-3 mr-1" />,
    viewed: <Eye className="size-3 mr-1" />,
    signed: <CheckCircle2 className="size-3 mr-1" />,
    expired: <AlertTriangle className="size-3 mr-1" />,
    cancelled: <AlertTriangle className="size-3 mr-1" />,
  };

  return (
    <Badge variant="outline" className={`${styles[status]} flex items-center`}>
      {icons[status]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

function getTypeBadge(type: ContractType) {
  const styles: Record<ContractType, string> = {
    purchase: "bg-orange-500/20 text-orange-400",
    assignment: "bg-cyan-500/20 text-cyan-400",
    jv: "bg-purple-500/20 text-purple-400",
    option: "bg-yellow-500/20 text-yellow-400",
  };

  const labels: Record<ContractType, string> = {
    purchase: "Purchase",
    assignment: "Assignment",
    jv: "JV",
    option: "Option",
  };

  return (
    <Badge className={`${styles[type]} border-0`}>
      {labels[type]}
    </Badge>
  );
}

function getEMDStatusBadge(status?: string) {
  if (!status) return null;

  const styles: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-400",
    received: "bg-green-500/20 text-green-400",
    released: "bg-blue-500/20 text-blue-400",
  };

  return (
    <Badge className={`${styles[status]} border-0 text-xs`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

export default function ContractsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showTemplates, setShowTemplates] = useState(false);

  const filteredContracts = CONTRACTS.filter(
    (contract) =>
      contract.property.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Contracts" subtitle="Generate and manage contracts" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Stats */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <GlowCard
                  className="min-w-[140px] sm:min-w-0 flex-shrink-0 sm:flex-shrink"
                  glowColor={
                    stat.color === "orange" ? "rgba(249, 115, 22, 0.4)" :
                    stat.color === "yellow" ? "rgba(234, 179, 8, 0.4)" :
                    stat.color === "green" ? "rgba(34, 197, 94, 0.4)" :
                    "rgba(239, 68, 68, 0.4)"
                  }
                >
                  <Card className="bg-transparent border-white/[0.06]">
                    <CardContent className="p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                      <div className={`size-9 sm:size-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                        <stat.icon className={`size-4 sm:size-5 text-${stat.color}-400`} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xl sm:text-2xl font-bold truncate">
                          <NumberTicker value={parseInt(stat.value)} delay={0.2 + index * 0.1} />
                        </p>
                        <p className="text-[10px] sm:text-xs text-white/40 truncate">{stat.label}</p>
                      </div>
                    </CardContent>
                  </Card>
                </GlowCard>
              </motion.div>
            ))}
          </div>

          {/* Contract Templates Quick Access */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="bg-[#0a0a0f] border-white/[0.06] mb-6">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <FileSignature className="size-5 text-orange-400" />
                    Quick Generate
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white/50 hover:text-white"
                    onClick={() => setShowTemplates(!showTemplates)}
                  >
                    {showTemplates ? "Hide" : "Show All"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className={`grid gap-3 ${showTemplates ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
                  {CONTRACT_TEMPLATES.slice(0, showTemplates ? undefined : 3).map((template, index) => (
                    <motion.div
                      key={template.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.08 }}
                    >
                      <TiltCard tiltAmount={8}>
                        <button
                          className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-orange-500/30 transition-all text-left group"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <FileText className="size-4 text-orange-400" />
                            <span className="font-medium text-sm">{template.name}</span>
                          </div>
                          <p className="text-xs text-white/40 group-hover:text-white/60">{template.description}</p>
                        </button>
                      </TiltCard>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/30" />
                <Input
                  placeholder="Search contracts..."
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
              <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]">
                <Download className="size-4 mr-2" />
                Export
              </Button>
              <Button className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0">
                <Plus className="size-4 mr-2" />
                New Contract
              </Button>
            </div>
          </div>

          {/* Contracts Table */}
          <Card className="bg-[#0a0a0f] border-white/[0.06]">
            <CardContent className="p-0 overflow-x-auto">
              <Table className="min-w-[1000px]">
                <TableHeader>
                  <TableRow className="border-white/[0.06] hover:bg-transparent">
                    <TableHead className="text-white/50 font-medium">Contract ID</TableHead>
                    <TableHead className="text-white/50 font-medium">Type</TableHead>
                    <TableHead className="text-white/50 font-medium">Property</TableHead>
                    <TableHead className="text-white/50 font-medium">Parties</TableHead>
                    <TableHead className="text-white/50 font-medium">Price</TableHead>
                    <TableHead className="text-white/50 font-medium">Fee</TableHead>
                    <TableHead className="text-white/50 font-medium">EMD</TableHead>
                    <TableHead className="text-white/50 font-medium">Status</TableHead>
                    <TableHead className="text-white/50 font-medium">Expires</TableHead>
                    <TableHead className="text-white/50 font-medium"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContracts.map((contract, index) => (
                    <motion.tr
                      key={contract.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                      className="border-white/[0.06] hover:bg-white/[0.04] cursor-pointer transition-colors duration-200"
                      whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.03)" }}
                    >
                      <TableCell className="font-mono text-sm text-orange-400">{contract.id}</TableCell>
                      <TableCell>{getTypeBadge(contract.type)}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm">{contract.property}</p>
                          <p className="text-xs text-white/40">{contract.city}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-xs">
                            <User className="size-3 text-white/40" />
                            <span>{contract.seller}</span>
                          </div>
                          {contract.buyer && (
                            <div className="flex items-center gap-1 text-xs text-green-400">
                              <User className="size-3" />
                              <span>{contract.buyer}</span>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono font-medium">
                        ${contract.purchasePrice.toLocaleString()}
                      </TableCell>
                      <TableCell className="font-mono font-medium text-green-400">
                        {contract.assignmentFee ? `$${contract.assignmentFee.toLocaleString()}` : "-"}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          {contract.emdAmount && (
                            <span className="text-xs">${contract.emdAmount.toLocaleString()}</span>
                          )}
                          {getEMDStatusBadge(contract.emdStatus)}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(contract.status)}</TableCell>
                      <TableCell className="text-sm text-white/60">{contract.expiresAt}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="size-8 text-white/40 hover:text-white">
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-[#0a0a0f] border-white/[0.08]">
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Eye className="size-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Edit className="size-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Copy className="size-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-white/[0.06]" />
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Send className="size-4 mr-2" />
                              Send for Signature
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Download className="size-4 mr-2" />
                              Download PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Printer className="size-4 mr-2" />
                              Print
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
