"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Check,
  Zap,
  Users,
  Home,
  Send,
  MessageSquare,
  BarChart3,
  Phone,
  FileText,
  DollarSign,
  Headphones,
  Target,
  Clock,
  TrendingUp,
  Sparkles,
  Shield,
  Rocket,
  Globe,
  Bot,
  Calendar,
  Mail,
  Megaphone,
  Search,
  Calculator,
  Map,
  Database,
  Workflow,
  Layers,
  Settings,
  CheckCircle2,
  Play,
  Brain,
  PhoneCall,
  MapPin,
  Building,
  FileSearch,
  ListFilter,
  UserPlus,
  Reply,
  Timer,
  Inbox,
  PieChart,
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

const FEATURE_CATEGORIES = [
  {
    id: "scraping",
    label: "Lead Scraping",
    icon: Search,
    description: "Find motivated sellers automatically",
  },
  {
    id: "outreach",
    label: "SMS Outreach",
    icon: MessageSquare,
    description: "6-sequence automated campaigns",
  },
  {
    id: "ai-calls",
    label: "AI Call Handling",
    icon: PhoneCall,
    description: "Inbound & outbound AI voice agents",
  },
  {
    id: "ai-response",
    label: "AI Response",
    icon: Bot,
    description: "Auto-handle seller replies",
  },
  {
    id: "distribution",
    label: "Deal Distribution",
    icon: Send,
    description: "Blast deals to buyers instantly",
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    description: "Track everything in real-time",
  },
];

const ALL_FEATURES = [
  // Lead Scraping Features
  {
    category: "scraping",
    title: "Skip Tracing Engine",
    description: "Find owner phone numbers, emails, and mailing addresses instantly. Batch process entire lists with 95%+ hit rate. Integrates with 5+ data providers for maximum coverage.",
    icon: Search,
    highlights: ["95%+ hit rate", "Batch processing", "Phone + email + mail", "Multi-provider fusion"],
    stats: { value: "0.03", label: "per record" },
  },
  {
    category: "scraping",
    title: "Driving for Dollars Scanner",
    description: "AI-powered property scanning while you drive. Snap photos, log addresses, auto-skip trace on the go. Route optimization built in.",
    icon: Map,
    highlights: ["GPS route tracking", "Photo + notes logging", "Auto skip trace", "Distress scoring"],
    stats: { value: "500+", label: "properties/day" },
  },
  {
    category: "scraping",
    title: "List Stacking & Analysis",
    description: "Stack multiple lead lists (tax delinquent, pre-foreclosure, vacant, high equity) and find properties that appear on multiple distress indicators.",
    icon: Layers,
    highlights: ["Multi-list stacking", "Distress score 1-10", "Auto-deduplication", "Priority ranking"],
    stats: { value: "3x", label: "higher conversion" },
  },
  {
    category: "scraping",
    title: "Property Data Enrichment",
    description: "Pull complete property data: owner info, equity, mortgage balance, tax status, comparable sales. Everything you need before making contact.",
    icon: Database,
    highlights: ["Equity calculation", "Tax lien detection", "Mortgage payoff", "Auto comps"],
    stats: { value: "50+", label: "data points" },
  },
  {
    category: "scraping",
    title: "Code Violation Finder",
    description: "Automatically find properties with open code violations in your target markets. High-motivation sellers ready to sell fast.",
    icon: FileSearch,
    highlights: ["Open violation alerts", "Municipality integration", "Motivation scoring", "Auto-import"],
    stats: { value: "40%", label: "higher response" },
  },
  // SMS Outreach Features
  {
    category: "outreach",
    title: "6-Sequence SMS Campaigns",
    description: "Automated 6-touch sequence over 17 days. Day 1, 3, 5, 8, 12, 17 cadence proven to maximize response without annoying sellers.",
    icon: MessageSquare,
    highlights: ["6-touch sequence", "Smart timing", "A/B message testing", "Auto-stop on reply"],
    stats: { value: "25%+", label: "response rate" },
  },
  {
    category: "outreach",
    title: "AI Voice Calling",
    description: "Retell AI makes calls to seller leads 24/7. Natural conversations, objection handling, appointment setting. You only talk to motivated sellers.",
    icon: Headphones,
    highlights: ["24/7 AI calling", "Natural voice", "Objection handling", "Calendar booking"],
    stats: { value: "500", label: "calls/day" },
  },
  {
    category: "outreach",
    title: "Ringless Voicemail Drops",
    description: "Drop voicemails directly to seller phones without ringing. Get your message heard without interrupting their day.",
    icon: Phone,
    highlights: ["Direct voicemail", "No ring", "Bulk sending", "Delivery tracking"],
    stats: { value: "10K+", label: "drops/hour" },
  },
  {
    category: "outreach",
    title: "Email Drip Sequences",
    description: "Automated email campaigns that complement your SMS. Professional templates, tracking, and follow-up automation.",
    icon: Mail,
    highlights: ["Multi-channel", "Open tracking", "Click tracking", "Auto follow-up"],
    stats: { value: "35%", label: "open rate" },
  },
  {
    category: "outreach",
    title: "Smart Send Timing",
    description: "AI determines optimal send times based on timezone, day of week, and historical response data. Maximize every message.",
    icon: Timer,
    highlights: ["Timezone aware", "Best-time AI", "Day optimization", "Response learning"],
    stats: { value: "40%", label: "better timing" },
  },
  // AI Call Handling Features
  {
    category: "ai-calls",
    title: "AI Outbound Caller",
    description: "AI voice agent makes outbound calls to seller leads 24/7. Natural conversations, handles objections, books appointments. You only talk to motivated sellers.",
    icon: PhoneCall,
    highlights: ["24/7 AI calling", "Natural human voice", "Objection handling", "6-call sequence"],
    stats: { value: "500", label: "calls/day" },
  },
  {
    category: "ai-calls",
    title: "AI Inbound Reception",
    description: "Never miss a seller callback. AI answers inbound calls instantly, qualifies leads, answers questions, and transfers hot leads to you live.",
    icon: Headphones,
    highlights: ["Instant answer", "Lead qualification", "Live transfer", "24/7 availability"],
    stats: { value: "0", label: "missed calls" },
  },
  {
    category: "ai-calls",
    title: "Voicemail Detection & Drop",
    description: "AI detects voicemails and leaves custom messages. Different scripts for first touch vs follow-ups. Ringless VM drops available too.",
    icon: Phone,
    highlights: ["VM detection", "Custom scripts", "Ringless drops", "Bulk sending"],
    stats: { value: "6", label: "VM scripts" },
  },
  {
    category: "ai-calls",
    title: "Smart Call Scheduling",
    description: "AI calls at optimal times based on timezone, day of week, and past answer patterns. Respects business hours and do-not-call windows.",
    icon: Calendar,
    highlights: ["Timezone aware", "Best-time calling", "Business hours", "DNC compliant"],
    stats: { value: "40%", label: "better connect" },
  },
  {
    category: "ai-calls",
    title: "Call-to-Close Tracking",
    description: "Track every call from dial to deal. See call duration, outcomes, follow-up status, and conversion rates. Know your cost per acquisition.",
    icon: Activity,
    highlights: ["Call analytics", "Outcome tracking", "ROI metrics", "Conversion funnel"],
    stats: { value: "100%", label: "visibility" },
  },
  {
    category: "ai-calls",
    title: "IVR Navigation",
    description: "AI handles phone trees and gatekeepers. Records names when prompted, presses digits to navigate menus, gets to decision makers automatically.",
    icon: Settings,
    highlights: ["Menu navigation", "Name recording", "Gatekeeper bypass", "Auto-routing"],
    stats: { value: "90%", label: "reach rate" },
  },
  // AI Response Features
  {
    category: "ai-response",
    title: "AI Reply Detection",
    description: "AI reads every seller response and categorizes instantly: Hot Lead, Interested, Question, Not Interested, DNC. Hot leads go to top of queue.",
    icon: Brain,
    highlights: ["5 response types", "Instant sorting", "Priority queue", "Learning AI"],
    stats: { value: "99%", label: "accuracy" },
  },
  {
    category: "ai-response",
    title: "Auto-Response System",
    description: "AI responds to common questions automatically. Price inquiries, timeline questions, basic objections - handled 24/7 without you.",
    icon: Reply,
    highlights: ["24/7 responses", "Question handling", "Objection scripts", "Human handoff"],
    stats: { value: "80%", label: "auto-handled" },
  },
  {
    category: "ai-response",
    title: "Conversation Threading",
    description: "All seller conversations in one place. Full history, sentiment tracking, and follow-up reminders. Never lose context.",
    icon: Inbox,
    highlights: ["Unified inbox", "Full history", "Sentiment analysis", "Follow-up alerts"],
    stats: { value: "1", label: "inbox for all" },
  },
  {
    category: "ai-response",
    title: "Hot Lead Alerts",
    description: "Instant push notifications when a hot lead replies. Email, SMS, Slack - get notified however you want, wherever you are.",
    icon: Zap,
    highlights: ["Push notifications", "Multi-channel", "Instant alerts", "Custom rules"],
    stats: { value: "<30s", label: "notification" },
  },
  {
    category: "ai-response",
    title: "DNC Compliance",
    description: "Automatic DNC list management. When sellers text STOP, they're removed instantly. Full compliance with TCPA regulations.",
    icon: Shield,
    highlights: ["Auto DNC removal", "TCPA compliant", "Audit trail", "List hygiene"],
    stats: { value: "100%", label: "compliant" },
  },
  // Distribution Features
  {
    category: "distribution",
    title: "Buyer Database Management",
    description: "Store unlimited buyers with full profiles: buy criteria, areas, price ranges, property types. Auto-tag VIP buyers based on close history.",
    icon: Users,
    highlights: ["Unlimited buyers", "Buy box criteria", "VIP tagging", "Close tracking"],
    stats: { value: "10K+", label: "buyers" },
  },
  {
    category: "distribution",
    title: "One-Click Deal Blast",
    description: "AI matches your deal to buyers whose criteria fit. One click sends personalized SMS to every match. 50+ buyers in 2 seconds.",
    icon: Send,
    highlights: ["AI matching", "One-click blast", "Personalization", "Instant delivery"],
    stats: { value: "2s", label: "to 50+ buyers" },
  },
  {
    category: "distribution",
    title: "Buyer Response AI",
    description: "Same AI sorting for buyer responses. Hot buyers surface to top. Know who's ready to make offers before you call.",
    icon: Target,
    highlights: ["Response sorting", "Hot lead priority", "Offer intent", "Close prediction"],
    stats: { value: "3x", label: "faster closes" },
  },
  {
    category: "distribution",
    title: "Deal Calculator",
    description: "Built-in MAO calculator with 70% rule, repair estimates, and profit projections. Share with buyers in one click.",
    icon: Calculator,
    highlights: ["MAO calculator", "70% rule", "Profit analysis", "Shareable"],
    stats: { value: "60s", label: "to calculate" },
  },
  {
    category: "distribution",
    title: "Contract Generator",
    description: "Generate purchase agreements and assignment contracts instantly. Auto-fill from deal data. DocuSign integration for e-signatures.",
    icon: FileText,
    highlights: ["Auto-fill contracts", "Assignment docs", "DocuSign", "E-signatures"],
    stats: { value: "5min", label: "to contract" },
  },
  // Analytics Features
  {
    category: "analytics",
    title: "Pipeline Dashboard",
    description: "See every deal at every stage. Seller leads, offers out, contracts signed, closes pending. Know exactly where your money is.",
    icon: PieChart,
    highlights: ["Visual pipeline", "Stage tracking", "Money forecast", "Bottleneck alerts"],
    stats: { value: "$", label: "in pipeline" },
  },
  {
    category: "analytics",
    title: "Marketing ROI Tracking",
    description: "Track cost per lead and cost per deal by marketing channel. Know exactly what's working and cut what isn't.",
    icon: TrendingUp,
    highlights: ["Cost per lead", "Cost per deal", "Channel attribution", "ROI by source"],
    stats: { value: "5x", label: "ROI clarity" },
  },
  {
    category: "analytics",
    title: "Response Analytics",
    description: "Deep dive into response rates by message type, send time, and lead source. Optimize every variable.",
    icon: Activity,
    highlights: ["Response rates", "A/B results", "Time analysis", "Source comparison"],
    stats: { value: "100+", label: "metrics" },
  },
  {
    category: "analytics",
    title: "Team Performance",
    description: "Track VA and team member performance. Calls made, leads touched, deals closed. Leaderboards and accountability.",
    icon: Users,
    highlights: ["Individual metrics", "Leaderboards", "Activity tracking", "Goal setting"],
    stats: { value: "10x", label: "visibility" },
  },
];

const PLATFORM_STATS = [
  { value: 26, suffix: "", label: "Automated Workflows", icon: Workflow },
  { value: 95, suffix: "%", label: "Skip Trace Hit Rate", icon: Search },
  { value: 500, suffix: "+", label: "AI Calls Per Day", icon: PhoneCall },
  { value: 2, suffix: "s", label: "Blast to 50+ Buyers", icon: Zap },
];

export default function FeaturesPage() {
  const [activeCategory, setActiveCategory] = useState("scraping");
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const filteredFeatures = ALL_FEATURES.filter(f => f.category === activeCategory);
  const currentCategory = FEATURE_CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className="pt-32 pb-16 px-4 relative overflow-hidden">
        <Particles className="absolute inset-0 z-0" quantity={60} color="#6366f1" size={1.5} speed={0.3} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%)]" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Badge className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30 mb-4">
              <Sparkles className="size-3.5 mr-1" />
              All-in-One Platform
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Everything a Wholesaler Needs.{" "}
            <br />
            <GradientText gradient="from-indigo-400 via-violet-400 to-cyan-400" animate>
              One Platform.
            </GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-zinc-400 max-w-3xl mx-auto mb-10"
          >
            Scrape leads. Run SMS campaigns. Handle responses with AI. Blast deals to buyers.
            Close faster than ever. DispoFlow is the complete wholesaling operating system.
          </motion.p>

          {/* Platform Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {PLATFORM_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="p-4 rounded-xl bg-white/[0.02] border border-zinc-800"
              >
                <stat.icon className="size-6 text-indigo-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">
                  <NumberTicker value={stat.value} suffix={stat.suffix} delay={0.5 + i * 0.1} />
                </div>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 z-40 bg-zinc-950/95 backdrop-blur-xl border-y border-zinc-800 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {FEATURE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25"
                      : "bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-800"
                  }`}
                >
                  <cat.icon className="size-4" />
                  <span>{cat.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Description */}
      <section className="py-8 px-4 bg-gradient-to-b from-zinc-950 to-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            {currentCategory && (
              <>
                <div className="size-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                  <currentCategory.icon className="size-7 text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{currentCategory.label}</h2>
                  <p className="text-zinc-500">{currentCategory.description}</p>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {filteredFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <TiltCard tiltAmount={6}>
                  <GlowCard glowColor="rgba(99, 102, 241, 0.3)" className="h-full">
                    <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/30 transition-all h-full">
                      <div className="flex items-start justify-between mb-4">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="size-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center"
                        >
                          <feature.icon className="size-6 text-indigo-400" />
                        </motion.div>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-indigo-400">{feature.stats.value}</span>
                          <p className="text-xs text-zinc-500">{feature.stats.label}</p>
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-zinc-500 text-sm mb-4">{feature.description}</p>

                      <div className="grid grid-cols-2 gap-2">
                        {feature.highlights.map((h) => (
                          <div key={h} className="flex items-center gap-2 text-xs text-zinc-400">
                            <CheckCircle2 className="size-3 text-indigo-400 shrink-0" />
                            {h}
                          </div>
                        ))}
                      </div>
                    </div>
                  </GlowCard>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Full Workflow Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-zinc-900/50 to-zinc-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30 mb-4">
              Complete Workflow
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              From Lead to Close.{" "}
              <GradientText gradient="from-indigo-400 to-cyan-400" animate>
                All Automated.
              </GradientText>
            </h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">
              See how DispoFlow connects every step of your wholesaling business into one seamless flow.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-500 hidden md:block" />

            <div className="space-y-8">
              {[
                { step: 1, title: "Find Motivated Sellers", desc: "Skip trace, D4D, list stacking - build your lead pipeline", icon: Search, color: "indigo" },
                { step: 2, title: "Run SMS Campaigns", desc: "6-sequence outreach gets sellers responding", icon: MessageSquare, color: "violet" },
                { step: 3, title: "AI Handles Replies", desc: "Hot leads surface to top, common questions auto-answered", icon: Bot, color: "purple" },
                { step: 4, title: "Lock Up Deals", desc: "Make offers, sign contracts, get properties under contract", icon: FileText, color: "pink" },
                { step: 5, title: "Blast to Buyers", desc: "One click reaches 50+ matched buyers in seconds", icon: Send, color: "cyan" },
                { step: 6, title: "Close & Collect", desc: "Track responses, assign contracts, collect assignment fees", icon: DollarSign, color: "green" },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 relative"
                >
                  <div className={`size-16 rounded-2xl bg-${item.color}-500/20 border border-${item.color}-500/30 flex items-center justify-center shrink-0 z-10 bg-zinc-950`}>
                    <item.icon className={`size-7 text-${item.color}-400`} />
                  </div>
                  <div className="flex-1 p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-zinc-800 text-zinc-400 border-0">Step {item.step}</Badge>
                    </div>
                    <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                    <p className="text-zinc-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-10 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-cyan-500/10 border border-indigo-500/30 text-center overflow-hidden"
          >
            <BorderBeam size={300} duration={10} colorFrom="#6366f1" colorTo="#06b6d4" />

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Run Your Business on DispoFlow?
            </h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
              Book a demo and see how the complete wholesaling platform can transform your business.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/smooth4600/30min" target="_blank" rel="noopener noreferrer">
                <ShinyButton className="px-8 py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600">
                  <span className="flex items-center gap-2">
                    Book a Demo
                    <ArrowRight className="size-5" />
                  </span>
                </ShinyButton>
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-xl border border-zinc-700 hover:bg-zinc-800/50 transition-all"
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
