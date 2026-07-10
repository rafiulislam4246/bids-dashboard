"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Search,
  Filter,
  Download,
  Upload,
  Plus,
  Star,
  MoreHorizontal,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  Home,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import {
  GlowCard,
  TiltCard,
  BorderBeam,
  NumberTicker,
  GradientText,
  ShinyButton,
  MagneticButton,
  Particles,
} from "@/components/motion";

// Mock Buyers Data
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
  {
    id: "6",
    name: "Lisa Anderson",
    company: "Heartland Acquisitions",
    phone: "+1 (937) 555-0987",
    email: "lisa@heartlandacq.com",
    areas: ["Dayton", "Springfield", "Troy"],
    priceRange: "$60K - $140K",
    propertyTypes: ["SFR", "Multi-Family"],
    score: 72,
    vipStatus: "Standard",
    dealsResponded: 14,
    dealsClosed: 5,
    responseRate: 58,
    active: false,
  },
];

const STATS = [
  { label: "Total Buyers", value: 3247, icon: Users, color: "orange" },
  { label: "VIP Buyers", value: 127, icon: Star, color: "yellow" },
  { label: "Active", value: 2891, icon: CheckCircle2, color: "green" },
  { label: "Avg Response", value: 68, icon: Phone, color: "cyan", suffix: "%" },
];

// Animation variants for staggered effects
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const tableRowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
      ease: "easeOut" as const,
    },
  }),
};

function getStatusBadge(status: string) {
  const styles = {
    VIP: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Active: "bg-green-500/20 text-green-400 border-green-500/30",
    Standard: "bg-white/10 text-white/60 border-white/10",
  };

  return (
    <Badge variant="outline" className={styles[status as keyof typeof styles] || styles.Standard}>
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
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Buyers" subtitle="Manage your buyer database" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Stats - Horizontal scroll on mobile with premium effects */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible"
          >
            {/* Subtle particles background for stats section */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl opacity-30">
              <Particles quantity={30} color="#f97316" size={1} speed={0.3} />
            </div>

            {STATS.map((stat, index) => (
              <motion.div key={stat.label} variants={itemVariants}>
                <TiltCard tiltAmount={8} className="h-full">
                  <GlowCard
                    glowColor={
                      stat.color === "orange" ? "rgba(249, 115, 22, 0.4)" :
                      stat.color === "yellow" ? "rgba(234, 179, 8, 0.4)" :
                      stat.color === "green" ? "rgba(34, 197, 94, 0.4)" :
                      "rgba(34, 211, 238, 0.4)"
                    }
                    className="h-full min-w-[140px] sm:min-w-0 flex-shrink-0 sm:flex-shrink"
                  >
                    <Card className="bg-transparent border-white/[0.06] h-full">
                      <CardContent className="p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                        <motion.div
                          className={`size-9 sm:size-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center flex-shrink-0`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring" as const, stiffness: 300 }}
                        >
                          <stat.icon className={`size-4 sm:size-5 text-${stat.color}-400`} />
                        </motion.div>
                        <div className="min-w-0">
                          <p className="text-xl sm:text-2xl font-bold truncate">
                            <NumberTicker
                              value={stat.value}
                              delay={0.2 + index * 0.1}
                              suffix={stat.suffix || ""}
                              className={
                                stat.color === "orange" ? "text-orange-400" :
                                stat.color === "yellow" ? "text-yellow-400" :
                                stat.color === "green" ? "text-green-400" :
                                "text-cyan-400"
                              }
                            />
                          </p>
                          <p className="text-[10px] sm:text-xs text-white/40 truncate">{stat.label}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </GlowCard>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/30" />
                <Input
                  placeholder="Search buyers by name, company, or area..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30 focus-visible:ring-orange-500/50"
                />
              </div>
              <Button variant="outline" size="icon" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06] sm:hidden">
                <Filter className="size-4" />
              </Button>
              <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06] hidden sm:flex">
                <Filter className="size-4 mr-2" />
                Filters
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06] sm:hidden">
                <Download className="size-4" />
              </Button>
              <Button variant="outline" size="icon" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06] sm:hidden">
                <Upload className="size-4" />
              </Button>
              <MagneticButton strength={0.3} className="hidden sm:block">
                <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]">
                  <Download className="size-4 mr-2" />
                  Export
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.3} className="hidden sm:block">
                <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]">
                  <Upload className="size-4 mr-2" />
                  Import
                </Button>
              </MagneticButton>
              <ShinyButton className="flex items-center gap-2 flex-1 sm:flex-none px-4 py-2 text-sm">
                <Plus className="size-4" />
                <GradientText gradient="from-white via-orange-100 to-white" animate>
                  Add Buyer
                </GradientText>
              </ShinyButton>
            </div>
          </div>

          {/* Buyers Table with GlowCard wrapper */}
          <GlowCard glowColor="rgba(249, 115, 22, 0.3)" className="relative">
            <Card className="bg-transparent border-white/[0.06]">
              <CardContent className="p-0 overflow-x-auto">
                <Table className="min-w-[800px]">
                  <TableHeader>
                    <TableRow className="border-white/[0.06] hover:bg-transparent relative">
                      <TableHead className="text-white/50 font-medium">Buyer</TableHead>
                      <TableHead className="text-white/50 font-medium">Status</TableHead>
                      <TableHead className="text-white/50 font-medium">Score</TableHead>
                      <TableHead className="text-white/50 font-medium">Areas</TableHead>
                      <TableHead className="text-white/50 font-medium">Price Range</TableHead>
                      <TableHead className="text-white/50 font-medium">Types</TableHead>
                      <TableHead className="text-white/50 font-medium text-center">Response</TableHead>
                      <TableHead className="text-white/50 font-medium text-center">Closed</TableHead>
                      <TableHead className="text-white/50 font-medium"></TableHead>
                      {/* BorderBeam on table header */}
                      <BorderBeam size={100} duration={8} colorFrom="#f97316" colorTo="#ec4899" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBuyers.map((buyer, index) => (
                      <motion.tr
                        key={buyer.id}
                        custom={index}
                        variants={tableRowVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover={{
                          backgroundColor: "rgba(255, 255, 255, 0.03)",
                          scale: 1.005,
                          transition: { duration: 0.2 }
                        }}
                        className="border-b border-white/[0.06] cursor-pointer relative group"
                      >
                        {/* VIP rows get a special BorderBeam effect */}
                        {buyer.vipStatus === "VIP" && (
                          <BorderBeam
                            size={80}
                            duration={6}
                            colorFrom="#eab308"
                            colorTo="#f97316"
                            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                        )}
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="size-9 ring-2 ring-white/10">
                            <AvatarFallback className="bg-gradient-to-br from-orange-500/50 to-pink-600/50 text-white text-sm">
                              {buyer.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium flex items-center gap-2">
                              {buyer.name}
                              {!buyer.active && (
                                <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/30 text-[10px]">
                                  Inactive
                                </Badge>
                              )}
                            </p>
                            <p className="text-xs text-white/40">{buyer.company}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(buyer.vipStatus)}</TableCell>
                      <TableCell>
                        <span className={`font-mono font-bold ${getScoreColor(buyer.score)}`}>
                          {buyer.score}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1 max-w-[180px]">
                          {buyer.areas.slice(0, 2).map((area) => (
                            <Badge key={area} variant="secondary" className="bg-white/[0.06] text-white/70 border-0 text-xs">
                              {area}
                            </Badge>
                          ))}
                          {buyer.areas.length > 2 && (
                            <Badge variant="secondary" className="bg-white/[0.06] text-white/50 border-0 text-xs">
                              +{buyer.areas.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-white/70">{buyer.priceRange}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {buyer.propertyTypes.map((type) => (
                            <Badge key={type} variant="outline" className="bg-transparent border-white/10 text-white/60 text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-cyan-400 font-medium">{buyer.responseRate}%</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-green-400 font-bold">{buyer.dealsClosed}</span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="size-8 text-white/40 hover:text-white">
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-[#0a0a0f] border-white/[0.08]">
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Phone className="size-4 mr-2" />
                              Call
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Mail className="size-4 mr-2" />
                              Email
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06]">
                              <Home className="size-4 mr-2" />
                              Send Deal
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-orange-400 hover:text-orange-300 focus:text-orange-300 focus:bg-orange-500/10">
                              <Star className="size-4 mr-2" />
                              Make VIP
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
          </GlowCard>

          {/* Pagination Info with animations */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="flex items-center justify-between mt-4 text-sm text-white/40"
          >
            <p>
              Showing{" "}
              <span className="text-orange-400 font-medium">{filteredBuyers.length}</span>
              {" "}of{" "}
              <NumberTicker value={3247} delay={0.6} className="text-white/70 font-medium" />
              {" "}buyers
            </p>
            <div className="flex items-center gap-2">
              <MagneticButton strength={0.2}>
                <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02] text-white/50" disabled>
                  Previous
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.2}>
                <Button variant="outline" size="sm" className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:border-orange-500/30 transition-colors">
                  Next
                </Button>
              </MagneticButton>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
