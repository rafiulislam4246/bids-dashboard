"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Book,
  MessageCircle,
  Video,
  Mail,
  ChevronRight,
  Search,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { TiltCard, GlowCard } from "@/components/motion";

const QUICK_LINKS = [
  {
    title: "Getting Started",
    desc: "Learn the basics of DispoFlow",
    icon: Book,
    color: "orange",
  },
  {
    title: "Video Tutorials",
    desc: "Watch step-by-step guides",
    icon: Video,
    color: "purple",
  },
  {
    title: "Live Chat",
    desc: "Talk to our support team",
    icon: MessageCircle,
    color: "cyan",
  },
  {
    title: "Email Support",
    desc: "Get help via email",
    icon: Mail,
    color: "green",
  },
];

const FAQ = [
  {
    q: "How do I add a new deal?",
    a: "Click the 'Add Deal' button in the top right corner or go to the Deals page. Fill in the property details and click 'Add Deal' to save.",
  },
  {
    q: "How does buyer matching work?",
    a: "DispoFlow automatically matches buyers based on their saved criteria: location (ZIP codes), price range, and property types. When you send a deal, only buyers who match those criteria receive the message.",
  },
  {
    q: "How do I import my buyer list?",
    a: "Go to the Buyers page and click 'Import'. Upload a CSV file with columns for Name, Phone, and Email. You can also add optional fields like Price Range and Areas.",
  },
  {
    q: "What is a buyer score?",
    a: "The buyer score (0-100) indicates how engaged a buyer is. It's calculated based on response rate, deals closed, and activity level. VIP buyers typically score 90+.",
  },
  {
    q: "How do I connect my Twilio account?",
    a: "Go to Settings > Integrations > Twilio. Enter your Account SID and Auth Token from your Twilio dashboard. We'll verify the connection automatically.",
  },
  {
    q: "Can I customize the SMS message?",
    a: "Yes! Go to Settings > SMS Settings. You can edit the default template and use variables like {{buyer_name}}, {{address}}, and {{asking_price}}.",
  },
];

// Animation variants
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

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

const faqContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.4,
    },
  },
};

const faqItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 20,
    },
  },
};

const contactCardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
      delay: 0.6,
    },
  },
};

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Help Center" subtitle="Get support and learn" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {/* Search with scale hover effect */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" as const }}
            className="max-w-2xl mx-auto mb-8"
          >
            <motion.div
              className="relative"
              animate={{
                scale: isSearchFocused ? 1.02 : 1,
              }}
              transition={{ type: "spring" as const, stiffness: 300, damping: 25 }}
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-white/30" />
              <Input
                placeholder="Search for help..."
                className="pl-12 h-14 text-lg bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50 rounded-xl transition-shadow duration-300"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
            </motion.div>
          </motion.div>

          {/* Quick Links with TiltCard effect and staggered entrance */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {QUICK_LINKS.map((link, idx) => (
              <motion.div key={link.title} variants={itemVariants}>
                <TiltCard tiltAmount={8}>
                  <Card className="bg-[#0a0a0f] border-white/[0.06] card-hover cursor-pointer h-full">
                    <CardContent className="p-5">
                      <div className={`size-12 rounded-xl bg-${link.color}-500/20 flex items-center justify-center mb-4`}>
                        <link.icon className={`size-6 text-${link.color}-400`} />
                      </div>
                      <p className="font-semibold">{link.title}</p>
                      <p className="text-sm text-white/40 mt-1">{link.desc}</p>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>

          {/* FAQ with staggered fade-in and smooth accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-[#0a0a0f] border-white/[0.06]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="size-5 text-orange-400" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <motion.div
                  className="divide-y divide-white/[0.06]"
                  variants={faqContainerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {FAQ.map((item, idx) => (
                    <motion.div
                      key={idx}
                      variants={faqItemVariants}
                      className="overflow-hidden"
                    >
                      <motion.button
                        className="flex items-center justify-between w-full p-4 cursor-pointer hover:bg-white/[0.02] text-left"
                        onClick={() => toggleFaq(idx)}
                        whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                        whileTap={{ scale: 0.995 }}
                      >
                        <span className="font-medium">{item.q}</span>
                        <motion.div
                          animate={{ rotate: openFaq === idx ? 90 : 0 }}
                          transition={{ duration: 0.2, ease: "easeInOut" as const }}
                        >
                          <ChevronRight className="size-5 text-white/40" />
                        </motion.div>
                      </motion.button>
                      <AnimatePresence initial={false}>
                        {openFaq === idx && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                              opacity: { duration: 0.2, delay: openFaq === idx ? 0.1 : 0 },
                            }}
                          >
                            <div className="px-4 pb-4 text-white/60 leading-relaxed">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact cards with GlowCard effect */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={contactCardVariants}>
              <GlowCard glowColor="rgba(249, 115, 22, 0.4)">
                <Card className="bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20 border-0">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">Need more help?</h3>
                    <p className="text-white/50 mb-4">
                      Our support team is available Monday-Friday, 9am-6pm EST.
                    </p>
                    <Button className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700">
                      <MessageCircle className="size-4 mr-2" />
                      Start Live Chat
                    </Button>
                  </CardContent>
                </Card>
              </GlowCard>
            </motion.div>
            <motion.div variants={contactCardVariants}>
              <GlowCard glowColor="rgba(168, 85, 247, 0.4)">
                <Card className="bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20 border-0">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">Documentation</h3>
                    <p className="text-white/50 mb-4">
                      Detailed guides and API documentation for advanced users.
                    </p>
                    <Button variant="outline" className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10">
                      View Docs
                      <ExternalLink className="size-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </GlowCard>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
