"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Search,
  MessageSquare,
  Bot,
  Phone,
  Send,
  DollarSign,
  Users,
  Zap,
  Shield,
  Sparkles,
  PhoneCall,
  Clock,
  CreditCard,
  Settings,
  Workflow,
  Target,
  Calendar,
  Headphones,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import {
  GlowCard,
  GradientText,
  BorderBeam,
  Particles,
  ShinyButton,
} from "@/components/motion";

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions", icon: HelpCircle },
  { id: "general", label: "General", icon: Sparkles },
  { id: "lead-scraping", label: "Lead Scraping", icon: Search },
  { id: "sms-outreach", label: "SMS Outreach", icon: MessageSquare },
  { id: "ai-calls", label: "AI Calling", icon: PhoneCall },
  { id: "distribution", label: "Distribution", icon: Send },
  { id: "pricing", label: "Pricing & Plans", icon: CreditCard },
  { id: "setup", label: "Setup & Support", icon: Settings },
];

const FAQS: FAQ[] = [
  // General
  {
    category: "general",
    question: "What is DispoFlow?",
    answer: "DispoFlow is an all-in-one wholesaling platform that automates your entire business - from finding motivated sellers to distributing deals to buyers. It includes lead scraping, skip tracing, SMS outreach, AI voice calling (inbound & outbound), response handling, deal distribution, and analytics. Everything you need in one platform.",
  },
  {
    category: "general",
    question: "Who is DispoFlow for?",
    answer: "DispoFlow is built specifically for real estate wholesalers who want to automate their acquisition and disposition processes. Whether you're doing 1 deal a month or 50, DispoFlow scales with you. It's especially powerful for wholesalers who are tired of juggling multiple tools and want everything in one place.",
  },
  {
    category: "general",
    question: "How is DispoFlow different from other wholesaling tools?",
    answer: "Most tools do one thing - skip tracing, or CRM, or SMS, or calling. DispoFlow does everything. More importantly, everything is connected. When a lead replies, AI categorizes it. When you get a deal, one click blasts to matched buyers. When a buyer responds, AI sorts by interest. The whole workflow is automated end-to-end.",
  },
  {
    category: "general",
    question: "Do I need technical skills to use DispoFlow?",
    answer: "No technical skills required. We build your entire system during onboarding. You just use the dashboard. It's designed to be as simple as: enter a deal, click blast, track responses. We handle all the automation behind the scenes.",
  },

  // Lead Scraping
  {
    category: "lead-scraping",
    question: "What lead sources does DispoFlow connect to?",
    answer: "DispoFlow integrates with PropStream, BatchLeads, and other major list providers. You can also import lists from any source via CSV. Our skip tracing pulls from 5+ data providers for maximum hit rate, and we can auto-import code violation lists from many municipalities.",
  },
  {
    category: "lead-scraping",
    question: "What's the skip trace hit rate?",
    answer: "Our skip tracing achieves a 95%+ hit rate by fusing data from multiple providers. You get phone numbers, email addresses, and mailing addresses for property owners. We deduplicate and validate data to ensure you're reaching real contacts.",
  },
  {
    category: "lead-scraping",
    question: "What is list stacking and how does it work?",
    answer: "List stacking finds properties that appear on multiple distress lists - like tax delinquent AND pre-foreclosure AND high equity. Properties on multiple lists have higher motivation scores (1-10). This helps you prioritize leads most likely to sell.",
  },
  {
    category: "lead-scraping",
    question: "How does Driving for Dollars work in DispoFlow?",
    answer: "Our mobile scanner lets you log properties while you drive. GPS tracks your route, you snap photos and add notes, and the system auto-skip traces addresses on the go. AI scores each property for distress indicators. You can log 500+ properties per day.",
  },
  {
    category: "lead-scraping",
    question: "Can I import code violations automatically?",
    answer: "Yes! We integrate with municipality violation databases in many markets. Properties with open code violations are auto-imported and flagged as high-motivation. These leads often have 40% higher response rates.",
  },

  // SMS Outreach
  {
    category: "sms-outreach",
    question: "How does the SMS campaign system work?",
    answer: "You upload your lead list, and DispoFlow runs a proven 6-touch SMS sequence over 17 days (Day 1, 3, 5, 8, 12, 17). Messages are sent at optimal times based on timezone and past response data. When a seller replies, the sequence auto-stops. AI categorizes every response.",
  },
  {
    category: "sms-outreach",
    question: "What kind of response rates can I expect?",
    answer: "Our clients typically see 25%+ response rates with the 6-touch sequence. The exact rate depends on list quality and market, but our sequences are battle-tested across thousands of campaigns. A/B testing helps you optimize over time.",
  },
  {
    category: "sms-outreach",
    question: "Is the SMS system TCPA compliant?",
    answer: "Absolutely. We take compliance seriously. DNC management is automatic - when someone texts STOP, they're removed instantly. We maintain full audit trails and support 10DLC registration for business texting. You also control message content and sending times.",
  },
  {
    category: "sms-outreach",
    question: "Can I customize the SMS messages?",
    answer: "Yes. While we provide proven templates, you can customize every message. A/B test different variants automatically - the system tracks which messages get better response rates and helps you optimize. You can also create market-specific or property-type-specific campaigns.",
  },

  // AI Calling
  {
    category: "ai-calls",
    question: "How does AI outbound calling work?",
    answer: "Our AI voice agent makes calls to your seller leads automatically. It uses natural, human-like voice to have conversations, handle objections (trained on 13+ common objections), and book appointments. Hot leads can be transferred to you live. The AI follows a 6-call sequence over 17 days if needed.",
  },
  {
    category: "ai-calls",
    question: "What about inbound call handling?",
    answer: "When sellers call back, our AI answers instantly - 24/7. It qualifies the lead with your questions, answers common FAQs, handles objections, and can book appointments on your calendar. Hot leads are transferred to you live. You never miss a callback.",
  },
  {
    category: "ai-calls",
    question: "How many calls can the AI make per day?",
    answer: "The system can handle 500+ calls per day. Calls are made during optimal business hours based on the lead's timezone. The AI respects do-not-call windows and business hour restrictions automatically.",
  },
  {
    category: "ai-calls",
    question: "What happens if the AI reaches voicemail?",
    answer: "The AI detects voicemail and leaves a custom message. We have 6 different voicemail scripts that rotate through the sequence - so each touchpoint sounds fresh. You can also use ringless voicemail drops to reach even more leads.",
  },
  {
    category: "ai-calls",
    question: "Can the AI navigate phone trees and gatekeepers?",
    answer: "Yes! Our IVR navigation feature handles phone trees automatically. The AI can record its name when prompted, press digits to navigate menus, and work past gatekeepers to reach decision makers. This is especially useful for calling businesses or offices.",
  },
  {
    category: "ai-calls",
    question: "Do I get recordings and transcripts of AI calls?",
    answer: "Yes. Every call is recorded and transcribed. You can review conversations, see exactly what was discussed, and understand why the AI categorized each lead the way it did. This is great for training and quality assurance.",
  },

  // Distribution
  {
    category: "distribution",
    question: "How does deal distribution work?",
    answer: "When you get a property under contract, enter it into DispoFlow with the details (address, price, ARV, photos). The system AI-matches to buyers based on their criteria - areas, price range, property type. One click sends personalized SMS to every matched buyer. 50+ buyers can be reached in 2 seconds.",
  },
  {
    category: "distribution",
    question: "How does AI buyer matching work?",
    answer: "Every buyer in your database has a profile: which areas they buy in, price ranges, property types they prefer, and a VIP score based on past activity. When you blast a deal, AI matches it to buyers whose criteria fit. Hot buyers who've closed deals before are prioritized.",
  },
  {
    category: "distribution",
    question: "How does DispoFlow handle buyer responses?",
    answer: "Same AI sorting as seller responses. When buyers reply, AI categorizes: Hot (ready to make offer), Interested, Question, Pass. Hot buyers surface to the top of your inbox. You focus on buyers ready to close.",
  },
  {
    category: "distribution",
    question: "Can I import my existing buyer list?",
    answer: "Yes. During onboarding, we import your entire buyer database from spreadsheets, Podio, REsimpli, or any CRM. We clean up and deduplicate the data, set up buy criteria profiles, and have everything ready to go.",
  },
  {
    category: "distribution",
    question: "How many buyers can I have in the system?",
    answer: "Unlimited buyers on all plans. Whether you have 100 or 10,000 buyers, the system handles it. More buyers means more competition for your deals and faster closings.",
  },

  // Pricing
  {
    category: "pricing",
    question: "How much does DispoFlow cost?",
    answer: "Pricing depends on your volume and needs. We have plans for solo wholesalers doing a few deals per month up to teams doing 50+ deals. Book a demo call and we'll recommend the right plan for your situation. All plans include the core features - differences are in volume and support levels.",
  },
  {
    category: "pricing",
    question: "Is there a setup fee?",
    answer: "Yes, there's a one-time setup fee that covers your complete onboarding: importing buyers, configuring workflows, setting up phone numbers, and training. This ensures your system is built right from day one. The setup fee varies by plan.",
  },
  {
    category: "pricing",
    question: "What's included in the monthly subscription?",
    answer: "Your monthly subscription includes the full platform: dashboard access, SMS sending (included credits vary by plan), AI calling minutes, buyer blasting, analytics, and support. Some plans include more credits, and you can purchase additional credits as needed.",
  },
  {
    category: "pricing",
    question: "Are there per-message or per-minute fees?",
    answer: "Each plan includes a bundle of SMS credits and AI calling minutes. If you exceed your included credits, you can purchase more at competitive rates. We're transparent about pricing - no hidden fees.",
  },
  {
    category: "pricing",
    question: "Do you offer a free trial?",
    answer: "We don't offer self-serve free trials because DispoFlow requires custom setup. However, we do offer a demo where we show you the full system with your use case. For serious prospects, we sometimes offer a pilot program to prove ROI before full commitment.",
  },

  // Setup & Support
  {
    category: "setup",
    question: "How long does setup take?",
    answer: "Most clients are live within 24-48 hours. After your strategy call, you send us your buyer list and we handle everything: importing data, setting up workflows, connecting phone numbers, and configuring the system. Then we do a training call and you're ready to go.",
  },
  {
    category: "setup",
    question: "What do I need to provide for setup?",
    answer: "Just your buyer list (spreadsheet export from wherever you have it) and 30 minutes for the strategy call. We handle everything else. If you have existing lead lists you want to campaign, send those too.",
  },
  {
    category: "setup",
    question: "Do you provide training?",
    answer: "Yes! Every client gets a 45-minute live training session where we walk through your specific dashboard, show you how to use every feature, and answer all your questions. We also provide video tutorials and documentation for reference.",
  },
  {
    category: "setup",
    question: "What kind of support do you offer?",
    answer: "All plans include email support. Higher plans include priority support, dedicated Slack channels, and phone support. We typically respond within a few hours during business hours. We also proactively monitor your account to catch issues before you notice them.",
  },
  {
    category: "setup",
    question: "Can you customize the system for my specific workflow?",
    answer: "Absolutely. Every wholesaler has slightly different processes. During setup, we configure the system to match your workflow - your message templates, your qualification questions, your buyer criteria fields. We build it around how YOU work.",
  },
  {
    category: "setup",
    question: "Do you offer white-label options?",
    answer: "Yes, for teams and dispositions. You can use your own branding, phone numbers, and domain. Buyers see your brand, not DispoFlow. This is great for building your reputation and maintaining professional relationships.",
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: FAQ; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-zinc-800 last:border-0"
    >
      <button
        onClick={onToggle}
        className="w-full py-5 flex items-center justify-between text-left group"
      >
        <span className="font-medium pr-4 group-hover:text-indigo-400 transition-colors">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown className={`size-5 ${isOpen ? "text-indigo-400" : "text-zinc-500"}`} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-zinc-400 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const filteredFAQs = FAQS.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch = searchQuery === "" ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const currentCategory = FAQ_CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className="pt-32 pb-12 px-4 relative overflow-hidden">
        <Particles className="absolute inset-0 z-0" quantity={40} color="#6366f1" size={1.5} speed={0.3} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%)]" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Badge className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30 mb-4">
              <HelpCircle className="size-3.5 mr-1" />
              Help Center
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Frequently Asked{" "}
            <GradientText gradient="from-indigo-400 via-violet-400 to-cyan-400" animate>
              Questions
            </GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8"
          >
            Everything you need to know about DispoFlow and how it can transform your wholesaling business.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative max-w-md mx-auto"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-500" />
            <Input
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500 focus-visible:ring-indigo-500/50 rounded-xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 z-40 bg-zinc-950/95 backdrop-blur-xl border-y border-zinc-800 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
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

      {/* FAQ Content */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Category Header */}
          {currentCategory && (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="size-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                <currentCategory.icon className="size-6 text-indigo-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{currentCategory.label}</h2>
                <p className="text-sm text-zinc-500">
                  {filteredFAQs.length} question{filteredFAQs.length !== 1 ? "s" : ""}
                </p>
              </div>
            </motion.div>
          )}

          {/* FAQ List */}
          <GlowCard glowColor="rgba(99, 102, 241, 0.2)">
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => (
                  <FAQItem
                    key={index}
                    faq={faq}
                    isOpen={openItems.has(index)}
                    onToggle={() => toggleItem(index)}
                  />
                ))
              ) : (
                <div className="py-12 text-center">
                  <HelpCircle className="size-12 text-zinc-700 mx-auto mb-4" />
                  <p className="text-zinc-500">No questions found matching your search.</p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("all");
                    }}
                    className="mt-4 text-indigo-400 hover:text-indigo-300 text-sm"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </GlowCard>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-10 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-cyan-500/10 border border-indigo-500/30 text-center overflow-hidden"
          >
            <BorderBeam size={300} duration={10} colorFrom="#6366f1" colorTo="#06b6d4" />

            <div className="size-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="size-8 text-indigo-400" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
              Can't find what you're looking for? Book a demo call and we'll answer all your questions
              while showing you exactly how DispoFlow works for your business.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/smooth4600/30min" target="_blank" rel="noopener noreferrer">
                <ShinyButton className="px-8 py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600">
                  <span className="flex items-center gap-2">
                    <Calendar className="size-5" />
                    Book a Demo
                  </span>
                </ShinyButton>
              </a>
              <Link
                href="/features"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-xl border border-zinc-700 hover:bg-zinc-800/50 transition-all"
              >
                Explore Features
                <ArrowRight className="ml-2 size-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 px-4 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-center text-xl font-semibold mb-8">Quick Links</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link href="/features" className="group">
              <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/30 transition-all text-center">
                <Sparkles className="size-8 text-indigo-400 mx-auto mb-3" />
                <p className="font-medium group-hover:text-indigo-400 transition-colors">All Features</p>
                <p className="text-sm text-zinc-500">See everything DispoFlow can do</p>
              </div>
            </Link>
            <Link href="/how-it-works" className="group">
              <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-violet-500/30 transition-all text-center">
                <Workflow className="size-8 text-violet-400 mx-auto mb-3" />
                <p className="font-medium group-hover:text-violet-400 transition-colors">How It Works</p>
                <p className="text-sm text-zinc-500">Step-by-step walkthrough</p>
              </div>
            </Link>
            <Link href="/pricing" className="group">
              <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/30 transition-all text-center">
                <CreditCard className="size-8 text-cyan-400 mx-auto mb-3" />
                <p className="font-medium group-hover:text-cyan-400 transition-colors">Pricing</p>
                <p className="text-sm text-zinc-500">Plans that fit your needs</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
