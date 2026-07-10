"use client";

import { useState } from "react";
import {
  HelpCircle,
  Book,
  MessageCircle,
  Mail,
  Phone,
  Video,
  ChevronDown,
  ExternalLink,
  Search,
  FileText,
  Zap,
  Users,
  Send,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const QUICK_LINKS = [
  { label: "Getting Started Guide", icon: Book, href: "#" },
  { label: "Video Tutorials", icon: Video, href: "#" },
  { label: "API Documentation", icon: FileText, href: "#" },
  { label: "Contact Support", icon: MessageCircle, href: "#" },
];

const FAQ_ITEMS = [
  {
    category: "Leads",
    icon: Search,
    questions: [
      { q: "How do I import leads?", a: "Go to Leads > Import List. Upload a CSV file with columns for address, owner name, phone, and email. We'll auto-match the columns." },
      { q: "What's the skip trace hit rate?", a: "Our skip tracing achieves 95%+ hit rate by combining data from multiple providers. You'll get phone, email, and mailing addresses." },
      { q: "How does list stacking work?", a: "Upload multiple lists (tax delinquent, pre-foreclosure, etc.) and we find properties that appear on multiple lists - these have higher motivation scores." },
    ],
  },
  {
    category: "SMS Campaigns",
    icon: Send,
    questions: [
      { q: "What's the 6-sequence campaign?", a: "Our proven sequence sends messages on Day 1, 3, 5, 8, 12, and 17. It auto-stops when someone replies. This cadence maximizes responses without annoying sellers." },
      { q: "How do I customize messages?", a: "Go to Campaigns > New Campaign. You can edit each of the 6 messages, use merge tags like {{first_name}}, and A/B test variants." },
      { q: "What happens when someone replies?", a: "The sequence stops immediately, AI categorizes the response (Hot Lead, Question, Not Interested, etc.), and you get notified for hot leads." },
    ],
  },
  {
    category: "AI Calls",
    icon: Phone,
    questions: [
      { q: "How does AI calling work?", a: "Our AI voice agent makes outbound calls to your leads using a natural human-like voice. It handles objections, answers questions, and books appointments." },
      { q: "What about inbound calls?", a: "When sellers call back, AI answers instantly 24/7, qualifies them, and transfers hot leads to you live. You never miss a callback." },
      { q: "Can I customize the AI script?", a: "Yes. Contact support to adjust the conversation flow, objection handling, and qualification questions to match your style." },
    ],
  },
  {
    category: "Distribution",
    icon: Users,
    questions: [
      { q: "How do I blast to buyers?", a: "Enter your deal details, click 'Blast to Buyers', and we'll send personalized SMS to all buyers whose criteria match. Takes 2 seconds." },
      { q: "How does buyer matching work?", a: "Each buyer has a profile with buy criteria (areas, price range, property types). When you blast a deal, we automatically match and prioritize." },
      { q: "Can I import my buyer list?", a: "Yes. Go to Buyers > Import. Upload a CSV with buyer info. We help you set up buy criteria during onboarding." },
    ],
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (key: string) => {
    const newOpen = new Set(openItems);
    if (newOpen.has(key)) {
      newOpen.delete(key);
    } else {
      newOpen.add(key);
    }
    setOpenItems(newOpen);
  };

  const filteredFAQ = FAQ_ITEMS.map((category) => ({
    ...category,
    questions: category.questions.filter(
      (q) =>
        searchQuery === "" ||
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((c) => c.questions.length > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Help Center</h1>
        <p className="text-zinc-400 text-sm">Find answers and get support</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
        <Input
          placeholder="Search help articles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500"
        />
      </div>

      {/* Quick Links */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {QUICK_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="flex items-center gap-3 p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:border-indigo-500/30 hover:bg-zinc-800/50 transition-colors"
          >
            <div className="size-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
              <link.icon className="size-5 text-indigo-400" />
            </div>
            <div className="flex-1">
              <p className="text-white font-medium">{link.label}</p>
            </div>
            <ExternalLink className="size-4 text-zinc-500" />
          </a>
        ))}
      </div>

      {/* Contact Support */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-white text-lg">Need Help?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-zinc-800/50 rounded-lg">
              <Mail className="size-5 text-indigo-400" />
              <div>
                <p className="text-sm text-zinc-400">Email</p>
                <p className="text-white">support@dispoflow.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-zinc-800/50 rounded-lg">
              <MessageCircle className="size-5 text-green-400" />
              <div>
                <p className="text-sm text-zinc-400">Slack</p>
                <p className="text-white">Priority Support</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-zinc-800/50 rounded-lg">
              <Phone className="size-5 text-cyan-400" />
              <div>
                <p className="text-sm text-zinc-400">Phone</p>
                <p className="text-white">(330) 555-0199</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white">Frequently Asked Questions</h2>

        {filteredFAQ.map((category) => (
          <Card key={category.category} className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-base flex items-center gap-2">
                <category.icon className="size-5 text-indigo-400" />
                {category.category}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {category.questions.map((item, i) => {
                const key = `${category.category}-${i}`;
                const isOpen = openItems.has(key);
                return (
                  <div key={i} className="border-b border-zinc-800 last:border-0">
                    <button
                      onClick={() => toggleItem(key)}
                      className="w-full flex items-center justify-between py-3 text-left"
                    >
                      <span className="text-white font-medium pr-4">{item.q}</span>
                      <ChevronDown
                        className={`size-4 text-zinc-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-3 text-zinc-400 text-sm">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Still Need Help */}
      <div className="p-6 bg-indigo-500/10 border border-indigo-500/30 rounded-lg text-center">
        <HelpCircle className="size-10 text-indigo-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white mb-2">Still have questions?</h3>
        <p className="text-zinc-400 mb-4">Our team is here to help you succeed.</p>
        <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
          <MessageCircle className="size-4 mr-2" />
          Contact Support
        </Button>
      </div>
    </div>
  );
}
