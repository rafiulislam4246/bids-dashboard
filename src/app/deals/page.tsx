"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Plus,
  Filter,
  MapPin,
  DollarSign,
  Calendar,
  Send,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreHorizontal,
  Eye,
  Trash2,
  Edit,
  Calculator,
  Zap,
  X,
  Loader2,
  BarChart3,
  Hammer,
  FileSearch,
  TrendingUp,
  Building,
  Scale,
  Wrench,
  PaintBucket,
  Plug,
  Droplets,
  Wind,
  Shield,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  GlowCard,
  BorderBeam,
  NumberTicker,
  TiltCard,
  ShinyButton,
  GradientText,
  Particles,
} from "@/components/motion";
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
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

// Mock Deals Data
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
    status: "under_contract",
    buyersSent: 62,
    responses: 19,
    interested: 7,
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
    createdAt: "3 days ago",
  },
];

const PIPELINE_STAGES = [
  { key: "new", label: "New", count: 2, color: "bg-blue-500" },
  { key: "active", label: "Active", count: 2, color: "bg-orange-500" },
  { key: "under_contract", label: "Under Contract", count: 1, color: "bg-purple-500" },
  { key: "closed", label: "Closed", count: 1, color: "bg-green-500" },
];

// Animation variants for staggered entry
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

const pipelineVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 12,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

// Sparkle/particle effect for hot deals
function HotDealSparkles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            x: [0, (Math.random() - 0.5) * 60],
            y: [0, (Math.random() - 0.5) * 60],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut" as const,
          }}
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
        >
          <Sparkles className="size-3 text-orange-400" />
        </motion.div>
      ))}
    </div>
  );
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
}

// Deal Calculator Component
function DealCalculator({ deal, onClose }: { deal: typeof DEALS[0]; onClose: () => void }) {
  const [arv, setArv] = useState(deal.arv.toString());
  const [repairs, setRepairs] = useState(deal.repairCost.toString());
  const [wholesaleFee, setWholesaleFee] = useState("15000");
  const [buyerProfit, setBuyerProfit] = useState("30");

  const arvNum = parseFloat(arv) || 0;
  const repairsNum = parseFloat(repairs) || 0;
  const feeNum = parseFloat(wholesaleFee) || 0;
  const profitPercent = parseFloat(buyerProfit) || 30;

  const buyerProfitAmount = arvNum * (profitPercent / 100);
  const mao = arvNum - repairsNum - buyerProfitAmount - feeNum;
  const isGoodDeal = deal.askingPrice <= mao;
  const difference = mao - deal.askingPrice;

  return (
    <DialogContent className="bg-[#0a0a0f] border-white/[0.08] max-w-md">
      <DialogHeader>
        <DialogTitle className="text-xl font-bold flex items-center gap-2">
          <Calculator className="size-5 text-orange-400" />
          Deal Calculator
        </DialogTitle>
      </DialogHeader>
      <div className="space-y-4 pt-4">
        <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <p className="font-medium">{deal.address}</p>
          <p className="text-sm text-white/40">{deal.city}, {deal.state}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label className="text-white/60">ARV</Label>
            <Input
              type="number"
              value={arv}
              onChange={(e) => setArv(e.target.value)}
              className="bg-white/[0.04] border-white/[0.08]"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/60">Repairs</Label>
            <Input
              type="number"
              value={repairs}
              onChange={(e) => setRepairs(e.target.value)}
              className="bg-white/[0.04] border-white/[0.08]"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/60">Wholesale Fee</Label>
            <Input
              type="number"
              value={wholesaleFee}
              onChange={(e) => setWholesaleFee(e.target.value)}
              className="bg-white/[0.04] border-white/[0.08]"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/60">Buyer Profit %</Label>
            <Input
              type="number"
              value={buyerProfit}
              onChange={(e) => setBuyerProfit(e.target.value)}
              className="bg-white/[0.04] border-white/[0.08]"
            />
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-white/50">ARV:</span>
            <span>{formatPrice(arvNum)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">- Repairs:</span>
            <span className="text-yellow-400">-{formatPrice(repairsNum)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">- Buyer Profit ({profitPercent}%):</span>
            <span className="text-orange-400">-{formatPrice(buyerProfitAmount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">- Your Fee:</span>
            <span className="text-purple-400">-{formatPrice(feeNum)}</span>
          </div>
          <div className="border-t border-white/[0.06] pt-2 mt-2">
            <div className="flex justify-between font-bold">
              <span>MAX OFFER (MAO):</span>
              <span className="text-green-400">{formatPrice(mao)}</span>
            </div>
          </div>
        </div>

        <div className={`p-4 rounded-xl ${isGoodDeal ? 'bg-green-500/20 border-green-500/30' : 'bg-red-500/20 border-red-500/30'} border`}>
          <div className="flex items-center gap-3">
            {isGoodDeal ? (
              <CheckCircle2 className="size-8 text-green-400" />
            ) : (
              <AlertCircle className="size-8 text-red-400" />
            )}
            <div>
              <p className={`font-bold ${isGoodDeal ? 'text-green-400' : 'text-red-400'}`}>
                {isGoodDeal ? 'GOOD DEAL' : 'OVER MAO'}
              </p>
              <p className="text-sm text-white/60">
                Asking {formatPrice(deal.askingPrice)} is {formatPrice(Math.abs(difference))} {isGoodDeal ? 'under' : 'over'} MAO
              </p>
            </div>
          </div>
        </div>

        <Button className="w-full" variant="outline" onClick={onClose}>
          Close
        </Button>
      </div>
    </DialogContent>
  );
}

// Flying SMS Icon Component
function FlyingSMS({ delay, direction }: { delay: number; direction: 'left' | 'right' | 'up' }) {
  const animations: Record<string, string> = {
    left: 'animate-[sms-fly-left_0.8s_ease-out_forwards]',
    right: 'animate-[sms-fly-right_0.8s_ease-out_forwards]',
    up: 'animate-[sms-fly-up_0.8s_ease-out_forwards]',
  };

  return (
    <div
      className={`absolute size-6 rounded bg-gradient-to-r from-orange-500 to-pink-600 flex items-center justify-center ${animations[direction]}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <Send className="size-3 text-white" />
    </div>
  );
}

// Blast Animation Component
function BlastAnimation({ deal, onComplete }: { deal: typeof DEALS[0]; onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'matching' | 'sending' | 'complete'>('matching');
  const [buyersFound, setBuyersFound] = useState(0);
  const [flyingIcons, setFlyingIcons] = useState<Array<{ id: number; direction: 'left' | 'right' | 'up' }>>([]);

  useEffect(() => {
    // Phase 1: Matching buyers
    const matchInterval = setInterval(() => {
      setBuyersFound(prev => {
        if (prev >= deal.buyersSent) {
          clearInterval(matchInterval);
          setPhase('sending');
          return deal.buyersSent;
        }
        return prev + Math.ceil(deal.buyersSent / 20);
      });
    }, 100);

    return () => clearInterval(matchInterval);
  }, [deal.buyersSent]);

  useEffect(() => {
    if (phase !== 'sending') return;

    // Add flying icons during sending phase
    const iconInterval = setInterval(() => {
      const directions: Array<'left' | 'right' | 'up'> = ['left', 'right', 'up'];
      setFlyingIcons(prev => [...prev, {
        id: Date.now(),
        direction: directions[Math.floor(Math.random() * directions.length)]
      }]);
    }, 100);

    const sendInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(sendInterval);
          clearInterval(iconInterval);
          setPhase('complete');
          setTimeout(onComplete, 2500);
          return 100;
        }
        return prev + 4;
      });
    }, 50);

    return () => {
      clearInterval(sendInterval);
      clearInterval(iconInterval);
    };
  }, [phase, onComplete]);

  // Clean up old flying icons
  useEffect(() => {
    if (flyingIcons.length > 20) {
      setFlyingIcons(prev => prev.slice(-15));
    }
  }, [flyingIcons]);

  return (
    <DialogContent className="bg-[#0a0a0f] border-white/[0.08] max-w-md overflow-hidden">
      {/* CSS for flying animations */}
      <style jsx>{`
        @keyframes sms-fly-left {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(-120px, -60px) scale(0.3); opacity: 0; }
        }
        @keyframes sms-fly-right {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(120px, -80px) scale(0.3); opacity: 0; }
        }
        @keyframes sms-fly-up {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(0, -100px) scale(0.3); opacity: 0; }
        }
      `}</style>

      <div className="py-8 text-center relative">
        {phase === 'matching' && (
          <>
            <div className="size-20 rounded-2xl bg-gradient-to-br from-orange-500/20 to-pink-600/20 flex items-center justify-center mx-auto mb-4 relative">
              <div className="absolute inset-0 rounded-2xl border-2 border-orange-500/30 animate-ping" />
              <Users className="size-10 text-orange-400 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold mb-2">Finding Matching Buyers...</h3>
            <p className="text-white/50 mb-4">Analyzing area, price range, property type</p>
            <div className="flex items-center justify-center gap-2">
              <div className="size-3 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="size-3 rounded-full bg-pink-500 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="size-3 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <p className="text-4xl font-bold text-orange-400 mt-4">{buyersFound} buyers</p>
          </>
        )}

        {phase === 'sending' && (
          <>
            {/* Flying SMS icons container */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
              {flyingIcons.map((icon, i) => (
                <FlyingSMS key={icon.id} delay={i * 50} direction={icon.direction} />
              ))}
            </div>

            <div className="size-20 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center mx-auto mb-4 relative shadow-lg shadow-orange-500/30">
              <div className="absolute inset-[-4px] rounded-2xl border-2 border-orange-400/50 animate-ping" />
              <div className="absolute inset-[-8px] rounded-2xl border border-orange-400/30 animate-ping" style={{ animationDelay: '200ms' }} />
              <Zap className="size-10 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Sending SMS Blast...</h3>
            <p className="text-white/50 mb-4">Distributing to <span className="text-orange-400 font-bold">{deal.buyersSent}</span> buyers</p>

            {/* Enhanced progress bar */}
            <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden mb-2 relative">
              <div
                className="h-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 transition-all duration-100 relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 animate-[shimmer_1s_ease-in-out_infinite]" />
              </div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/40">Sending...</span>
              <span className="text-orange-400 font-bold">{Math.floor(progress * deal.buyersSent / 100)}/{deal.buyersSent}</span>
            </div>
          </>
        )}

        {phase === 'complete' && (
          <>
            <div className="size-20 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/30 animate-[scale-in_0.5s_ease-out]">
              <CheckCircle2 className="size-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-green-400">Blast Complete!</h3>
            <p className="text-white/50 mb-6">
              <span className="text-white font-bold">{deal.buyersSent} buyers</span> messaged in{' '}
              <span className="text-orange-400 font-bold">2.3 seconds</span>
            </p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-center">
                <p className="text-xs text-cyan-400/70 mb-1">Expected Responses</p>
                <p className="text-2xl font-bold text-cyan-400">10-15</p>
                <p className="text-[10px] text-white/40">in next 2 hours</p>
              </div>
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
                <p className="text-xs text-green-400/70 mb-1">Estimated Interest</p>
                <p className="text-2xl font-bold text-green-400">3-5</p>
                <p className="text-[10px] text-white/40">hot leads</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-white/40">
              <div className="size-2 rounded-full bg-green-400 animate-pulse" />
              Monitoring for responses...
            </div>
          </>
        )}
      </div>
    </DialogContent>
  );
}

// Comps Component - Comparable Sales
const MOCK_COMPS = [
  { address: "1419 Oak Street", soldPrice: 142000, soldDate: "2024-02-15", beds: 3, baths: 2, sqft: 1420, distance: "0.2 mi" },
  { address: "1501 Oak Street", soldPrice: 148000, soldDate: "2024-01-28", beds: 3, baths: 2, sqft: 1510, distance: "0.3 mi" },
  { address: "1387 Maple Ave", soldPrice: 139000, soldDate: "2024-03-02", beds: 3, baths: 1.5, sqft: 1380, distance: "0.4 mi" },
  { address: "1456 Pine Road", soldPrice: 155000, soldDate: "2024-02-08", beds: 4, baths: 2, sqft: 1620, distance: "0.5 mi" },
];

function CompsDialog({ deal, onClose }: { deal: typeof DEALS[0]; onClose: () => void }) {
  const avgSoldPrice = MOCK_COMPS.reduce((acc, c) => acc + c.soldPrice, 0) / MOCK_COMPS.length;
  const avgPricePerSqft = MOCK_COMPS.reduce((acc, c) => acc + (c.soldPrice / c.sqft), 0) / MOCK_COMPS.length;
  const estimatedARV = Math.round(avgPricePerSqft * deal.sqft);

  return (
    <DialogContent className="bg-[#0a0a0f] border-white/[0.08] max-w-2xl">
      <DialogHeader>
        <DialogTitle className="text-xl font-bold flex items-center gap-2">
          <BarChart3 className="size-5 text-cyan-400" />
          Comparable Sales
        </DialogTitle>
      </DialogHeader>
      <div className="space-y-4 pt-4">
        <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <p className="font-medium">{deal.address}</p>
          <p className="text-sm text-white/40">{deal.beds} bed • {deal.baths} bath • {deal.sqft.toLocaleString()} sqft</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-center">
            <p className="text-xs text-cyan-400/70 mb-1">Avg Sold Price</p>
            <p className="text-xl font-bold text-cyan-400">{formatPrice(avgSoldPrice)}</p>
          </div>
          <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
            <p className="text-xs text-green-400/70 mb-1">Avg $/Sqft</p>
            <p className="text-xl font-bold text-green-400">${avgPricePerSqft.toFixed(0)}</p>
          </div>
          <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-center">
            <p className="text-xs text-orange-400/70 mb-1">Estimated ARV</p>
            <p className="text-xl font-bold text-orange-400">{formatPrice(estimatedARV)}</p>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-medium text-sm text-white/60">Recent Sales (Last 90 Days)</h4>
          {MOCK_COMPS.map((comp, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
              <div>
                <p className="font-medium text-sm">{comp.address}</p>
                <p className="text-xs text-white/40">{comp.beds}bd • {comp.baths}ba • {comp.sqft}sqft • {comp.distance}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-400">{formatPrice(comp.soldPrice)}</p>
                <p className="text-xs text-white/40">{comp.soldDate}</p>
              </div>
            </div>
          ))}
        </div>

        <Button className="w-full" variant="outline" onClick={onClose}>
          Close
        </Button>
      </div>
    </DialogContent>
  );
}

// Rehab Estimator Component
const REHAB_CATEGORIES = [
  { id: "roof", name: "Roof", icon: Home, low: 3000, mid: 6000, high: 12000 },
  { id: "hvac", name: "HVAC", icon: Wind, low: 2000, mid: 4500, high: 8000 },
  { id: "plumbing", name: "Plumbing", icon: Droplets, low: 1500, mid: 3500, high: 7000 },
  { id: "electrical", name: "Electrical", icon: Plug, low: 1000, mid: 3000, high: 6000 },
  { id: "paint", name: "Paint/Drywall", icon: PaintBucket, low: 2000, mid: 4000, high: 8000 },
  { id: "flooring", name: "Flooring", icon: Building, low: 2000, mid: 5000, high: 10000 },
  { id: "kitchen", name: "Kitchen", icon: Home, low: 3000, mid: 8000, high: 20000 },
  { id: "bath", name: "Bathrooms", icon: Droplets, low: 2000, mid: 5000, high: 12000 },
];

function RehabEstimator({ deal, onClose }: { deal: typeof DEALS[0]; onClose: () => void }) {
  const [estimates, setEstimates] = useState<Record<string, "none" | "low" | "mid" | "high">>({
    roof: "none", hvac: "none", plumbing: "low", electrical: "low",
    paint: "mid", flooring: "mid", kitchen: "low", bath: "low"
  });

  const totalEstimate = REHAB_CATEGORIES.reduce((acc, cat) => {
    const level = estimates[cat.id];
    if (level === "none") return acc;
    return acc + cat[level];
  }, 0);

  return (
    <DialogContent className="bg-[#0a0a0f] border-white/[0.08] max-w-lg">
      <DialogHeader>
        <DialogTitle className="text-xl font-bold flex items-center gap-2">
          <Hammer className="size-5 text-yellow-400" />
          Rehab Estimator
        </DialogTitle>
      </DialogHeader>
      <div className="space-y-4 pt-4">
        <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <p className="font-medium">{deal.address}</p>
          <p className="text-sm text-white/40">{deal.sqft.toLocaleString()} sqft</p>
        </div>

        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {REHAB_CATEGORIES.map((cat) => (
            <div key={cat.id} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
              <div className="flex items-center gap-2">
                <cat.icon className="size-4 text-white/40" />
                <span className="text-sm font-medium">{cat.name}</span>
              </div>
              <div className="flex gap-1">
                {(["none", "low", "mid", "high"] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setEstimates({ ...estimates, [cat.id]: level })}
                    className={`px-2 py-1 text-xs rounded ${
                      estimates[cat.id] === level
                        ? level === "none" ? "bg-white/20 text-white"
                        : level === "low" ? "bg-green-500/20 text-green-400"
                        : level === "mid" ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                        : "bg-white/[0.04] text-white/40 hover:bg-white/[0.08]"
                    }`}
                  >
                    {level === "none" ? "None" : level === "low" ? `$${(cat[level]/1000).toFixed(0)}K` : level === "mid" ? `$${(cat[level]/1000).toFixed(0)}K` : `$${(cat[level]/1000).toFixed(0)}K`}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-yellow-400/70">Total Estimated Repairs</p>
              <p className="text-2xl font-bold text-yellow-400">{formatPrice(totalEstimate)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/40">vs Current Estimate</p>
              <p className={`font-bold ${totalEstimate <= deal.repairCost ? "text-green-400" : "text-red-400"}`}>
                {totalEstimate <= deal.repairCost ? "-" : "+"}{formatPrice(Math.abs(totalEstimate - deal.repairCost))}
              </p>
            </div>
          </div>
        </div>

        <Button className="w-full" variant="outline" onClick={onClose}>
          Close
        </Button>
      </div>
    </DialogContent>
  );
}

// Title Search Component
function TitleSearch({ deal, onClose }: { deal: typeof DEALS[0]; onClose: () => void }) {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate API call
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const titleData = {
    owner: "Robert Martinez",
    ownerType: "Individual",
    purchaseDate: "2018-05-12",
    purchasePrice: 72000,
    liens: [
      { type: "Mortgage", holder: "Wells Fargo", amount: 45000, status: "Active" },
    ],
    taxes: { status: "Current", owed: 0, lastPaid: "2024-01-15" },
    judgments: [],
    hoa: null,
  };

  return (
    <DialogContent className="bg-[#0a0a0f] border-white/[0.08] max-w-lg">
      <DialogHeader>
        <DialogTitle className="text-xl font-bold flex items-center gap-2">
          <FileSearch className="size-5 text-purple-400" />
          Title Search
        </DialogTitle>
      </DialogHeader>
      <div className="space-y-4 pt-4">
        <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <p className="font-medium">{deal.address}</p>
          <p className="text-sm text-white/40">{deal.city}, {deal.state} {deal.zip}</p>
        </div>

        {isLoading ? (
          <div className="py-12 text-center">
            <Loader2 className="size-8 text-purple-400 animate-spin mx-auto mb-3" />
            <p className="text-white/50">Searching title records...</p>
          </div>
        ) : (
          <>
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="size-5 text-green-400" />
                <span className="font-bold text-green-400">Title Clear</span>
              </div>
              <p className="text-xs text-white/50">No major issues found</p>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <p className="text-xs text-white/40 mb-1">Owner</p>
                <p className="font-medium">{titleData.owner}</p>
                <p className="text-xs text-white/50">{titleData.ownerType} • Since {titleData.purchaseDate}</p>
              </div>

              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <p className="text-xs text-white/40 mb-1">Purchase History</p>
                <p className="font-medium">{formatPrice(titleData.purchasePrice)}</p>
                <p className="text-xs text-white/50">Purchased {titleData.purchaseDate}</p>
              </div>

              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <p className="text-xs text-white/40 mb-2">Liens & Encumbrances</p>
                {titleData.liens.map((lien, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{lien.type}</p>
                      <p className="text-xs text-white/40">{lien.holder}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-orange-400">{formatPrice(lien.amount)}</p>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-0 text-[10px]">{lien.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <p className="text-xs text-white/40 mb-1">Property Taxes</p>
                <div className="flex items-center justify-between">
                  <Badge className="bg-green-500/20 text-green-400 border-0">{titleData.taxes.status}</Badge>
                  <p className="text-xs text-white/40">Last paid: {titleData.taxes.lastPaid}</p>
                </div>
              </div>
            </div>

            <Button className="w-full" variant="outline" onClick={onClose}>
              Close
            </Button>
          </>
        )}
      </div>
    </DialogContent>
  );
}

function getStatusBadge(status: string) {
  const styles: Record<string, string> = {
    active: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    new: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    under_contract: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    closed: "bg-green-500/20 text-green-400 border-green-500/30",
  };

  const labels: Record<string, string> = {
    active: "Active",
    new: "New",
    under_contract: "Under Contract",
    closed: "Closed",
  };

  return (
    <Badge variant="outline" className={styles[status] || styles.new}>
      {labels[status] || status}
    </Badge>
  );
}

export default function DealsPage() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showCalculator, setShowCalculator] = useState<typeof DEALS[0] | null>(null);
  const [showBlast, setShowBlast] = useState<typeof DEALS[0] | null>(null);
  const [showComps, setShowComps] = useState<typeof DEALS[0] | null>(null);
  const [showRehab, setShowRehab] = useState<typeof DEALS[0] | null>(null);
  const [showTitle, setShowTitle] = useState<typeof DEALS[0] | null>(null);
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

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Deals" subtitle="Manage your wholesale deals" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Pipeline Overview - Horizontal scroll on mobile */}
          <motion.div
            className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {PIPELINE_STAGES.map((stage, index) => (
              <motion.div key={stage.key} variants={pipelineVariants}>
                <Card className="bg-[#0a0a0f] border-white/[0.06] overflow-hidden min-w-[120px] sm:min-w-0 flex-shrink-0 sm:flex-shrink relative group hover:border-white/[0.12] transition-colors">
                  <BorderBeam
                    size={100}
                    duration={8 + index}
                    delay={index * 0.5}
                    colorFrom={stage.key === "active" ? "#f97316" : stage.key === "closed" ? "#22c55e" : stage.key === "under_contract" ? "#a855f7" : "#3b82f6"}
                    colorTo={stage.key === "active" ? "#ec4899" : stage.key === "closed" ? "#10b981" : stage.key === "under_contract" ? "#ec4899" : "#06b6d4"}
                  />
                  <div className={`h-1 ${stage.color}`} />
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm text-white/50 truncate">{stage.label}</p>
                      <p className="text-xl sm:text-2xl font-bold">
                        <NumberTicker value={stage.count} delay={0.3 + index * 0.1} />
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Actions Bar */}
          <motion.div
            className="flex items-center justify-between gap-3 mb-4"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]">
              <Filter className="size-4 mr-2" />
              <span className="hidden sm:inline">All Deals</span>
              <span className="sm:hidden">Filter</span>
            </Button>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <ShinyButton
                  className="flex items-center gap-2 px-4 py-2 text-sm"
                  onClick={() => {}}
                >
                  <Plus className="size-4" />
                  Add Deal
                </ShinyButton>
              </DialogTrigger>
              <DialogContent className="bg-[#0a0a0f] border-white/[0.08] max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold gradient-text">Add New Deal</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Property Address</Label>
                    <Input
                      placeholder="123 Main Street"
                      value={newDeal.address}
                      onChange={(e) => setNewDeal({ ...newDeal, address: e.target.value })}
                      className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-2">
                      <Label>City</Label>
                      <Input
                        placeholder="Cleveland"
                        value={newDeal.city}
                        onChange={(e) => setNewDeal({ ...newDeal, city: e.target.value })}
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>State</Label>
                      <Select value={newDeal.state} onValueChange={(v) => setNewDeal({ ...newDeal, state: v || "OH" })}>
                        <SelectTrigger className="bg-white/[0.04] border-white/[0.08]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#0a0a0f] border-white/[0.08]">
                          <SelectItem value="OH">Ohio</SelectItem>
                          <SelectItem value="TX">Texas</SelectItem>
                          <SelectItem value="FL">Florida</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>ZIP</Label>
                      <Input
                        placeholder="44101"
                        value={newDeal.zip}
                        onChange={(e) => setNewDeal({ ...newDeal, zip: e.target.value })}
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-2">
                      <Label>Asking Price</Label>
                      <Input
                        type="number"
                        placeholder="85000"
                        value={newDeal.askingPrice}
                        onChange={(e) => setNewDeal({ ...newDeal, askingPrice: e.target.value })}
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>ARV</Label>
                      <Input
                        type="number"
                        placeholder="145000"
                        value={newDeal.arv}
                        onChange={(e) => setNewDeal({ ...newDeal, arv: e.target.value })}
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Repair Cost</Label>
                      <Input
                        type="number"
                        placeholder="25000"
                        value={newDeal.repairCost}
                        onChange={(e) => setNewDeal({ ...newDeal, repairCost: e.target.value })}
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={newDeal.propertyType} onValueChange={(v) => setNewDeal({ ...newDeal, propertyType: v || "SFR" })}>
                        <SelectTrigger className="bg-white/[0.04] border-white/[0.08]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#0a0a0f] border-white/[0.08]">
                          <SelectItem value="SFR">SFR</SelectItem>
                          <SelectItem value="Duplex">Duplex</SelectItem>
                          <SelectItem value="Triplex">Triplex</SelectItem>
                          <SelectItem value="Multi-Family">Multi-Family</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Beds</Label>
                      <Input
                        type="number"
                        placeholder="3"
                        value={newDeal.beds}
                        onChange={(e) => setNewDeal({ ...newDeal, beds: e.target.value })}
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Baths</Label>
                      <Input
                        type="number"
                        placeholder="2"
                        value={newDeal.baths}
                        onChange={(e) => setNewDeal({ ...newDeal, baths: e.target.value })}
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Sqft</Label>
                      <Input
                        type="number"
                        placeholder="1450"
                        value={newDeal.sqft}
                        onChange={(e) => setNewDeal({ ...newDeal, sqft: e.target.value })}
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      className="flex-1 border-white/[0.08] bg-white/[0.02] text-white/70"
                      onClick={() => setShowAddDialog(false)}
                    >
                      Cancel
                    </Button>
                    <Button className="flex-1 bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0">
                      Add Deal
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>

          {/* Deals Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="popLayout">
              {DEALS.map((deal, index) => {
                const isHotDeal = deal.interested >= 5 || deal.status === "active";

                return (
                  <motion.div
                    key={deal.id}
                    variants={cardVariants}
                    layout
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  >
                    <TiltCard tiltAmount={8}>
                      <GlowCard
                        glowColor={isHotDeal ? "rgba(249, 115, 22, 0.4)" : "rgba(255, 255, 255, 0.2)"}
                      >
                        <Card className="bg-transparent border-white/[0.06] group relative overflow-hidden">
                          {/* Hot deal sparkles */}
                          {isHotDeal && <HotDealSparkles />}

                          <CardContent className="p-0">
                            {/* Image Placeholder */}
                            <div className="h-32 bg-gradient-to-br from-orange-500/20 to-pink-600/20 flex items-center justify-center relative overflow-hidden">
                              <motion.div
                                initial={{ scale: 1 }}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring" as const, stiffness: 200 }}
                              >
                                <Home className="size-12 text-orange-500/50" />
                              </motion.div>
                              <div className="absolute top-3 right-3">
                                {getStatusBadge(deal.status)}
                              </div>
                              <motion.div
                                className="absolute top-3 left-3"
                                initial={{ opacity: 0, x: -10 }}
                                whileHover={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="secondary" size="icon" className="size-8 bg-black/50 hover:bg-black/70 border-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                      <MoreHorizontal className="size-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="start" className="bg-[#0a0a0f] border-white/[0.08]">
                                    <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                                      <Eye className="size-4 mr-2" />
                                      View Details
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                                      <Edit className="size-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-red-400 hover:text-red-300 focus:text-red-300 focus:bg-red-500/10">
                                      <Trash2 className="size-4 mr-2" />
                                      Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </motion.div>
                            </div>

                            <div className="p-4">
                              {/* Address */}
                              <h3 className="font-semibold text-lg">{deal.address}</h3>
                              <p className="text-sm text-white/40 flex items-center gap-1 mt-0.5">
                                <MapPin className="size-3" />
                                {deal.city}, {deal.state} {deal.zip}
                              </p>

                              {/* Price Info with NumberTicker */}
                              <div className="grid grid-cols-3 gap-2 mt-4">
                                <motion.div
                                  className="bg-white/[0.04] rounded-lg p-2 text-center"
                                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
                                  transition={{ type: "spring" as const, stiffness: 300 }}
                                >
                                  <p className="text-xs text-white/40">Asking</p>
                                  <p className="font-bold text-orange-400">
                                    $<NumberTicker value={deal.askingPrice / 1000} delay={0.5 + index * 0.1} />K
                                  </p>
                                </motion.div>
                                <motion.div
                                  className="bg-white/[0.04] rounded-lg p-2 text-center"
                                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
                                  transition={{ type: "spring" as const, stiffness: 300 }}
                                >
                                  <p className="text-xs text-white/40">ARV</p>
                                  <p className="font-bold text-green-400">
                                    $<NumberTicker value={deal.arv / 1000} delay={0.6 + index * 0.1} />K
                                  </p>
                                </motion.div>
                                <motion.div
                                  className="bg-white/[0.04] rounded-lg p-2 text-center"
                                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
                                  transition={{ type: "spring" as const, stiffness: 300 }}
                                >
                                  <p className="text-xs text-white/40">Repairs</p>
                                  <p className="font-bold text-yellow-400">
                                    $<NumberTicker value={deal.repairCost / 1000} delay={0.7 + index * 0.1} />K
                                  </p>
                                </motion.div>
                              </div>

                              {/* Property Details */}
                              <div className="flex items-center gap-4 mt-3 text-sm text-white/50">
                                <span>{deal.beds} bed</span>
                                <span>{deal.baths} bath</span>
                                <span>{deal.sqft.toLocaleString()} sqft</span>
                                <Badge variant="secondary" className="bg-white/[0.06] border-0 text-white/60">
                                  {deal.propertyType}
                                </Badge>
                              </div>

                              {/* Distribution Stats */}
                              <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/[0.06]">
                                <div className="flex items-center gap-4 text-sm">
                                  <span className="flex items-center gap-1 text-white/50">
                                    <Send className="size-3" />
                                    {deal.buyersSent}
                                  </span>
                                  <span className="flex items-center gap-1 text-cyan-400">
                                    <Users className="size-3" />
                                    {deal.responses}
                                  </span>
                                  <span className="flex items-center gap-1 text-green-400">
                                    <CheckCircle2 className="size-3" />
                                    {deal.interested}
                                  </span>
                                </div>
                                <span className="text-xs text-white/30">{deal.createdAt}</span>
                              </div>

                              {/* Quick Tools */}
                              <div className="flex gap-1.5 mt-4">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1 border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06] px-2"
                                  onClick={(e) => { e.stopPropagation(); setShowCalculator(deal); }}
                                >
                                  <Calculator className="size-3.5" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1 border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 px-2"
                                  onClick={(e) => { e.stopPropagation(); setShowComps(deal); }}
                                >
                                  <BarChart3 className="size-3.5" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1 border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-yellow-400 hover:border-yellow-500/30 hover:bg-yellow-500/10 px-2"
                                  onClick={(e) => { e.stopPropagation(); setShowRehab(deal); }}
                                >
                                  <Hammer className="size-3.5" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1 border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/10 px-2"
                                  onClick={(e) => { e.stopPropagation(); setShowTitle(deal); }}
                                >
                                  <FileSearch className="size-3.5" />
                                </Button>
                              </div>

                              {/* Blast Button with pulse glow animation */}
                              {deal.status === "active" && (
                                <motion.div
                                  className="relative mt-2"
                                  animate={{
                                    boxShadow: [
                                      "0 0 0px rgba(249, 115, 22, 0)",
                                      "0 0 20px rgba(249, 115, 22, 0.5)",
                                      "0 0 0px rgba(249, 115, 22, 0)",
                                    ],
                                  }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut" as const,
                                  }}
                                  style={{ borderRadius: "0.5rem" }}
                                >
                                  <Button
                                    className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0 relative overflow-hidden group/blast"
                                    onClick={(e) => { e.stopPropagation(); setShowBlast(deal); }}
                                  >
                                    <motion.div
                                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                      animate={{ x: ["-100%", "100%"] }}
                                      transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        repeatDelay: 1,
                                        ease: "easeInOut" as const,
                                      }}
                                    />
                                    <Zap className="size-4 mr-2 relative z-10" />
                                    <span className="relative z-10">Blast to Buyers</span>
                                  </Button>
                                </motion.div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </GlowCard>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Add Deal Card */}
            <motion.div variants={cardVariants}>
              <TiltCard tiltAmount={6}>
                <GlowCard glowColor="rgba(249, 115, 22, 0.3)">
                  <Card
                    className="bg-transparent border-white/[0.06] border-dashed hover:border-orange-500/30 cursor-pointer"
                    onClick={() => setShowAddDialog(true)}
                  >
                    <CardContent className="p-0 h-full flex items-center justify-center min-h-[350px]">
                      <motion.div
                        className="text-center"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring" as const, stiffness: 200 }}
                      >
                        <motion.div
                          className="size-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-pink-600/20 flex items-center justify-center mx-auto mb-4 relative"
                          whileHover={{ rotate: 90 }}
                          transition={{ type: "spring" as const, stiffness: 200 }}
                        >
                          <BorderBeam size={80} duration={6} colorFrom="#f97316" colorTo="#ec4899" />
                          <Plus className="size-8 text-orange-400" />
                        </motion.div>
                        <p className="font-medium text-white/70">
                          <GradientText>Add New Deal</GradientText>
                        </p>
                        <p className="text-sm text-white/40 mt-1">Click to add a property</p>
                      </motion.div>
                    </CardContent>
                  </Card>
                </GlowCard>
              </TiltCard>
            </motion.div>
          </motion.div>
        </main>
      </div>

      {/* Deal Calculator Dialog */}
      <Dialog open={!!showCalculator} onOpenChange={() => setShowCalculator(null)}>
        {showCalculator && (
          <DealCalculator deal={showCalculator} onClose={() => setShowCalculator(null)} />
        )}
      </Dialog>

      {/* Blast Animation Dialog */}
      <Dialog open={!!showBlast} onOpenChange={() => setShowBlast(null)}>
        {showBlast && (
          <BlastAnimation deal={showBlast} onComplete={() => setShowBlast(null)} />
        )}
      </Dialog>

      {/* Comps Dialog */}
      <Dialog open={!!showComps} onOpenChange={() => setShowComps(null)}>
        {showComps && (
          <CompsDialog deal={showComps} onClose={() => setShowComps(null)} />
        )}
      </Dialog>

      {/* Rehab Estimator Dialog */}
      <Dialog open={!!showRehab} onOpenChange={() => setShowRehab(null)}>
        {showRehab && (
          <RehabEstimator deal={showRehab} onClose={() => setShowRehab(null)} />
        )}
      </Dialog>

      {/* Title Search Dialog */}
      <Dialog open={!!showTitle} onOpenChange={() => setShowTitle(null)}>
        {showTitle && (
          <TitleSearch deal={showTitle} onClose={() => setShowTitle(null)} />
        )}
      </Dialog>
    </div>
  );
}
