"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Filter,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  CreditCard,
  Building,
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  PiggyBank,
  Receipt,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { GlowCard, NumberTicker, TiltCard, BorderBeam } from "@/components/motion";

interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  date: string;
  property?: string;
  status: "completed" | "pending" | "failed";
}

interface EMD {
  id: string;
  property: string;
  seller: string;
  amount: number;
  status: "pending" | "deposited" | "at_risk" | "released" | "refunded";
  depositDate: string;
  expirationDate: string;
  titleCompany: string;
}

const TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    type: "income",
    category: "Assignment Fee",
    description: "654 Cedar Lane - Assignment to David Chen",
    amount: 22000,
    date: "2024-03-12",
    property: "654 Cedar Lane",
    status: "completed",
  },
  {
    id: "2",
    type: "expense",
    category: "Marketing",
    description: "Direct Mail Campaign - Probate List",
    amount: 1875,
    date: "2024-03-10",
    status: "completed",
  },
  {
    id: "3",
    type: "income",
    category: "Wholesale",
    description: "321 Oak St - Double Close",
    amount: 15500,
    date: "2024-03-08",
    property: "321 Oak St",
    status: "completed",
  },
  {
    id: "4",
    type: "expense",
    category: "Software",
    description: "DispoFlow Pro - Monthly",
    amount: 299,
    date: "2024-03-01",
    status: "completed",
  },
  {
    id: "5",
    type: "expense",
    category: "Title/Closing",
    description: "Title Insurance - 654 Cedar Lane",
    amount: 1200,
    date: "2024-03-12",
    property: "654 Cedar Lane",
    status: "completed",
  },
  {
    id: "6",
    type: "income",
    category: "Assignment Fee",
    description: "567 Maple Ave - Pending Close",
    amount: 15000,
    date: "2024-03-15",
    property: "567 Maple Ave",
    status: "pending",
  },
];

const EMDS: EMD[] = [
  {
    id: "1",
    property: "567 Maple Ave",
    seller: "Jennifer Thompson",
    amount: 2000,
    status: "deposited",
    depositDate: "2024-03-12",
    expirationDate: "2024-03-26",
    titleCompany: "First American Title",
  },
  {
    id: "2",
    property: "890 Pine Road",
    seller: "William Davis",
    amount: 1500,
    status: "pending",
    depositDate: "2024-03-14",
    expirationDate: "2024-03-28",
    titleCompany: "Chicago Title",
  },
  {
    id: "3",
    property: "1234 Oak Street",
    seller: "Robert Martinez",
    amount: 1000,
    status: "at_risk",
    depositDate: "2024-03-01",
    expirationDate: "2024-03-15",
    titleCompany: "First American Title",
  },
  {
    id: "4",
    property: "654 Cedar Lane",
    seller: "Michael Brown",
    amount: 3000,
    status: "released",
    depositDate: "2024-02-20",
    expirationDate: "2024-03-20",
    titleCompany: "Chicago Title",
  },
];

const EXPENSE_CATEGORIES = [
  { name: "Marketing", amount: 4285, budget: 5000, color: "orange" },
  { name: "Software/Tools", amount: 899, budget: 1000, color: "blue" },
  { name: "Title/Closing", amount: 2400, budget: 3000, color: "purple" },
  { name: "VA/Team", amount: 2500, budget: 3000, color: "green" },
];

const STATS = [
  { label: "Revenue (MTD)", value: 52500, change: "+18%", up: true, icon: TrendingUp, color: "green" },
  { label: "Expenses (MTD)", value: 10084, change: "-5%", up: true, icon: TrendingDown, color: "red" },
  { label: "Net Profit", value: 42416, change: "+24%", up: true, icon: DollarSign, color: "cyan" },
  { label: "EMD at Risk", value: 1000, change: "1 deal", up: false, icon: AlertTriangle, color: "yellow" },
];

function getEMDStatusBadge(status: string) {
  const styles: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    deposited: "bg-green-500/20 text-green-400 border-green-500/30",
    at_risk: "bg-red-500/20 text-red-400 border-red-500/30",
    released: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    refunded: "bg-white/10 text-white/60 border-white/10",
  };

  const icons: Record<string, React.ReactNode> = {
    pending: <Clock className="size-3 mr-1" />,
    deposited: <CheckCircle2 className="size-3 mr-1" />,
    at_risk: <AlertTriangle className="size-3 mr-1" />,
    released: <CheckCircle2 className="size-3 mr-1" />,
    refunded: <ArrowDownRight className="size-3 mr-1" />,
  };

  return (
    <Badge variant="outline" className={`${styles[status]} flex items-center`}>
      {icons[status]}
      {status.replace("_", " ").charAt(0).toUpperCase() + status.replace("_", " ").slice(1)}
    </Badge>
  );
}

function getTransactionStatusBadge(status: string) {
  const styles: Record<string, string> = {
    completed: "bg-green-500/20 text-green-400",
    pending: "bg-yellow-500/20 text-yellow-400",
    failed: "bg-red-500/20 text-red-400",
  };

  return (
    <Badge className={`${styles[status]} border-0`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

// Animation variants for tab content
const tabContentVariants = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.98 },
};

// Animation variants for staggered list items
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 24 }
  },
};

// Animated Progress component
function AnimatedProgress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={`relative h-2 w-full overflow-hidden rounded-full bg-white/[0.06] ${className}`}>
      <motion.div
        className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: "easeOut" as const, delay: 0.3 }}
      />
    </div>
  );
}

export default function FinancesPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "transactions" | "emd">("overview");
  const [dateRange, setDateRange] = useState("This Month");

  const totalEMDAtRisk = EMDS.filter(e => e.status === "at_risk").reduce((sum, e) => sum + e.amount, 0);
  const totalEMDDeposited = EMDS.filter(e => e.status === "deposited").reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Finances" subtitle="Track P&L, EMDs, and expenses" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Stats with GlowCard and NumberTicker */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="min-w-[160px] sm:min-w-0 flex-shrink-0 sm:flex-shrink"
              >
                <GlowCard
                  glowColor={
                    stat.color === "green" ? "rgba(34, 197, 94, 0.5)" :
                    stat.color === "red" ? "rgba(239, 68, 68, 0.5)" :
                    stat.color === "cyan" ? "rgba(6, 182, 212, 0.5)" :
                    "rgba(234, 179, 8, 0.5)"
                  }
                >
                  <Card className="bg-transparent border-0 shadow-none">
                    <CardContent className="p-3 sm:p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className={`size-9 sm:size-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center`}>
                          <stat.icon className={`size-4 sm:size-5 text-${stat.color}-400`} />
                        </div>
                        <div className={`flex items-center gap-1 text-xs font-medium ${stat.up ? "text-green-400" : "text-red-400"}`}>
                          {stat.up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
                          {stat.change}
                        </div>
                      </div>
                      <p className="text-xl sm:text-2xl font-bold">
                        <NumberTicker value={stat.value} prefix="$" />
                      </p>
                      <p className="text-[10px] sm:text-xs text-white/40">{stat.label}</p>
                    </CardContent>
                  </Card>
                </GlowCard>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center justify-between mb-4 border-b border-white/[0.06] pb-2">
            <div className="flex items-center gap-2">
              {[
                { id: "overview", label: "Overview" },
                { id: "transactions", label: "Transactions" },
                { id: "emd", label: "EMD Tracker" },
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
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 rounded-lg bg-orange-500/20 -z-10"
                      transition={{ type: "spring" as const, stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02] text-white/70">
                <Calendar className="size-4 mr-2" />
                {dateRange}
              </Button>
              <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02] text-white/70">
                <Download className="size-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                variants={tabContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" as const }}
                className="grid gap-6 lg:grid-cols-2"
              >
                {/* Expense Breakdown with Animated Progress */}
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <Receipt className="size-5 text-orange-400" />
                      Expense Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {EXPENSE_CATEGORIES.map((category, index) => {
                      const percentage = Math.round((category.amount / category.budget) * 100);
                      return (
                        <motion.div
                          key={category.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + 0.2 }}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-medium">{category.name}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-mono">
                                <NumberTicker value={category.amount} prefix="$" />
                              </span>
                              <span className="text-xs text-white/40">/ ${category.budget.toLocaleString()}</span>
                            </div>
                          </div>
                          <AnimatedProgress value={percentage} />
                          <p className="text-[10px] text-white/40 mt-1">{percentage}% of budget used</p>
                        </motion.div>
                      );
                    })}
                  </CardContent>
                </Card>

                {/* EMD Summary with TiltCard */}
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <PiggyBank className="size-5 text-orange-400" />
                      EMD Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <TiltCard tiltAmount={8}>
                        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 relative overflow-hidden">
                          <BorderBeam colorFrom="#22c55e" colorTo="#16a34a" size={100} duration={8} />
                          <p className="text-xs text-green-400/70 mb-1">Deposited</p>
                          <p className="text-2xl font-bold text-green-400">
                            <NumberTicker value={totalEMDDeposited} prefix="$" />
                          </p>
                          <p className="text-xs text-white/40 mt-1">{EMDS.filter(e => e.status === "deposited").length} deals</p>
                        </div>
                      </TiltCard>
                      <TiltCard tiltAmount={8}>
                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 relative overflow-hidden">
                          <BorderBeam colorFrom="#ef4444" colorTo="#dc2626" size={100} duration={8} />
                          <p className="text-xs text-red-400/70 mb-1">At Risk</p>
                          <p className="text-2xl font-bold text-red-400">
                            <NumberTicker value={totalEMDAtRisk} prefix="$" />
                          </p>
                          <p className="text-xs text-white/40 mt-1">{EMDS.filter(e => e.status === "at_risk").length} deals</p>
                        </div>
                      </TiltCard>
                    </div>
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-3"
                    >
                      {EMDS.filter(e => e.status === "at_risk" || e.status === "pending").slice(0, 3).map((emd) => (
                        <motion.div
                          key={emd.id}
                          variants={itemVariants}
                          className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
                        >
                          <div>
                            <p className="font-medium text-sm">{emd.property}</p>
                            <p className="text-xs text-white/40">Expires {emd.expirationDate}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono font-medium">${emd.amount.toLocaleString()}</p>
                            {getEMDStatusBadge(emd.status)}
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>

                {/* Recent Transactions with staggered animations */}
                <Card className="bg-[#0a0a0f] border-white/[0.06] lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Wallet className="size-5 text-orange-400" />
                        Recent Transactions
                      </CardTitle>
                      <Button variant="ghost" size="sm" className="text-white/50 hover:text-white" onClick={() => setActiveTab("transactions")}>
                        View All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-2"
                    >
                      {TRANSACTIONS.slice(0, 5).map((tx) => (
                        <motion.div
                          key={tx.id}
                          variants={itemVariants}
                          whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.02)" }}
                          className="flex items-center justify-between p-3 rounded-lg transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <motion.div
                              whileHover={{ rotate: tx.type === "income" ? 45 : -45 }}
                              className={`size-10 rounded-lg ${tx.type === "income" ? "bg-green-500/20" : "bg-red-500/20"} flex items-center justify-center`}
                            >
                              {tx.type === "income" ? (
                                <ArrowUpRight className="size-5 text-green-400" />
                              ) : (
                                <ArrowDownRight className="size-5 text-red-400" />
                              )}
                            </motion.div>
                            <div>
                              <p className="font-medium text-sm">{tx.description}</p>
                              <p className="text-xs text-white/40">{tx.category} - {tx.date}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`font-mono font-bold ${tx.type === "income" ? "text-green-400" : "text-red-400"}`}>
                              {tx.type === "income" ? "+" : "-"}${tx.amount.toLocaleString()}
                            </p>
                            {getTransactionStatusBadge(tx.status)}
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "transactions" && (
              <motion.div
                key="transactions"
                variants={tabContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" as const }}
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardContent className="p-0 overflow-x-auto">
                    <Table className="min-w-[700px]">
                      <TableHeader>
                        <TableRow className="border-white/[0.06] hover:bg-transparent">
                          <TableHead className="text-white/50 font-medium">Date</TableHead>
                          <TableHead className="text-white/50 font-medium">Type</TableHead>
                          <TableHead className="text-white/50 font-medium">Category</TableHead>
                          <TableHead className="text-white/50 font-medium">Description</TableHead>
                          <TableHead className="text-white/50 font-medium text-right">Amount</TableHead>
                          <TableHead className="text-white/50 font-medium">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {TRANSACTIONS.map((tx, index) => (
                          <motion.tr
                            key={tx.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="border-white/[0.06] hover:bg-white/[0.02]"
                          >
                            <TableCell className="text-sm">{tx.date}</TableCell>
                            <TableCell>
                              <Badge className={`${tx.type === "income" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"} border-0`}>
                                {tx.type === "income" ? "Income" : "Expense"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm text-white/70">{tx.category}</TableCell>
                            <TableCell className="text-sm max-w-[200px] truncate">{tx.description}</TableCell>
                            <TableCell className={`font-mono font-bold text-right ${tx.type === "income" ? "text-green-400" : "text-red-400"}`}>
                              {tx.type === "income" ? "+" : "-"}${tx.amount.toLocaleString()}
                            </TableCell>
                            <TableCell>{getTransactionStatusBadge(tx.status)}</TableCell>
                          </motion.tr>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "emd" && (
              <motion.div
                key="emd"
                variants={tabContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" as const }}
              >
                <Card className="bg-[#0a0a0f] border-white/[0.06]">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold">EMD Tracker</CardTitle>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="bg-gradient-to-r from-orange-500 to-pink-600 text-white border-0">
                          <Plus className="size-4 mr-2" />
                          Add EMD
                        </Button>
                      </motion.div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 overflow-x-auto">
                    <Table className="min-w-[800px]">
                      <TableHeader>
                        <TableRow className="border-white/[0.06] hover:bg-transparent">
                          <TableHead className="text-white/50 font-medium">Property</TableHead>
                          <TableHead className="text-white/50 font-medium">Seller</TableHead>
                          <TableHead className="text-white/50 font-medium">Title Company</TableHead>
                          <TableHead className="text-white/50 font-medium">Amount</TableHead>
                          <TableHead className="text-white/50 font-medium">Deposited</TableHead>
                          <TableHead className="text-white/50 font-medium">Expires</TableHead>
                          <TableHead className="text-white/50 font-medium">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {EMDS.map((emd, index) => (
                          <motion.tr
                            key={emd.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="border-white/[0.06] hover:bg-white/[0.02]"
                          >
                            <TableCell className="font-medium">{emd.property}</TableCell>
                            <TableCell className="text-sm text-white/70">{emd.seller}</TableCell>
                            <TableCell className="text-sm text-white/70">{emd.titleCompany}</TableCell>
                            <TableCell className="font-mono font-bold">${emd.amount.toLocaleString()}</TableCell>
                            <TableCell className="text-sm">{emd.depositDate}</TableCell>
                            <TableCell className="text-sm">{emd.expirationDate}</TableCell>
                            <TableCell>{getEMDStatusBadge(emd.status)}</TableCell>
                          </motion.tr>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
