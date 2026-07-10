"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Check,
  ArrowRight,
  Star,
  Shield,
  Clock,
  Users,
  MessageSquare,
  BarChart3,
  Zap,
  Calculator,
  TrendingUp,
  DollarSign,
  XCircle,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Target,
  BadgeCheck,
  Send,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import {
  GlowCard,
  BorderBeam,
  NumberTicker,
  GradientText,
  ShinyButton,
  TiltCard,
  MagneticButton,
  FadeIn,
  Particles,
  Spotlight,
} from "@/components/motion";

// ===============================================================================
// DATA
// ===============================================================================

const COMPARISON_DATA = [
  {
    feature: "Time per deal",
    manual: "2+ hours",
    dispoflow: "10 seconds",
    winner: "dispoflow",
  },
  {
    feature: "Buyers reached",
    manual: "5-10",
    dispoflow: "50+",
    winner: "dispoflow",
  },
  {
    feature: "Response tracking",
    manual: "Manual spreadsheets",
    dispoflow: "Automated dashboard",
    winner: "dispoflow",
  },
  {
    feature: "Miss rate",
    manual: "High (30%+)",
    dispoflow: "Zero",
    winner: "dispoflow",
  },
  {
    feature: "Buyer matching",
    manual: "Memory/guesswork",
    dispoflow: "AI-powered criteria",
    winner: "dispoflow",
  },
  {
    feature: "Follow-up",
    manual: "Forget often",
    dispoflow: "Automated sequences",
    winner: "dispoflow",
  },
];

const PRICING_TIERS = [
  {
    id: "monthly",
    name: "Monthly",
    tagline: "Most flexible",
    description: "Full access to all features with monthly billing. Perfect for getting started and scaling as you grow.",
    setupFee: 3000,
    monthlyPrice: 500,
    isLifetime: false,
    popular: true,
    features: [
      "All lead scraping tools",
      "Skip tracing (95%+ hit rate)",
      "Driving for Dollars scanner",
      "List stacking & analysis",
      "6-sequence SMS campaigns",
      "AI outbound calling (500+/day)",
      "AI inbound reception (24/7)",
      "AI response handling",
      "One-click deal distribution",
      "Unlimited buyers database",
      "Full analytics dashboard",
      "Priority support",
    ],
    gradient: "from-indigo-500 via-violet-500 to-purple-500",
    glowColor: "rgba(99, 102, 241, 0.5)",
  },
  {
    id: "lifetime",
    name: "Lifetime",
    tagline: "Best value - Pay once",
    description: "One-time payment for lifetime access. No monthly fees ever. Best for committed wholesalers ready to scale.",
    setupFee: 5000,
    monthlyPrice: 0,
    isLifetime: true,
    popular: false,
    features: [
      "All lead scraping tools",
      "Skip tracing (95%+ hit rate)",
      "Driving for Dollars scanner",
      "List stacking & analysis",
      "6-sequence SMS campaigns",
      "AI outbound calling (500+/day)",
      "AI inbound reception (24/7)",
      "AI response handling",
      "One-click deal distribution",
      "Unlimited buyers database",
      "Full analytics dashboard",
      "Priority support",
      "Lifetime updates included",
      "No monthly fees ever",
    ],
    gradient: "from-emerald-500 via-green-500 to-teal-500",
    glowColor: "rgba(16, 185, 129, 0.5)",
  },
];

const TESTIMONIALS = [
  {
    quote: "I used to spend 3 hours texting buyers for every deal. Now it takes 10 seconds. Closed 4 extra deals in my first month.",
    name: "Marcus Thompson",
    title: "Houston Wholesaler",
    deals: "18 deals/month",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "The AI matching is insane. It knows which buyers will actually close before I do. My response rate went from 5% to 34%.",
    name: "Sarah Kim",
    title: "Cleveland Investments",
    deals: "12 deals/month",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "Stopped losing deals to faster wholesalers. DispoFlow paid for itself on the first deal I saved.",
    name: "David Chen",
    title: "Midwest Flip Masters",
    deals: "8 deals/month",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
];

const FAQ_DATA = [
  {
    q: "What happens if I exceed my SMS limit?",
    a: "We alert you at 80% usage. SMS overage is just $0.02/msg with no service interruption. You can also set hard caps in your dashboard if preferred.",
  },
  {
    q: "How does the 90-day guarantee work?",
    a: "If you distribute at least 5 deals through DispoFlow in your first 90 days and don't see improved response rates, we refund your setup fee in full. No questions asked.",
  },
  {
    q: "Can I import my existing buyer list?",
    a: "Yes! Import via CSV or copy-paste. Our team helps you organize buyers by criteria (buy box, markets, price ranges) during your free setup call.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No contracts. Month-to-month after setup. Cancel anytime with 30 days notice. We keep you because you love the product, not because you're locked in.",
  },
  {
    q: "How long does setup take?",
    a: "Most users are distributing their first deal within 24 hours. We hop on a call, import your buyers, configure your criteria, and you're live.",
  },
  {
    q: "Do you offer team pricing?",
    a: "Growth plan includes 5 seats. Need more? Contact us for custom enterprise pricing with unlimited seats and dedicated support.",
  },
];

// ===============================================================================
// COMPONENTS
// ===============================================================================

function HeroSection() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-16 px-4 sm:px-6 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgba(99, 102, 241, 0.15)" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-indigo-500/15 via-violet-500/10 to-transparent blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-purple-500/10 blur-[80px] rounded-full" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <FadeIn>
          <Badge className="mb-6 bg-indigo-500/20 border-indigo-500/30 text-indigo-400 px-4 py-1.5">
            <Calculator className="size-3.5 mr-1.5" />
            ROI-Driven Pricing
          </Badge>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            <span className="text-white">The math </span>
            <GradientText gradient="from-indigo-400 via-violet-400 to-purple-400" animate>
              makes sense
            </GradientText>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
            Stop losing deals to manual texting. <span className="text-white font-medium">Save 2+ hours per deal</span> and reach
            <span className="text-indigo-400 font-medium"> 10x more buyers</span> with intelligent distribution.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-500">
            {[
              { icon: Shield, text: "90-Day Guarantee" },
              { icon: Clock, text: "Setup in 24 hours" },
              { icon: Zap, text: "No contracts" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800">
                <item.icon className="size-4 text-indigo-400" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function ComparisonSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-violet-500/20 border-violet-500/30 text-violet-400">
            <Target className="size-3.5 mr-1.5" />
            Why Switch?
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">DispoFlow vs Manual Distribution</h2>
          <p className="text-zinc-400">See why wholesalers are switching</p>
        </motion.div>

        <motion.div
          className="rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-900/50 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {/* Scrollable wrapper for mobile */}
          <div className="overflow-x-auto">
            <div className="min-w-[500px]">
              {/* Table header */}
              <div className="grid grid-cols-3 bg-zinc-900 border-b border-zinc-800">
                <div className="p-4 sm:p-5 text-sm font-medium text-zinc-500"></div>
                <div className="p-4 sm:p-5 text-center border-l border-zinc-800">
                  <span className="text-red-400 font-medium text-sm">Manual</span>
                </div>
                <div className="p-4 sm:p-5 text-center border-l border-zinc-800 bg-indigo-500/5">
                  <span className="text-indigo-400 font-bold text-sm">DispoFlow</span>
                </div>
              </div>

              {/* Table rows */}
              {COMPARISON_DATA.map((item, i) => (
                <div
                  key={item.feature}
                  className={`grid grid-cols-3 ${i !== COMPARISON_DATA.length - 1 ? "border-b border-zinc-800/50" : ""}`}
                >
                  <div className="p-4 sm:p-5 text-sm text-white font-medium">{item.feature}</div>
                  <div className="p-4 sm:p-5 text-center text-sm text-zinc-500 border-l border-zinc-800/50">
                    {item.manual}
                  </div>
                  <div className="p-4 sm:p-5 text-center text-sm text-indigo-400 font-medium border-l border-zinc-800/50 bg-indigo-500/5">
                    {item.dispoflow}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Mobile scroll hint */}
          <div className="sm:hidden text-center py-2 text-xs text-zinc-500 border-t border-zinc-800/50">
            Swipe to see more
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ROICalculatorSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [dealsPerMonth, setDealsPerMonth] = useState(10);
  const [avgAssignmentFee, setAvgAssignmentFee] = useState(12000);
  const [selectedPlan, setSelectedPlan] = useState("Monthly");

  // Monthly: $3,000 setup + $500/mo | Lifetime: $5,000 one-time
  const setupFee = selectedPlan === "Monthly" ? 3000 : 5000;
  const monthlyFee = selectedPlan === "Monthly" ? 500 : 0;

  const yearOneCost = setupFee + (monthlyFee * 12);
  const yearTwoCost = monthlyFee * 12; // Lifetime = $0
  const hoursPerDealSaved = 2;
  const totalHoursSaved = dealsPerMonth * hoursPerDealSaved * 12;
  const costPerDeal = (yearOneCost / (dealsPerMonth * 12)).toFixed(2);

  // Conservative: save 1 deal per month that would have been lost
  const dealsSavedPerYear = Math.max(1, Math.floor(dealsPerMonth * 0.1));
  const revenueSaved = dealsSavedPerYear * avgAssignmentFee;
  const netROI = revenueSaved - yearOneCost;
  const roiMultiple = (revenueSaved / yearOneCost).toFixed(1);

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.1),transparent_60%)]" />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-green-500/20 border-green-500/30 text-green-400">
            <Calculator className="size-3.5 mr-1.5" />
            ROI Calculator
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">See Your Real Numbers</h2>
          <p className="text-zinc-400">Adjust the sliders to match your business</p>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50" />

          <div className="relative bg-zinc-900/80 border border-zinc-800 rounded-2xl sm:rounded-3xl p-6 sm:p-10 backdrop-blur-sm">
            <BorderBeam colorFrom="#6366f1" colorTo="#a855f7" duration={15} />

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Inputs */}
              <div className="space-y-6">
                {/* Deals per month */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-zinc-400">Deals per month</label>
                    <span className="text-lg font-bold text-white">{dealsPerMonth} deals</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={dealsPerMonth}
                    onChange={(e) => setDealsPerMonth(Number(e.target.value))}
                    className="w-full h-3 sm:h-2 bg-zinc-800 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-indigo-500 [&::-webkit-slider-thumb]:to-violet-500 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg"
                  />
                  <div className="flex justify-between text-xs text-zinc-600 mt-1">
                    <span>5</span>
                    <span>25</span>
                    <span>50</span>
                  </div>
                </div>

                {/* Average assignment fee */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-zinc-400">Avg assignment fee</label>
                    <span className="text-lg font-bold text-white">${avgAssignmentFee.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="25000"
                    step="1000"
                    value={avgAssignmentFee}
                    onChange={(e) => setAvgAssignmentFee(Number(e.target.value))}
                    className="w-full h-3 sm:h-2 bg-zinc-800 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-indigo-500 [&::-webkit-slider-thumb]:to-violet-500 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg"
                  />
                  <div className="flex justify-between text-xs text-zinc-600 mt-1">
                    <span>$5K</span>
                    <span>$15K</span>
                    <span>$25K</span>
                  </div>
                </div>

                {/* Plan selector */}
                <div>
                  <label className="text-sm text-zinc-400 mb-3 block">Select plan</label>
                  <div className="flex gap-2">
                    {["Monthly", "Lifetime"].map((plan) => (
                      <button
                        key={plan}
                        onClick={() => setSelectedPlan(plan)}
                        className={`flex-1 py-3 px-3 rounded-xl text-sm font-semibold transition-all ${
                          selectedPlan === plan
                            ? plan === "Lifetime"
                              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                              : "bg-gradient-to-r from-indigo-500 to-violet-500 text-white"
                            : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                        }`}
                      >
                        {plan}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 text-xs text-zinc-500">
                    {selectedPlan === "Monthly"
                      ? "$3,000 setup + $500/mo"
                      : "$5,000 one-time (no monthly)"}
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="space-y-4">
                {/* Main stat */}
                <div className="bg-zinc-800/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-zinc-700/50">
                  <div className="text-sm text-zinc-400 mb-1">Year 1 Net ROI</div>
                  <div className={`text-3xl sm:text-4xl font-bold ${netROI >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {netROI >= 0 ? "+" : "-"}${Math.abs(netROI).toLocaleString()}
                  </div>
                  <div className="text-sm text-zinc-500 mt-1">
                    {dealsSavedPerYear} deals saved x ${avgAssignmentFee.toLocaleString()} - ${yearOneCost.toLocaleString()} cost
                  </div>
                </div>

                {/* Secondary stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/50">
                    <div className="flex items-center gap-2 text-zinc-400 text-sm mb-1">
                      <DollarSign className="size-4" />
                      Cost per deal
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-white">${costPerDeal}</div>
                    <div className="text-xs text-zinc-500">vs $0 but hours lost</div>
                  </div>

                  <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/50">
                    <div className="flex items-center gap-2 text-zinc-400 text-sm mb-1">
                      <Clock className="size-4" />
                      Hours saved/year
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-white">{totalHoursSaved}h</div>
                    <div className="text-xs text-zinc-500">{hoursPerDealSaved}h per deal</div>
                  </div>
                </div>

                {/* ROI highlight */}
                <div className={`rounded-xl sm:rounded-2xl p-5 border ${
                  selectedPlan === "Lifetime"
                    ? "bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/20"
                    : "bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border-indigo-500/20"
                }`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className={`text-sm mb-1 ${selectedPlan === "Lifetime" ? "text-emerald-400" : "text-indigo-400"}`}>
                        Save just 1 deal per month...
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-white">
                        <span className="text-green-400">{roiMultiple}x</span> ROI
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-zinc-400">Year 2+ cost</div>
                      <div className={`text-lg font-bold ${selectedPlan === "Lifetime" ? "text-emerald-400" : "text-indigo-400"}`}>
                        {selectedPlan === "Lifetime" ? "$0" : `$${(monthlyFee * 12).toLocaleString()}`}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 text-center text-sm text-zinc-500">
              {selectedPlan === "Lifetime"
                ? "Lifetime access pays for itself in 10 months vs Monthly plan."
                : "Conservative estimate: saving just 10% of deals from being lost to slow distribution."}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-yellow-500/20 border-yellow-500/30 text-yellow-400">
            <Star className="size-3.5 mr-1.5 fill-yellow-400" />
            Real Results
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Wholesalers Say</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            >
              <TiltCard tiltAmount={6}>
                <GlowCard className="h-full" glowColor="rgba(99, 102, 241, 0.3)">
                  <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 h-full">
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="size-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    <p className="text-zinc-300 text-sm mb-6 leading-relaxed">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>

                    <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="size-11 rounded-full object-cover ring-2 ring-indigo-500/30"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="font-semibold text-sm">{testimonial.name}</p>
                          <BadgeCheck className="size-4 text-indigo-400" />
                        </div>
                        <p className="text-xs text-zinc-500">{testimonial.title}</p>
                        <p className="text-xs text-indigo-400 font-medium">{testimonial.deals}</p>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GuaranteeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="relative p-8 sm:p-12 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-purple-500/10 border border-indigo-500/20 text-center overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <BorderBeam colorFrom="#6366f1" colorTo="#a855f7" duration={20} />

          {/* Shield icon */}
          <div className="inline-flex items-center justify-center size-16 sm:size-20 rounded-full bg-indigo-500/20 mb-6">
            <Shield className="size-8 sm:size-10 text-indigo-400" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            90-Day ROI Guarantee
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mb-6 max-w-xl mx-auto">
            Distribute at least <span className="text-indigo-400 font-semibold">5 deals</span> through DispoFlow
            in your first 90 days. If you don&apos;t see improved response rates, we refund your setup fee in full.
          </p>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm text-zinc-400">
            {[
              { icon: CheckCircle2, text: "Zero risk" },
              { icon: CheckCircle2, text: "No contracts" },
              { icon: CheckCircle2, text: "Cancel anytime" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <item.icon className="size-4 text-green-400" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PricingCardsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.1),transparent_60%)]" />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-zinc-400">All features included. Choose your payment style.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 pt-6">
          {PRICING_TIERS.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.15, duration: 0.5 }}
              className="relative overflow-visible"
            >
              {/* Animated border for popular */}
              {tier.popular && (
                <div className="absolute -inset-[2px] bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 rounded-2xl sm:rounded-3xl opacity-100 blur-sm" />
              )}
              {!tier.popular && tier.isLifetime && (
                <div className="absolute -inset-[2px] bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 rounded-2xl sm:rounded-3xl opacity-100 blur-sm" />
              )}

              <GlowCard className="h-full !overflow-visible" glowColor={tier.glowColor}>
                <div
                  className={`relative h-full p-6 sm:p-8 rounded-2xl sm:rounded-3xl border backdrop-blur-sm transition-all duration-300 bg-zinc-900 border-transparent overflow-visible`}
                >
                  {tier.popular && <BorderBeam colorFrom="#6366f1" colorTo="#a855f7" duration={12} />}
                  {tier.isLifetime && <BorderBeam colorFrom="#10b981" colorTo="#14b8a6" duration={12} />}

                  {/* Badge */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <div className={`px-4 py-1.5 rounded-full text-white text-sm font-bold flex items-center gap-1.5 shadow-lg ${
                      tier.popular
                        ? "bg-gradient-to-r from-indigo-500 to-violet-500"
                        : "bg-gradient-to-r from-emerald-500 to-teal-500"
                    }`}>
                      {tier.popular ? (
                        <>
                          <Star className="size-3.5 fill-current" />
                          Most Flexible
                        </>
                      ) : (
                        <>
                          <Sparkles className="size-3.5" />
                          Best Value
                        </>
                      )}
                    </div>
                  </div>

                  {/* Header */}
                  <div className="mb-6 mt-4">
                    <p className={`text-sm font-medium mb-1 ${tier.popular ? "text-indigo-400" : "text-emerald-400"}`}>
                      {tier.tagline}
                    </p>
                    <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                  </div>

                  {/* Pricing */}
                  <div className="mb-6 p-5 rounded-2xl bg-zinc-800/50 border border-zinc-700/50">
                    {/* Setup Fee */}
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-700/50">
                      <span className="text-zinc-400">Setup Fee</span>
                      <span className="text-2xl font-bold text-white">${tier.setupFee.toLocaleString()}</span>
                    </div>

                    {/* Monthly */}
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Monthly</span>
                      {tier.isLifetime ? (
                        <div className="flex items-center gap-2">
                          <span className="text-lg text-zinc-500 line-through">$500</span>
                          <span className="text-2xl font-bold text-emerald-400">$0</span>
                        </div>
                      ) : (
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold text-white">${tier.monthlyPrice}</span>
                          <span className="text-zinc-500">/mo</span>
                        </div>
                      )}
                    </div>

                    {tier.isLifetime && (
                      <div className="mt-3 pt-3 border-t border-zinc-700/50">
                        <p className="text-sm text-emerald-400 font-medium text-center">
                          Pay once, use forever
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-400 mb-6">
                    {tier.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <Check className={`size-5 flex-shrink-0 mt-0.5 ${tier.isLifetime ? "text-emerald-400" : "text-indigo-400"}`} />
                        <span className="text-sm text-zinc-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href="https://calendly.com/smooth4600/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full py-4 rounded-xl font-semibold text-center transition-all ${
                      tier.isLifetime
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:opacity-90"
                        : "bg-gradient-to-r from-indigo-500 to-violet-500 text-white hover:opacity-90"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        {/* Comparison note */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-zinc-900/50 border border-zinc-800">
            <Calculator className="size-4 text-indigo-400" />
            <span className="text-sm text-zinc-400">
              Lifetime pays for itself in <span className="text-white font-medium">10 months</span> vs Monthly
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-zinc-400">Everything you need to know about pricing</p>
        </motion.div>

        <div className="space-y-4">
          {FAQ_DATA.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.5 }}
            >
              <div
                className={`rounded-xl border transition-all cursor-pointer ${
                  openIndex === i
                    ? "bg-gradient-to-br from-indigo-500/10 to-transparent border-indigo-500/30"
                    : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                }`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <div className="p-5 flex items-center justify-between">
                  <h4 className="font-semibold pr-4 text-left text-white">{faq.q}</h4>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="size-5 text-zinc-500 shrink-0" />
                  </motion.div>
                </div>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <p className="text-zinc-400 leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to 10x Your Disposition Speed?
          </h2>
          <p className="text-lg sm:text-xl text-zinc-400 mb-8">
            Book a 15-minute demo. We&apos;ll import your buyers, show you the platform,
            and have you distributing your first deal same-day.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Link
              href="https://calendly.com/smooth4600/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShinyButton className="px-8 py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/25">
                <span className="flex items-center gap-2">
                  Book a Demo
                  <ArrowRight className="size-5" />
                </span>
              </ShinyButton>
            </Link>
          </div>

          <p className="text-sm text-zinc-500">
            15-minute call. Free setup included. No obligation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ===============================================================================
// MAIN PAGE
// ===============================================================================

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white overflow-x-hidden">
      {/* Background particles */}
      <div className="fixed inset-0 pointer-events-none">
        <Particles quantity={50} color="#6366f1" size={1.5} speed={0.3} />
      </div>

      <Navbar activePage="Pricing" />

      <HeroSection />
      <ComparisonSection />
      <ROICalculatorSection />
      <TestimonialsSection />
      <GuaranteeSection />
      <PricingCardsSection />
      <FAQSection />
      <FinalCTASection />

      <Footer />
    </main>
  );
}
