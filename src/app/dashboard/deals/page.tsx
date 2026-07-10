"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Plus,
  Filter,
  MapPin,
  Send,
  CheckCircle2,
  MoreHorizontal,
  Eye,
  Edit,
  Zap,
  Rocket,
  Lock,
  Shield,
  Users,
  TrendingUp,
  ArrowRight,
  Flame,
  Clock,
  DollarSign,
  Target,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DealBlastModal } from "@/components/funnel";

const DEALS = [
  {
    id: "1",
    address: "1423 Oak Street",
    city: "Cleveland",
    state: "OH",
    zip: "44101",
    askingPrice: 85000,
    arv: 145000,
    repairCost: 25000,
    propertyType: "SFR",
    beds: 3,
    baths: 2,
    sqft: 1450,
    status: "active",
    buyersSent: 47,
    responses: 12,
    interested: 5,
    locked: 0,
    currentStep: 2,
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    address: "892 Maple Avenue",
    city: "Akron",
    state: "OH",
    zip: "44302",
    askingPrice: 62000,
    arv: 110000,
    repairCost: 18000,
    propertyType: "SFR",
    beds: 4,
    baths: 1,
    sqft: 1680,
    status: "active",
    buyersSent: 31,
    responses: 8,
    interested: 3,
    locked: 0,
    currentStep: 1,
    createdAt: "5 hours ago",
  },
  {
    id: "3",
    address: "2156 Pine Road",
    city: "Columbus",
    state: "OH",
    zip: "43215",
    askingPrice: 125000,
    arv: 195000,
    repairCost: 30000,
    propertyType: "Duplex",
    beds: 5,
    baths: 3,
    sqft: 2200,
    status: "locked",
    buyersSent: 62,
    responses: 19,
    interested: 7,
    locked: 1,
    currentStep: 3,
    createdAt: "1 day ago",
  },
  {
    id: "4",
    address: "445 Birch Lane",
    city: "Toledo",
    state: "OH",
    zip: "43604",
    askingPrice: 48000,
    arv: 82000,
    repairCost: 12000,
    propertyType: "SFR",
    beds: 2,
    baths: 1,
    sqft: 980,
    status: "closed",
    buyersSent: 28,
    responses: 11,
    interested: 4,
    locked: 1,
    currentStep: 3,
    createdAt: "3 days ago",
  },
];

const PIPELINE_STAGES = [
  { key: "new", label: "New", count: 2, color: "bg-blue-500", textColor: "text-blue-400" },
  { key: "active", label: "In Distribution", count: 2, color: "bg-indigo-500", textColor: "text-indigo-400" },
  { key: "locked", label: "Locked", count: 1, color: "bg-yellow-500", textColor: "text-yellow-400" },
  { key: "closed", label: "Closed", count: 1, color: "bg-emerald-500", textColor: "text-emerald-400" },
];

const HERO_STATS = [
  { label: "Active Deals", value: 12, icon: Home, color: "indigo" },
  { label: "Buyers Reached", value: 847, icon: Users, color: "violet" },
  { label: "Response Rate", value: "34%", icon: TrendingUp, color: "cyan" },
  { label: "Deals Closed", value: 23, icon: CheckCircle2, color: "emerald" },
];

function getStatusBadge(status: string) {
  const styles: Record<string, string> = {
    active: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    new: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    locked: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    closed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  };

  const labels: Record<string, string> = {
    active: "Distributing",
    new: "New",
    locked: "Locked",
    closed: "Closed",
  };

  const icons: Record<string, React.ReactNode> = {
    locked: <Lock className="size-3 mr-1" />,
    closed: <CheckCircle2 className="size-3 mr-1" />,
    active: <motion.span className="size-2 rounded-full bg-indigo-400 mr-1.5" animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />,
  };

  return (
    <Badge variant="outline" className={styles[status] || styles.new}>
      {icons[status]}
      {labels[status] || status}
    </Badge>
  );
}

function DealCard({ deal, onBlast }: { deal: typeof DEALS[0]; onBlast: () => void }) {
  const profit = deal.arv - deal.askingPrice - deal.repairCost;
  const margin = Math.round((profit / deal.arv) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={`bg-white/5 border-white/10 overflow-hidden ${deal.status === "locked" ? "ring-2 ring-yellow-500/30" : deal.status === "closed" ? "ring-2 ring-emerald-500/30" : ""}`}>
        <CardContent className="p-0">
          {/* Image/Header */}
          <div className="h-32 bg-gradient-to-br from-indigo-500/20 to-violet-600/20 flex items-center justify-center relative">
            <Home className="size-12 text-indigo-500/50" />
            <div className="absolute top-3 right-3">
              {getStatusBadge(deal.status)}
            </div>
            {/* Step indicator */}
            <div className="absolute bottom-3 left-3 flex items-center gap-1">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`size-2 rounded-full ${
                    deal.currentStep >= step
                      ? step === 1 ? "bg-violet-400" : step === 2 ? "bg-cyan-400" : "bg-emerald-400"
                      : "bg-white/20"
                  }`}
                />
              ))}
              <span className="text-[10px] text-white/50 ml-1">Step {deal.currentStep}</span>
            </div>
            {/* Profit badge */}
            <div className="absolute bottom-3 right-3">
              <Badge className={`${margin >= 25 ? "bg-emerald-500/30 text-emerald-400" : "bg-yellow-500/30 text-yellow-400"} border-0`}>
                <DollarSign className="size-3 mr-0.5" />
                {margin}% margin
              </Badge>
            </div>
          </div>

          <div className="p-4">
            <h3 className="font-semibold text-lg text-white">{deal.address}</h3>
            <p className="text-sm text-white/50 flex items-center gap-1 mt-0.5">
              <MapPin className="size-3" />
              {deal.city}, {deal.state} {deal.zip}
            </p>

            {/* Price Info */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
                <p className="text-[10px] text-white/40">Asking</p>
                <p className="font-bold text-orange-400">${Math.floor(deal.askingPrice / 1000)}K</p>
              </div>
              <div className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
                <p className="text-[10px] text-white/40">ARV</p>
                <p className="font-bold text-green-400">${Math.floor(deal.arv / 1000)}K</p>
              </div>
              <div className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
                <p className="text-[10px] text-white/40">Profit</p>
                <p className="font-bold text-emerald-400">${Math.floor(profit / 1000)}K</p>
              </div>
            </div>

            {/* Property Details */}
            <div className="flex items-center gap-4 mt-3 text-sm text-white/40">
              <span>{deal.beds} bed</span>
              <span>{deal.baths} bath</span>
              <span>{deal.sqft.toLocaleString()} sqft</span>
              <Badge variant="secondary" className="bg-white/5 border-0 text-white/40">
                {deal.propertyType}
              </Badge>
            </div>

            {/* Distribution Stats */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-white/50">
                  <Send className="size-3" />
                  {deal.buyersSent}
                </span>
                <span className="flex items-center gap-1 text-cyan-400">
                  {deal.responses} replies
                </span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <Flame className="size-3" />
                  {deal.interested} hot
                </span>
              </div>
              <span className="text-xs text-white/30">{deal.createdAt}</span>
            </div>

            {/* Action Button */}
            {deal.status === "active" && (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  className="w-full mt-3 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white"
                  onClick={onBlast}
                >
                  <Rocket className="size-4 mr-2" />
                  Blast to Buyers
                </Button>
              </motion.div>
            )}
            {deal.status === "locked" && (
              <div className="mt-3 p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="size-4 text-yellow-400" />
                  <span className="text-sm text-yellow-400 font-medium">Deal Locked</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-white/50">
                  <Clock className="size-3" />
                  18h remaining
                </div>
              </div>
            )}
            {deal.status === "closed" && (
              <div className="mt-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-400" />
                  <span className="text-sm text-emerald-400 font-medium">Deal Closed</span>
                </div>
                <span className="text-sm font-bold text-emerald-400">+$12K</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function DealsPage() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [blastModalOpen, setBlastModalOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<typeof DEALS[0] | null>(null);
  const [newDeal, setNewDeal] = useState({
    address: "",
    city: "",
    state: "OH",
    zip: "",
    askingPrice: "",
    arv: "",
    repairCost: "",
    propertyType: "SFR",
    beds: "",
    baths: "",
    sqft: "",
  });

  const handleBlast = (deal: typeof DEALS[0]) => {
    setSelectedDeal(deal);
    setBlastModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Home className="size-6 text-indigo-400" />
            Deals
          </h1>
          <p className="text-white/50 text-sm">Manage and distribute your wholesale deals</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white">
              <Plus className="size-4 mr-2" />
              Add Deal
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0a0a0f] border-white/10 max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white">Add New Deal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label className="text-white/70">Property Address</Label>
                <Input
                  placeholder="123 Main Street"
                  value={newDeal.address}
                  onChange={(e) => setNewDeal({ ...newDeal, address: e.target.value })}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label className="text-white/70">City</Label>
                  <Input
                    placeholder="Cleveland"
                    value={newDeal.city}
                    onChange={(e) => setNewDeal({ ...newDeal, city: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/70">State</Label>
                  <Select value={newDeal.state} onValueChange={(v) => setNewDeal({ ...newDeal, state: v || "OH" })}>
                    <SelectTrigger className="bg-white/5 border-white/10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0a0a0f] border-white/10">
                      <SelectItem value="OH">Ohio</SelectItem>
                      <SelectItem value="TX">Texas</SelectItem>
                      <SelectItem value="FL">Florida</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-white/70">ZIP</Label>
                  <Input
                    placeholder="44101"
                    value={newDeal.zip}
                    onChange={(e) => setNewDeal({ ...newDeal, zip: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label className="text-white/70">Asking Price</Label>
                  <Input
                    placeholder="$85,000"
                    value={newDeal.askingPrice}
                    onChange={(e) => setNewDeal({ ...newDeal, askingPrice: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/70">ARV</Label>
                  <Input
                    placeholder="$145,000"
                    value={newDeal.arv}
                    onChange={(e) => setNewDeal({ ...newDeal, arv: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/70">Repairs</Label>
                  <Input
                    placeholder="$25,000"
                    value={newDeal.repairCost}
                    onChange={(e) => setNewDeal({ ...newDeal, repairCost: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1 border-white/10 bg-white/5 text-white/70"
                  onClick={() => setShowAddDialog(false)}
                >
                  Cancel
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white">
                  Add Deal
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {HERO_STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className={`bg-${stat.color}-500/10 border-${stat.color}-500/20`}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`size-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center`}>
                  <stat.icon className={`size-6 text-${stat.color}-400`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
                  </p>
                  <p className="text-xs text-white/50">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* 3-Step Funnel Reminder */}
      <Card className="bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-emerald-500/10 border-white/10">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-emerald-500/20 flex items-center justify-center">
                <Shield className="size-5 text-violet-400" />
              </div>
              <div>
                <p className="font-semibold text-white">3-Step Protected Distribution</p>
                <p className="text-xs text-white/50">Address hidden until buyer commits</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-center">
              <div>
                <p className="text-sm font-bold text-violet-400">Step 1</p>
                <p className="text-[10px] text-white/40">Market Ping</p>
              </div>
              <ArrowRight className="size-4 text-white/20" />
              <div>
                <p className="text-sm font-bold text-cyan-400">Step 2</p>
                <p className="text-[10px] text-white/40">Deal Drop</p>
              </div>
              <ArrowRight className="size-4 text-white/20" />
              <div>
                <p className="text-sm font-bold text-emerald-400">Step 3</p>
                <p className="text-[10px] text-white/40">Lock Deal</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {PIPELINE_STAGES.map((stage, idx) => (
          <motion.div
            key={stage.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + idx * 0.05 }}
          >
            <Card className="bg-white/5 border-white/10 overflow-hidden">
              <div className={`h-1 ${stage.color}`} />
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm text-white/50">{stage.label}</p>
                  <p className={`text-2xl font-bold ${stage.textColor}`}>{stage.count}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" className="border-white/10 bg-white/5 text-white/70">
          <Filter className="size-4 mr-2" />
          All Deals
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-white/10 bg-white/5 text-white/70">
            <Target className="size-4 mr-2" />
            By Buyer Match
          </Button>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DEALS.map((deal) => (
          <DealCard key={deal.id} deal={deal} onBlast={() => handleBlast(deal)} />
        ))}

        {/* Add Deal Card */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <Card
            className="bg-white/5 border-white/10 border-dashed hover:border-indigo-500/30 cursor-pointer h-full min-h-[400px]"
            onClick={() => setShowAddDialog(true)}
          >
            <CardContent className="p-0 h-full flex items-center justify-center">
              <div className="text-center">
                <motion.div
                  className="size-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Plus className="size-8 text-indigo-400" />
                </motion.div>
                <p className="font-medium text-indigo-400">Add New Deal</p>
                <p className="text-sm text-white/40 mt-1">Click to add a property</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Blast Modal */}
      <DealBlastModal
        open={blastModalOpen}
        onOpenChange={setBlastModalOpen}
        deal={selectedDeal}
      />
    </div>
  );
}
