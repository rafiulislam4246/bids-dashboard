"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Check,
  Zap,
  Target,
  Clock,
  TrendingUp,
  Users,
  MessageSquare,
  ChevronDown,
  Star,
  Shield,
  DollarSign,
  BarChart3,
  Send,
  Phone,
  CheckCircle2,
  XCircle,
  Sparkles,
  Timer,
  Award,
  AlertTriangle,
  X,
  BadgeCheck,
  Flame,
  Lock,
  ThumbsUp,
  Calendar,
  ArrowDown,
  Brain,
  Inbox,
  Activity,
  Play,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  Search,
  Map,
  Bot,
  Headphones,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import {
  Spotlight,
  Particles,
  GradientText,
  ShinyButton,
  TiltCard,
  MagneticButton,
  FadeIn,
  NumberTicker,
  GlowCard,
  BorderBeam,
} from "@/components/motion";

// ─── Trust Badge Component ───────────────────────────────────────────────────

function TrustBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mb-6"
    >
      <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 backdrop-blur-sm">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
        </span>
        <span className="text-sm font-medium">
          <span className="text-indigo-400 font-bold">Demo</span>
          <span className="text-zinc-400 ml-1.5">Sample data, not customer results</span>
        </span>
      </div>
    </motion.div>
  );
}

// ─── Live Activity Item ─────────────────────────────────────────────────────

const LIVE_ACTIVITIES = [
  { id: 1, message: "AI made 47 calls — 3 hot leads", time: "Just now", color: "emerald" },
  { id: 2, message: "SMS blast: 12 responses received", time: "30s ago", color: "violet" },
  { id: 3, message: "Deal blasted to 47 buyers", time: "2m ago", color: "orange" },
  { id: 4, message: "Hot lead: Mike J. wants callback", time: "5m ago", color: "cyan" },
];

function LiveActivityPulse() {
  return (
    <motion.div className="relative size-3" initial={{ scale: 0 }} animate={{ scale: 1 }}>
      <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75">
        <motion.span
          className="absolute inline-flex h-full w-full rounded-full bg-green-400"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </span>
      <span className="relative inline-flex rounded-full size-3 bg-green-500" />
    </motion.div>
  );
}

// ─── Hero Section ───────────────────────────────────────────────────────────

function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [activeActivity, setActiveActivity] = useState(0);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0.7, 1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0.7, 1], [0, 60]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveActivity((prev) => (prev + 1) % LIVE_ACTIVITIES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12">
      {/* Premium animated background */}
      <div className="absolute inset-0">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#6366f1" />
        <Spotlight className="-top-40 right-0 md:right-60 md:-top-20" fill="#8b5cf6" />
        {mounted && <Particles className="absolute inset-0" quantity={60} color="#6366f1" size={1.5} speed={0.3} />}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.1),transparent_50%)]" />
        {mounted && (
          <motion.div
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px]"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_40%,transparent_100%)]" />
      </div>

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6"
        style={{ opacity: heroOpacity, y: heroY }}
      >
        {/* Power Stats Banner - Above the Fold */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {[
            { value: 10, suffix: "K+", label: "Leads Scraped", subtext: "per month", gradient: "from-indigo-500 to-purple-600" },
            { value: 500, suffix: "+", label: "AI Calls/Day", subtext: "fully automated", gradient: "from-emerald-500 to-green-600" },
            { value: 25, suffix: "%", label: "SMS Response", subtext: "vs 3% manual", gradient: "from-cyan-500 to-blue-600" },
            { value: 47, suffix: "", label: "Buyers Reached", subtext: "in 2 minutes", gradient: "from-orange-500 to-pink-600" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className={`relative p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} overflow-hidden`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <div className="absolute inset-0 bg-black/40" />
              <div className="relative">
                <p className="text-white/70 text-xs font-medium">{stat.label}</p>
                <p className="text-2xl md:text-3xl font-bold text-white">
                  <NumberTicker value={stat.value} suffix={stat.suffix} delay={0.5 + i * 0.1} />
                </p>
                <p className="text-white/50 text-xs">{stat.subtext}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center">
          {/* Trust Badge */}
          <TrustBadge />

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              <span className="text-white">Your Complete</span>
              <br />
              <GradientText gradient="from-indigo-400 via-violet-400 to-cyan-400" animate>
                Wholesaling Machine
              </GradientText>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Lead scraping. SMS campaigns. AI voice calls. Deal distribution.{" "}
            <span className="text-white font-semibold">One platform, zero chaos. From first contact to closed deal.</span>
          </motion.p>

          {/* Live Activity Ticker */}
          <motion.div
            className="flex items-center justify-center gap-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <LiveActivityPulse />
            <span className="text-xs text-white/50 uppercase tracking-wider">Live</span>
            <div className="h-8 overflow-hidden relative w-72">
              {LIVE_ACTIVITIES.map((activity, idx) => (
                <motion.div
                  key={activity.id}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{
                    y: activeActivity === idx ? 0 : activeActivity > idx ? -30 : 30,
                    opacity: activeActivity === idx ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-sm text-zinc-300">{activity.message}</span>
                  <span className="text-xs text-zinc-500 ml-2">{activity.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <a
              href="https://calendly.com/smooth4600/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShinyButton className="px-8 py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 shadow-2xl shadow-indigo-500/30">
                <span className="flex items-center gap-2">
                  Book a Demo
                  <ArrowRight className="size-5" />
                </span>
              </ShinyButton>
            </a>
            <MagneticButton className="group inline-flex items-center justify-center gap-2 px-6 py-4 text-lg font-semibold rounded-xl border border-zinc-700 hover:border-indigo-500/50 bg-zinc-900/50 hover:bg-zinc-800/50 text-white transition-all">
              <div className="size-10 rounded-full bg-indigo-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="size-5 text-indigo-400 ml-0.5" fill="currentColor" />
              </div>
              Watch Demo
            </MagneticButton>
          </motion.div>

          {/* Platform Flow Visual */}
          <motion.div
            className="max-w-4xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="p-1 rounded-2xl bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-cyan-500/20 border border-white/10">
              <div className="p-4 rounded-xl bg-zinc-950/80 backdrop-blur-sm">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {[
                    { label: "Lead Scraping", desc: "10K+ leads/mo", icon: Search, gradient: "from-indigo-500 to-purple-600" },
                    { label: "SMS Campaigns", desc: "25% response", icon: Send, gradient: "from-violet-500 to-pink-600" },
                    { label: "AI Voice Calls", desc: "500+ calls/day", icon: PhoneCall, gradient: "from-emerald-500 to-green-600" },
                    { label: "AI Categorize", desc: "Hot leads first", icon: Brain, gradient: "from-purple-500 to-violet-600" },
                    { label: "Deal Blast", desc: "47 buyers/2min", icon: Zap, gradient: "from-orange-500 to-pink-600" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 + i * 0.1 }}
                    >
                      <motion.div
                        className={`size-12 mx-auto rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg mb-2`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <item.icon className="size-6 text-white" />
                      </motion.div>
                      <p className="text-xs md:text-sm font-bold text-white">{item.label}</p>
                      <p className="text-xs text-zinc-500">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Features Strip */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {[
              { icon: Search, label: "Tax Delinquent Lists" },
              { icon: Send, label: "6-Touch SMS Sequences" },
              { icon: PhoneCall, label: "24/7 AI Reception" },
              { icon: Brain, label: "Auto Lead Scoring" },
              { icon: Shield, label: "Protected Funnel" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]"
                whileHover={{ scale: 1.05, borderColor: "rgba(99, 102, 241, 0.3)" }}
              >
                <feature.icon className="size-4 text-indigo-400" />
                <span className="text-xs text-zinc-400">{feature.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-10 text-center hidden sm:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.a
            href="#platform"
            className="inline-flex flex-col items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-xs uppercase tracking-wider">See The Full Platform</span>
            <ChevronDown className="size-6" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Platform Overview Section ───────────────────────────────────────────────

function PlatformSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const pillars = [
    {
      icon: Search,
      title: "Lead Scraping",
      subtitle: "Find Motivated Sellers",
      description: "Pull tax delinquent, pre-foreclosure, code violation, and high equity leads. Stack lists to find the most motivated sellers. Skip trace for phone & email.",
      features: ["Tax Delinquent Lists", "Pre-Foreclosure Data", "Code Violations", "Skip Tracing", "List Stacking", "Driving for Dollars"],
      color: "indigo",
      stat: "10K+",
      statLabel: "leads/month",
    },
    {
      icon: Send,
      title: "SMS Campaigns",
      subtitle: "6-Touch Sequences",
      description: "Automated 17-day SMS sequences with proven templates. Auto-stop on reply. AI categorizes responses. Never miss a motivated seller.",
      features: ["6-Touch Sequences", "Proven Templates", "Auto-Stop on Reply", "A/B Testing", "Merge Tags", "Compliance Built-in"],
      color: "violet",
      stat: "25%",
      statLabel: "response rate",
    },
    {
      icon: PhoneCall,
      title: "AI Voice Agent",
      subtitle: "Inbound & Outbound",
      description: "AI makes 500+ calls per day with natural conversation. Handles objections, qualifies leads, books appointments. Never miss a callback again.",
      features: ["Outbound Cold Calls", "24/7 Inbound Reception", "Natural Voice AI", "Objection Handling", "Live Transfers", "Call Recording"],
      color: "emerald",
      stat: "500+",
      statLabel: "calls/day",
    },
    {
      icon: Brain,
      title: "AI Response Handling",
      subtitle: "Smart Categorization",
      description: "AI reads every SMS and call, categorizes instantly: Hot Lead, Callback, Not Interested. Hot leads surface to the top. You close them first.",
      features: ["Auto-Categorization", "Sentiment Analysis", "Priority Scoring", "Follow-up Triggers", "DNC Management", "Lead Scoring"],
      color: "purple",
      stat: "3x",
      statLabel: "faster follow-up",
    },
    {
      icon: Zap,
      title: "BIDS Distribution",
      subtitle: "3-Step Protected Funnel",
      description: "Protected funnel hides address until buyers opt-in. Smart tiers (Hot/Warm/Cold) with 24hr hold locks. No more chaos. No more InvestorLift fees.",
      features: ["Address Protected", "Hot/Warm/Cold Tiers", "24hr Hold Lock", "Auto-Distribution", "Response Tracking", "Buyer Analytics"],
      color: "cyan",
      stat: "47",
      statLabel: "buyers in 2 min",
    },
  ];

  const colorMap: Record<string, { bg: string; border: string; icon: string; stat: string }> = {
    indigo: { bg: "bg-indigo-500/20", border: "border-indigo-500/30 hover:border-indigo-500/50", icon: "text-indigo-400", stat: "text-indigo-400" },
    violet: { bg: "bg-violet-500/20", border: "border-violet-500/30 hover:border-violet-500/50", icon: "text-violet-400", stat: "text-violet-400" },
    emerald: { bg: "bg-emerald-500/20", border: "border-emerald-500/30 hover:border-emerald-500/50", icon: "text-emerald-400", stat: "text-emerald-400" },
    purple: { bg: "bg-purple-500/20", border: "border-purple-500/30 hover:border-purple-500/50", icon: "text-purple-400", stat: "text-purple-400" },
    cyan: { bg: "bg-cyan-500/20", border: "border-cyan-500/30 hover:border-cyan-500/50", icon: "text-cyan-400", stat: "text-cyan-400" },
  };

  return (
    <section ref={ref} id="platform" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_70%)]" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-indigo-500/20 border-indigo-500/40 text-indigo-400">
            <Sparkles className="size-3.5 mr-1" />
            The Complete Platform
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Everything You Need to
            <br />
            <GradientText gradient="from-indigo-400 via-violet-400 to-cyan-400" animate>
              Run Your Wholesaling Business
            </GradientText>
          </h2>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
            Five pillars. One platform. From lead generation to closed deal.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="space-y-6">
          {pillars.map((pillar, i) => {
            const colors = colorMap[pillar.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              >
                <GlowCard className={`border ${colors.border} transition-all`} glowColor={`rgba(99, 102, 241, 0.3)`}>
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                      {/* Icon & Title */}
                      <div className="flex items-start gap-4 md:w-1/3">
                        <motion.div
                          className={`size-14 rounded-xl ${colors.bg} flex items-center justify-center shrink-0`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <pillar.icon className={`size-7 ${colors.icon}`} />
                        </motion.div>
                        <div>
                          <span className="text-zinc-500 text-sm">{pillar.subtitle}</span>
                          <h3 className="text-xl font-bold">{pillar.title}</h3>
                          <div className="mt-2">
                            <span className={`text-2xl font-bold ${colors.stat}`}>{pillar.stat}</span>
                            <span className="text-zinc-500 text-sm ml-2">{pillar.statLabel}</span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="md:w-1/3">
                        <p className="text-zinc-400 text-sm leading-relaxed">{pillar.description}</p>
                      </div>

                      {/* Features */}
                      <div className="md:w-1/3">
                        <div className="grid grid-cols-2 gap-2">
                          {pillar.features.map((feature) => (
                            <div key={feature} className="flex items-center gap-2 text-sm text-zinc-400">
                              <Check className={`size-4 ${colors.icon} shrink-0`} />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Protected Funnel Section ─────────────────────────────────────────────────

function ProtectedFunnelSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, [isInView]);

  const funnelSteps = [
    {
      step: 1,
      title: "Market Ping",
      subtitle: "Address Protected",
      description: "Blast goes out to all matched buyers. They see: neighborhood, bed/bath, ARV range, assignment fee. Address stays hidden. Creates urgency without exposing the deal.",
      icon: Send,
      color: "violet",
      gradient: "from-violet-500 to-purple-600",
      stats: [
        { label: "Buyers Reached", value: "47" },
        { label: "Time", value: "2 min" },
      ],
    },
    {
      step: 2,
      title: "Deal Drop",
      subtitle: "Full Details Revealed",
      description: "Interested buyers opt in. Now they see the full address, photos, comps, repair estimates. Only serious buyers make it this far. Tire-kickers filtered out.",
      icon: Target,
      color: "pink",
      gradient: "from-pink-500 to-rose-600",
      stats: [
        { label: "Conversion", value: "68%" },
        { label: "Avg Response", value: "5 sec" },
      ],
    },
    {
      step: 3,
      title: "Lock Deal",
      subtitle: "24hr Exclusive Hold",
      description: "First buyer to commit gets 24hr exclusive. No more multiple buyers showing up to the same property. Clean handoff, no chaos, faster closes.",
      icon: Lock,
      color: "orange",
      gradient: "from-orange-500 to-amber-600",
      stats: [
        { label: "Close Rate", value: "340%" },
        { label: "vs Manual", value: "Dispo" },
      ],
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-zinc-900/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.1),transparent_50%)]" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-orange-500/20 border-orange-500/40 text-orange-400">
            <Shield className="size-3.5 mr-1" />
            The BIDS System
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            3-Step Protected Funnel
            <br />
            <GradientText gradient="from-orange-400 via-pink-400 to-violet-400" animate>
              No More Deal Chaos
            </GradientText>
          </h2>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
            Stop sharing full deal details with 50 buyers who waste your time.
            Our protected funnel filters tire-kickers and protects your deals.
          </p>
        </motion.div>

        {/* Funnel Visualization */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {funnelSteps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
              className="relative"
            >
              <motion.div
                className={`h-full p-6 rounded-2xl border transition-all duration-300 ${
                  activeStep === i
                    ? `bg-gradient-to-br ${step.gradient} border-transparent shadow-2xl shadow-${step.color}-500/20`
                    : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                }`}
                whileHover={{ y: -5 }}
              >
                {/* Step Number */}
                <div className={`absolute -top-3 -left-3 size-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  activeStep === i
                    ? "bg-white text-zinc-900"
                    : `bg-${step.color}-500/20 text-${step.color}-400`
                }`}>
                  {step.step}
                </div>

                {/* Icon */}
                <motion.div
                  className={`size-16 rounded-2xl flex items-center justify-center mb-4 ${
                    activeStep === i
                      ? "bg-white/20"
                      : `bg-gradient-to-br ${step.gradient}`
                  }`}
                  animate={activeStep === i ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 1, repeat: activeStep === i ? Infinity : 0 }}
                >
                  <step.icon className={`size-8 ${activeStep === i ? "text-white" : "text-white"}`} />
                </motion.div>

                {/* Content */}
                <h3 className={`text-xl font-bold mb-1 ${activeStep === i ? "text-white" : "text-white"}`}>
                  {step.title}
                </h3>
                <p className={`text-sm mb-3 ${activeStep === i ? "text-white/70" : "text-zinc-500"}`}>
                  {step.subtitle}
                </p>
                <p className={`text-sm leading-relaxed mb-4 ${activeStep === i ? "text-white/80" : "text-zinc-400"}`}>
                  {step.description}
                </p>

                {/* Stats */}
                <div className="flex gap-4">
                  {step.stats.map((stat, j) => (
                    <div key={j} className="text-center">
                      <p className={`text-2xl font-bold ${activeStep === i ? "text-white" : `text-${step.color}-400`}`}>
                        {stat.value}
                      </p>
                      <p className={`text-xs ${activeStep === i ? "text-white/60" : "text-zinc-500"}`}>
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Arrow connector */}
                {i < 2 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className={`size-6 ${activeStep === i ? "text-white" : "text-zinc-600"}`} />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Buyer Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="size-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
              <Users className="size-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">Smart Buyer Tiers</h3>
              <p className="text-sm text-zinc-500">Auto-categorized by engagement & close history</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { tier: "Hot Buyers", max: "5 max per deal", hold: "24hr exclusive hold", close: "78% close rate", color: "orange", gradient: "from-orange-500 to-red-500" },
              { tier: "Warm Buyers", max: "15 max per deal", hold: "12hr hold window", close: "45% close rate", color: "yellow", gradient: "from-yellow-500 to-orange-500" },
              { tier: "Cold Buyers", max: "30 max per deal", hold: "6hr hold window", close: "12% close rate", color: "cyan", gradient: "from-cyan-500 to-blue-500" },
            ].map((tier, i) => (
              <motion.div
                key={i}
                className={`p-4 rounded-xl bg-gradient-to-br ${tier.gradient} relative overflow-hidden`}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative">
                  <p className="font-bold text-white text-lg">{tier.tier}</p>
                  <div className="space-y-1 mt-2 text-sm">
                    <p className="text-white/70">{tier.max}</p>
                    <p className="text-white/70">{tier.hold}</p>
                    <p className="text-white font-semibold">{tier.close}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pain Point Callout */}
          <motion.div
            className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="size-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-red-400 font-medium">Still using InvestorLift?</p>
                <p className="text-sm text-zinc-400 mt-1">
                  You're paying $500+/month to blast your deals to the SAME tired buyer list.
                  No protection, no tiers, no hold system. Just chaos and wasted time.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── How It Works Section ─────────────────────────────────────────────────────

function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const steps = [
    { step: "1", title: "Import Leads", desc: "Pull motivated seller lists or upload your own", icon: Search },
    { step: "2", title: "Launch Campaigns", desc: "SMS sequences + AI calls on autopilot", icon: Send },
    { step: "3", title: "AI Qualifies", desc: "Responses sorted, hot leads prioritized", icon: Brain },
    { step: "4", title: "Blast to Buyers", desc: "One click reaches 50+ matched buyers", icon: Zap },
    { step: "5", title: "Close Deals", desc: "Track pipeline, close faster", icon: DollarSign },
  ];

  return (
    <section ref={ref} id="how-it-works" className="py-24 bg-zinc-900/30">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-violet-500/20 border-violet-500/40 text-violet-400">
            <Sparkles className="size-3.5 mr-1" />
            How It Works
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            From Lead to Closed Deal
            <br />
            <GradientText gradient="from-indigo-400 via-violet-400 to-cyan-400" animate>
              In 5 Simple Steps
            </GradientText>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500" />

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {steps.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                className="text-center relative"
              >
                <div className="relative inline-flex items-center justify-center size-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/30 mb-4">
                  <item.icon className="size-7 text-indigo-400" />
                  <span className="absolute -top-2 -right-2 size-6 rounded-full bg-indigo-500 text-white text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-bold mb-1">{item.title}</h3>
                <p className="text-sm text-zinc-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Results / Stats Section ─────────────────────────────────────────────────

function ResultsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.1),transparent_70%)]" />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-cyan-500/20 border-cyan-500/40 text-cyan-400">
            <TrendingUp className="size-3.5 mr-1" />
            Results
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            The Numbers Don't Lie
          </h2>
          <p className="text-xl text-zinc-500">
            DispoFlow users are closing faster and losing fewer deals
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {[
            { value: 500, suffix: "+", label: "AI Calls/Day", subtext: "per user" },
            { value: 25, suffix: "%+", label: "SMS Response Rate", subtext: "vs 3-5% manual" },
            { value: 47, suffix: "", label: "Buyers Reached", subtext: "per deal blast" },
            { value: 10, suffix: "x", label: "Faster Than Manual", subtext: "end-to-end" },
          ].map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/[0.02] border border-zinc-800 text-center">
              <div className="text-3xl md:text-4xl font-bold text-indigo-400 mb-2">
                <NumberTicker
                  value={stat.value}
                  suffix={stat.suffix}
                  delay={0.5 + i * 0.2}
                />
              </div>
              <p className="text-sm font-medium text-white">{stat.label}</p>
              <p className="text-xs text-zinc-500">{stat.subtext}</p>
            </div>
          ))}
        </motion.div>

        {/* ROI Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-transparent border border-indigo-500/30">
            <BorderBeam colorFrom="#6366f1" colorTo="#06b6d4" duration={20} />

            <h3 className="text-2xl font-bold text-center mb-8">
              Save <span className="text-indigo-400">One Deal Per Month</span> = DispoFlow Pays for Itself 20x Over
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30">
                <h4 className="font-bold text-red-400 mb-4 flex items-center gap-2">
                  <XCircle className="size-5" />
                  Without DispoFlow
                </h4>
                <div className="space-y-2 text-zinc-500">
                  <div className="flex justify-between">
                    <span>Hours spent on manual outreach</span>
                    <span className="font-mono text-white">20+/week</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Deals lost to slow follow-up</span>
                    <span className="font-mono text-white">1-2/month</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-zinc-800 text-red-400 font-bold">
                    <span>Annual revenue lost</span>
                    <span className="font-mono">$144,000+</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
                <h4 className="font-bold text-indigo-400 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="size-5" />
                  With DispoFlow
                </h4>
                <div className="space-y-2 text-zinc-500">
                  <div className="flex justify-between">
                    <span>Everything automated</span>
                    <span className="font-mono text-white">24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Extra deals closed/year</span>
                    <span className="font-mono text-white">12+</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-zinc-800 text-indigo-400 font-bold">
                    <span>Net profit</span>
                    <span className="font-mono">+$138,000</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-8 p-4 rounded-xl bg-indigo-500/20 border border-indigo-500/40">
              <p className="text-3xl font-bold text-indigo-400">
                <NumberTicker value={24} suffix="x ROI" delay={0.8} />
              </p>
              <p className="text-zinc-400 mt-1">For every $1 spent on DispoFlow</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Testimonials Section ────────────────────────────────────────────────────

function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const testimonials = [
    {
      quote: "DispoFlow replaced my entire VA team. Lead scraping, SMS campaigns, AI calls - all automated. I just focus on closing deals now.",
      name: "Marcus Thompson",
      title: "Houston Wholesaler",
      deals: "15 deals/month",
      result: "Replaced 3 VAs",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    },
    {
      quote: "The AI voice agent is insane. It makes 500 calls a day while I'm working other deals. Hot leads just appear in my pipeline ready to close.",
      name: "Sarah Kim",
      title: "Cleveland Investments",
      deals: "8 deals/month",
      result: "500 AI calls/day",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    },
    {
      quote: "From lead scraping to buyer distribution - all in one place. No more juggling 10 different tools. DispoFlow is the entire stack.",
      name: "David Chen",
      title: "Phoenix Flip Masters",
      deals: "10 deals/month",
      result: "1 platform, not 10",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-zinc-900/30">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-yellow-500/20 border-yellow-500/40 text-yellow-400">
            <Star className="size-3.5 mr-1 fill-yellow-400" />
            Testimonials
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Wholesalers Who Switched to DispoFlow
          </h2>
          <p className="text-xl text-zinc-500">
            Real results from real wholesalers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <GlowCard className="h-full" glowColor="rgba(99, 102, 241, 0.3)">
                <div className="h-full p-6 rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent border border-zinc-800 hover:border-indigo-500/30 transition-all">
                  {/* Result Badge */}
                  <motion.div className="mb-4">
                    <Badge className="bg-indigo-500/20 border-indigo-500/40 text-indigo-400">
                      <TrendingUp className="size-3 mr-1" />
                      {testimonial.result}
                    </Badge>
                  </motion.div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="size-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-zinc-400 mb-6 leading-relaxed text-sm">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                    <motion.div
                      className="size-11 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 p-0.5 shadow-lg shadow-indigo-500/20"
                      whileHover={{ scale: 1.1 }}
                    >
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="size-full rounded-full object-cover"
                      />
                    </motion.div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="font-semibold text-sm">{testimonial.name}</p>
                        <BadgeCheck className="size-4 text-indigo-400" />
                      </div>
                      <p className="text-xs text-zinc-500">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Guarantee Section ───────────────────────────────────────────────────────

function GuaranteeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-cyan-500/10 border border-indigo-500/30 text-center relative overflow-hidden">
            <BorderBeam colorFrom="#6366f1" colorTo="#06b6d4" duration={15} />

            <div className="inline-flex items-center justify-center size-20 rounded-full bg-indigo-500/20 mb-6">
              <Shield className="size-10 text-indigo-400" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              90-Day "Close More Deals" Guarantee
            </h2>

            <p className="text-lg text-zinc-400 mb-6 max-w-2xl mx-auto">
              If DispoFlow doesn't help you close at least <span className="text-indigo-400 font-semibold">1 extra deal</span> in your first 90 days,
              we'll refund your setup fee in full. No questions asked.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-zinc-500">
              <span>Setup Fee Protected</span>
              <span className="text-zinc-700">|</span>
              <span>No Long-Term Contract</span>
              <span className="text-zinc-700">|</span>
              <span>Cancel Anytime</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Final CTA Section ───────────────────────────────────────────────────────

function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {mounted && <Particles className="absolute inset-0" quantity={40} color="#6366f1" size={1} speed={0.2} />}
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/20 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          className="relative p-10 rounded-3xl bg-gradient-to-br from-white/[0.03] to-transparent border border-zinc-800"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <BorderBeam colorFrom="#6366f1" colorTo="#06b6d4" duration={12} size={250} />

          {/* Power Stats Row */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {[
              { value: "10K+", label: "Leads/Month" },
              { value: "500+", label: "AI Calls/Day" },
              { value: "25%", label: "SMS Response" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <p className="text-3xl md:text-4xl font-bold text-indigo-400">{stat.value}</p>
                <p className="text-sm text-zinc-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Stop Juggling 10 Tools.
            <br />
            <GradientText gradient="from-indigo-400 via-violet-400 to-cyan-400" animate>
              Run Your Entire Business in One.
            </GradientText>
          </h2>
          <p className="text-xl text-zinc-500 mb-8 max-w-2xl mx-auto">
            Lead scraping. SMS campaigns. AI calls. Deal distribution.
            <span className="text-white font-semibold"> All automated. All in one platform.</span>
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, type: "spring" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://calendly.com/smooth4600/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShinyButton className="px-10 py-5 text-lg font-bold rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 shadow-2xl shadow-indigo-500/30">
                <span className="flex items-center gap-2">
                  <Zap className="size-5" />
                  Book Your Demo Now
                  <ArrowRight className="size-5" />
                </span>
              </ShinyButton>
            </a>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
          >
            {[
              { icon: Zap, text: "Live demo with real buyers" },
              { icon: Shield, text: "90-day guarantee" },
              { icon: Clock, text: "Setup in 30 minutes" },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2"
                whileHover={{ scale: 1.05, color: "#fff" }}
              >
                <item.icon className="size-4" />
                <span>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <PlatformSection />
      <ProtectedFunnelSection />
      <HowItWorksSection />
      <ResultsSection />
      <TestimonialsSection />
      <GuaranteeSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
