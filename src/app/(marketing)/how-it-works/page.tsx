"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Check,
  Search,
  MessageSquare,
  Bot,
  Phone,
  Send,
  DollarSign,
  FileText,
  Users,
  Zap,
  Clock,
  Target,
  Sparkles,
  CheckCircle2,
  PlayCircle,
  PhoneCall,
  Brain,
  Calendar,
  BarChart3,
  Workflow,
  Shield,
  Headphones,
  ArrowDown,
  CircleDot,
  Upload,
  Settings,
  Home,
  Map,
  Database,
  Layers,
  Timer,
  ChevronDown,
  Flame,
  ThumbsUp,
  Ban,
  Activity,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import {
  GlowCard,
  TiltCard,
  GradientText,
  BorderBeam,
  Particles,
  NumberTicker,
  ShinyButton,
} from "@/components/motion";

const WORKFLOW_STEPS = [
  {
    step: 1,
    title: "Build Your Lead Pipeline",
    subtitle: "Find Motivated Sellers",
    description: "Use our powerful lead scraping tools to find distressed property owners ready to sell. Stack lists, skip trace contacts, and score leads by motivation level.",
    icon: Search,
    color: "indigo",
    details: [
      {
        title: "Skip Tracing",
        desc: "Get owner phone numbers, emails, and addresses with 95%+ hit rate",
        icon: Target,
      },
      {
        title: "Driving for Dollars",
        desc: "AI-powered mobile scanner logs properties while you drive",
        icon: Map,
      },
      {
        title: "List Stacking",
        desc: "Find properties on multiple distress lists for highest motivation",
        icon: Layers,
      },
      {
        title: "Code Violations",
        desc: "Auto-import properties with open violations in your markets",
        icon: FileText,
      },
    ],
    stats: [
      { value: "95%", label: "Hit Rate" },
      { value: "500+", label: "Properties/Day" },
      { value: "50+", label: "Data Points" },
    ],
  },
  {
    step: 2,
    title: "Launch SMS Campaigns",
    subtitle: "Automated 6-Sequence Outreach",
    description: "Our proven 6-touch SMS sequence converts cold leads into responses. Smart timing, A/B testing, and auto-stop on reply ensure maximum engagement without being annoying.",
    icon: MessageSquare,
    color: "violet",
    details: [
      {
        title: "6-Touch Sequence",
        desc: "Day 1, 3, 5, 8, 12, 17 cadence proven to maximize responses",
        icon: Calendar,
      },
      {
        title: "Smart Timing",
        desc: "AI sends at optimal times based on timezone and past data",
        icon: Clock,
      },
      {
        title: "A/B Testing",
        desc: "Test message variants automatically to find winners",
        icon: BarChart3,
      },
      {
        title: "Auto-Stop",
        desc: "Sequence stops instantly when seller replies",
        icon: CheckCircle2,
      },
    ],
    stats: [
      { value: "25%+", label: "Response Rate" },
      { value: "17", label: "Day Sequence" },
      { value: "6", label: "Touch Points" },
    ],
  },
  {
    step: 3,
    title: "AI Makes & Takes Calls",
    subtitle: "24/7 Voice Agent",
    description: "Our AI voice agent makes outbound calls and handles inbound callbacks around the clock. Natural conversations, objection handling, and appointment booking - all automated.",
    icon: PhoneCall,
    color: "purple",
    details: [
      {
        title: "Outbound Calling",
        desc: "AI calls leads 24/7 with natural human-like voice",
        icon: Phone,
      },
      {
        title: "Inbound Reception",
        desc: "Never miss a callback - AI answers and qualifies instantly",
        icon: Headphones,
      },
      {
        title: "Objection Handling",
        desc: "Trained on 13+ common objections wholesalers face",
        icon: Shield,
      },
      {
        title: "Live Transfer",
        desc: "Hot leads transferred to you in real-time",
        icon: Zap,
      },
    ],
    stats: [
      { value: "500+", label: "Calls/Day" },
      { value: "0", label: "Missed Calls" },
      { value: "24/7", label: "Availability" },
    ],
  },
  {
    step: 4,
    title: "AI Handles Responses",
    subtitle: "Smart Reply Management",
    description: "AI reads and categorizes every seller response instantly. Hot leads surface to the top. Common questions get auto-answered. You focus on motivated sellers only.",
    icon: Bot,
    color: "pink",
    details: [
      {
        title: "Reply Detection",
        desc: "AI categorizes: Hot Lead, Interested, Question, Not Interested, DNC",
        icon: Brain,
      },
      {
        title: "Auto-Response",
        desc: "Common questions answered 24/7 without you",
        icon: MessageSquare,
      },
      {
        title: "Priority Queue",
        desc: "Hot leads always at top of your inbox",
        icon: Target,
      },
      {
        title: "Smart Alerts",
        desc: "Instant push notifications for hot leads",
        icon: Zap,
      },
    ],
    stats: [
      { value: "99%", label: "Accuracy" },
      { value: "80%", label: "Auto-Handled" },
      { value: "<30s", label: "Alert Time" },
    ],
  },
  {
    step: 5,
    title: "Lock Up Deals",
    subtitle: "From Contact to Contract",
    description: "Make offers, negotiate, and get properties under contract. Built-in MAO calculator, contract templates, and e-signature integration streamline the entire process.",
    icon: FileText,
    color: "cyan",
    details: [
      {
        title: "MAO Calculator",
        desc: "70% rule, repair estimates, profit projections built-in",
        icon: DollarSign,
      },
      {
        title: "Contract Templates",
        desc: "Purchase agreements and assignments auto-filled",
        icon: FileText,
      },
      {
        title: "E-Signatures",
        desc: "DocuSign integration for instant contract signing",
        icon: CheckCircle2,
      },
      {
        title: "Deal Tracker",
        desc: "Track every deal through your pipeline",
        icon: BarChart3,
      },
    ],
    stats: [
      { value: "60s", label: "To Calculate" },
      { value: "5min", label: "To Contract" },
      { value: "100%", label: "Digital" },
    ],
  },
  {
    step: 6,
    title: "Blast to Buyers",
    subtitle: "One-Click Distribution",
    description: "AI matches your deal to buyers whose criteria fit. One click sends personalized SMS to every match. 50+ buyers notified in 2 seconds. Fastest disposition in the game.",
    icon: Send,
    color: "emerald",
    details: [
      {
        title: "AI Matching",
        desc: "Auto-match deals to buyer criteria and preferences",
        icon: Target,
      },
      {
        title: "One-Click Blast",
        desc: "Reach 50+ matched buyers instantly",
        icon: Zap,
      },
      {
        title: "Personalization",
        desc: "Each buyer gets a customized message",
        icon: Users,
      },
      {
        title: "Response AI",
        desc: "AI sorts buyer responses - hot buyers surface first",
        icon: Brain,
      },
    ],
    stats: [
      { value: "2s", label: "To Blast" },
      { value: "50+", label: "Buyers/Deal" },
      { value: "3x", label: "Faster Close" },
    ],
  },
  {
    step: 7,
    title: "Close & Collect",
    subtitle: "Assignment to Bank",
    description: "Track buyer interest, handle negotiations, assign contracts, and collect your fee. Full analytics show your cost per deal and ROI by channel.",
    icon: DollarSign,
    color: "green",
    details: [
      {
        title: "Buyer Tracking",
        desc: "See who's interested, who viewed, who's making offers",
        icon: Users,
      },
      {
        title: "Assignment Docs",
        desc: "Generate and sign assignment contracts digitally",
        icon: FileText,
      },
      {
        title: "Fee Collection",
        desc: "Track deposits and closing proceeds",
        icon: DollarSign,
      },
      {
        title: "ROI Analytics",
        desc: "Know your cost per lead and cost per deal by source",
        icon: BarChart3,
      },
    ],
    stats: [
      { value: "$", label: "Assignment Fee" },
      { value: "100%", label: "Visibility" },
      { value: "5x", label: "ROI Clarity" },
    ],
  },
];

const PLATFORM_BENEFITS = [
  {
    title: "All-in-One Platform",
    description: "Stop juggling 10 different tools. Everything you need in one place.",
    icon: Workflow,
  },
  {
    title: "24/7 AI Workforce",
    description: "AI handles calls, texts, and responses around the clock.",
    icon: Bot,
  },
  {
    title: "Proven Sequences",
    description: "Battle-tested 6-touch SMS and 6-call sequences that convert.",
    icon: MessageSquare,
  },
  {
    title: "Instant Disposition",
    description: "Blast deals to matched buyers in seconds, not hours.",
    icon: Zap,
  },
];

const SETUP_STEPS = [
  {
    step: 1,
    title: "Book Your Strategy Call",
    description: "30-minute call to understand your business, current tools, and goals. We'll map out exactly what you need.",
    icon: Calendar,
    duration: "30 min",
    color: "indigo",
  },
  {
    step: 2,
    title: "Send Us Your Data",
    description: "Export your buyer list from spreadsheets, Podio, or other CRMs. We handle all the formatting and cleanup.",
    icon: Upload,
    duration: "You: 10 min",
    color: "violet",
  },
  {
    step: 3,
    title: "We Build Your System",
    description: "Our team sets up your n8n workflows, connects your phone numbers, imports your buyers, and configures everything.",
    icon: Settings,
    duration: "Us: 24-48 hrs",
    color: "purple",
  },
  {
    step: 4,
    title: "Training & Handoff",
    description: "Live walkthrough of your dashboard. We show you exactly how to distribute deals, track responses, and close faster.",
    icon: PlayCircle,
    duration: "45 min",
    color: "cyan",
  },
];

const CALL_OUTCOMES = [
  { outcome: "Hot Lead", icon: Flame, color: "red", description: "Seller ready to talk price" },
  { outcome: "Callback", icon: Calendar, color: "blue", description: "Scheduled for later" },
  { outcome: "Voicemail", icon: Phone, color: "purple", description: "Left message, will retry" },
  { outcome: "Not Interested", icon: ThumbsUp, color: "zinc", description: "Archived, may re-engage" },
  { outcome: "DNC", icon: Ban, color: "red", description: "Removed from all lists" },
];

const DAY_SCHEDULE = [
  { time: "8:00 AM", task: "Check dashboard for overnight hot leads", duration: "5 min" },
  { time: "8:15 AM", task: "Call back hot leads from AI calls", duration: "30 min" },
  { time: "9:00 AM", task: "New deal comes in - enter into system", duration: "3 min" },
  { time: "9:05 AM", task: "One-click blast to 47 matched buyers", duration: "10 sec" },
  { time: "10:00 AM", task: "Check response inbox - 12 replies, 3 hot", duration: "5 min" },
  { time: "10:30 AM", task: "Send contracts to interested buyers", duration: "10 min" },
  { time: "2:00 PM", task: "EMD received, deal assigned!", duration: "Done" },
];

function AnimatedArrow({ color = "indigo" }: { color?: string }) {
  return (
    <div className="flex justify-center py-3 relative">
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className={`w-px h-6 bg-gradient-to-b from-${color}-500/50 to-${color}-500/20`}
          animate={{ scaleY: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" as const }}
        />
        <motion.div
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" as const }}
        >
          <ChevronDown className={`size-5 text-${color}-500/40`} />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function HowItWorksPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className="pt-32 pb-16 px-4 relative overflow-hidden">
        <Particles className="absolute inset-0 z-0" quantity={50} color="#8b5cf6" size={1.5} speed={0.3} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.15),transparent_50%)]" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30 mb-4">
              <PlayCircle className="size-3.5 mr-1" />
              Step-by-Step Guide
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            How{" "}
            <GradientText gradient="from-indigo-400 via-violet-400 to-cyan-400" animate>
              DispoFlow
            </GradientText>{" "}
            Works
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-zinc-400 max-w-3xl mx-auto mb-8"
          >
            From finding motivated sellers to collecting assignment fees.
            See the complete wholesaling workflow automated end-to-end.
          </motion.p>

          {/* Quick Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {PLATFORM_BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="p-4 rounded-xl bg-white/[0.02] border border-zinc-800"
              >
                <benefit.icon className="size-6 text-violet-400 mx-auto mb-2" />
                <p className="text-sm font-medium">{benefit.title}</p>
                <p className="text-xs text-zinc-500 mt-1">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Setup Process */}
      <section className="py-16 px-4 border-t border-zinc-800">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30 mb-4">
              Getting Started
            </Badge>
            <h2 className="text-3xl font-bold mb-4">
              Live in{" "}
              <GradientText gradient="from-indigo-400 to-cyan-400" animate>
                24-48 Hours
              </GradientText>
            </h2>
            <p className="text-zinc-500">We build your entire system. You just use the dashboard.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SETUP_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <TiltCard tiltAmount={6}>
                  <div className={`p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-${step.color}-500/30 transition-all h-full`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`size-12 rounded-xl bg-${step.color}-500/20 flex items-center justify-center`}>
                        <step.icon className={`size-6 text-${step.color}-400`} />
                      </div>
                      <Badge className="bg-zinc-800 text-zinc-400 border-0">Step {step.step}</Badge>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-zinc-500 mb-3">{step.description}</p>
                    <Badge className={`bg-${step.color}-500/20 text-${step.color}-400 border-${step.color}-500/30`}>
                      {step.duration}
                    </Badge>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll indicator */}
      <div className="flex justify-center pb-8">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-zinc-500"
        >
          <span className="text-sm mb-2">See the full workflow</span>
          <ArrowDown className="size-5" />
        </motion.div>
      </div>

      {/* Workflow Steps */}
      <section className="py-16 px-4 bg-gradient-to-b from-zinc-950 to-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30 mb-4">
              Complete Workflow
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              From Lead to{" "}
              <GradientText gradient="from-indigo-400 via-violet-400 to-cyan-400" animate>
                Close
              </GradientText>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Every step of the wholesaling process, automated and connected.
            </p>
          </div>

          {WORKFLOW_STEPS.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mb-16 last:mb-0"
            >
              {/* Step Header */}
              <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`size-20 rounded-3xl bg-${step.color}-500/20 border border-${step.color}-500/30 flex items-center justify-center shrink-0`}
                  >
                    <step.icon className={`size-10 text-${step.color}-400`} />
                  </motion.div>
                  <div className="md:hidden">
                    <Badge className="bg-zinc-800 text-zinc-400 border-0 mb-1">Step {step.step}</Badge>
                    <h2 className="text-2xl font-bold">{step.title}</h2>
                    <p className="text-zinc-500">{step.subtitle}</p>
                  </div>
                </div>
                <div className="flex-1 hidden md:block">
                  <Badge className="bg-zinc-800 text-zinc-400 border-0 mb-2">Step {step.step}</Badge>
                  <h2 className="text-3xl font-bold mb-2">{step.title}</h2>
                  <p className={`text-lg text-${step.color}-400 mb-2`}>{step.subtitle}</p>
                  <p className="text-zinc-400 max-w-2xl">{step.description}</p>
                </div>
              </div>

              {/* Mobile description */}
              <p className="text-zinc-400 mb-6 md:hidden">{step.description}</p>

              {/* Step Details Grid */}
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                {step.details.map((detail, i) => (
                  <motion.div
                    key={detail.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <TiltCard tiltAmount={5}>
                      <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors h-full">
                        <detail.icon className={`size-6 text-${step.color}-400 mb-3`} />
                        <h4 className="font-semibold mb-1">{detail.title}</h4>
                        <p className="text-sm text-zinc-500">{detail.desc}</p>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>

              {/* Step Stats */}
              <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                {step.stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="text-center"
                  >
                    <p className={`text-3xl font-bold text-${step.color}-400`}>{stat.value}</p>
                    <p className="text-sm text-zinc-500">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Arrow connector (except last) */}
              {index < WORKFLOW_STEPS.length - 1 && (
                <AnimatedArrow color={step.color} />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Call Handling Deep Dive */}
      <section className="py-20 px-4 border-t border-zinc-800">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 mb-4">
              <PhoneCall className="size-3.5 mr-1" />
              AI Voice Agent
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Inbound & Outbound{" "}
              <GradientText gradient="from-purple-400 to-pink-400" animate>
                Call Handling
              </GradientText>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Our AI voice agent handles both sides of the phone - making calls to leads
              and answering callbacks - 24 hours a day, 7 days a week.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Outbound */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <GlowCard glowColor="rgba(168, 85, 247, 0.3)">
                <div className="p-8 rounded-2xl bg-zinc-900/50 border border-purple-500/20 h-full">
                  <div className="size-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6">
                    <Phone className="size-7 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Outbound Calling</h3>
                  <p className="text-zinc-400 mb-6">
                    AI calls your seller leads automatically. Natural voice, handles objections,
                    books appointments, and leaves voicemails.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "500+ calls per day capacity",
                      "6-call sequence over 17 days",
                      "6 unique voicemail scripts",
                      "IVR navigation & gatekeeper bypass",
                      "Smart timezone scheduling",
                      "Live transfer for hot leads",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-purple-400 shrink-0" />
                        <span className="text-zinc-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowCard>
            </motion.div>

            {/* Inbound */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <GlowCard glowColor="rgba(236, 72, 153, 0.3)">
                <div className="p-8 rounded-2xl bg-zinc-900/50 border border-pink-500/20 h-full">
                  <div className="size-14 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-6">
                    <Headphones className="size-7 text-pink-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Inbound Reception</h3>
                  <p className="text-zinc-400 mb-6">
                    Never miss a callback. AI answers instantly, qualifies the lead,
                    answers questions, and transfers hot leads to you live.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "24/7 instant answer",
                      "Lead qualification questions",
                      "FAQ & objection handling",
                      "Appointment scheduling",
                      "Hot lead live transfer",
                      "Full call recording & transcript",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-pink-400 shrink-0" />
                        <span className="text-zinc-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowCard>
            </motion.div>
          </div>

          {/* Call Outcomes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlowCard glowColor="rgba(139, 92, 246, 0.3)">
              <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Workflow className="size-5 text-violet-400" />
                  Call Outcomes & Routing
                </h3>
                <div className="grid sm:grid-cols-5 gap-3">
                  {CALL_OUTCOMES.map((o) => (
                    <motion.div
                      key={o.outcome}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="p-4 rounded-xl bg-zinc-800/50 border border-zinc-700 text-center cursor-default"
                    >
                      <o.icon className={`size-6 mx-auto mb-2 text-${o.color}-400`} />
                      <p className="text-sm font-medium mb-1">{o.outcome}</p>
                      <p className="text-xs text-zinc-500">{o.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </section>

      {/* Day in the Life */}
      <section className="py-16 px-4 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-4">
              <Clock className="size-3.5 mr-1" />
              Real Results
            </Badge>
            <h2 className="text-3xl font-bold mb-4">
              A Day in Your Life{" "}
              <GradientText gradient="from-green-400 to-emerald-400" animate>
                with DispoFlow
              </GradientText>
            </h2>
            <p className="text-zinc-400">What your workflow looks like when everything is automated</p>
          </motion.div>

          <div className="space-y-4">
            {DAY_SCHEDULE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <Badge className="bg-zinc-800 text-zinc-400 border-0 font-mono shrink-0 w-20 justify-center">
                  {item.time}
                </Badge>
                <span className="flex-1">{item.task}</span>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 shrink-0">
                  {item.duration}
                </Badge>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-lg font-medium text-green-400">
              Total active work: ~1 hour | Deals closed: 1
            </p>
            <p className="text-sm text-zinc-400 mt-1">
              The system handles the other 4+ hours you used to spend manually.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-zinc-900/30 to-zinc-950">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 mb-4">
              <CheckCircle2 className="size-3.5 mr-1" />
              Complete Automation
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Complete Wholesaling{" "}
              <GradientText gradient="from-indigo-400 to-cyan-400" animate>
                Operating System
              </GradientText>
            </h2>
            <p className="text-zinc-400 text-lg mb-8 max-w-2xl mx-auto">
              From lead scraping to collecting assignment fees, DispoFlow handles every step.
              No more juggling 10 different tools. No more manual follow-ups.
              Just deals closing faster than ever.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {[
                "Lead Scraping",
                "Skip Tracing",
                "SMS Campaigns",
                "AI Outbound Calls",
                "AI Inbound Reception",
                "Response Handling",
                "Deal Distribution",
                "Contract Generation",
                "Analytics",
              ].map((item) => (
                <Badge key={item} className="bg-zinc-800 text-zinc-300 border-zinc-700 px-4 py-2">
                  <Check className="size-3.5 mr-2 text-cyan-400" />
                  {item}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-10 rounded-3xl bg-gradient-to-br from-violet-500/10 via-indigo-500/10 to-cyan-500/10 border border-violet-500/30 text-center overflow-hidden"
          >
            <BorderBeam size={300} duration={10} colorFrom="#8b5cf6" colorTo="#06b6d4" />

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Automate Your Wholesaling?
            </h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
              Book a demo and see the complete workflow in action.
              We'll show you exactly how DispoFlow can transform your business.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/smooth4600/30min" target="_blank" rel="noopener noreferrer">
                <ShinyButton className="px-8 py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600">
                  <span className="flex items-center gap-2">
                    Book a Demo
                    <ArrowRight className="size-5" />
                  </span>
                </ShinyButton>
              </a>
              <Link
                href="/features"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-xl border border-zinc-700 hover:bg-zinc-800/50 transition-all"
              >
                Explore Features
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
