"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MessageSquare,
  Send,
  X,
  User,
  Home,
  Clock,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Lead {
  id: number;
  name: string;
  company: string;
  deal: string;
  dealCity: string;
  phone: string;
  email?: string;
  avatar: string;
}

interface LeadActionModalProps {
  lead: Lead | null;
  open: boolean;
  onClose: () => void;
  defaultTab?: "sms" | "email" | "call";
}

const SMS_TEMPLATES = [
  { id: 1, name: "Follow-up", text: "Hey {{name}}, just checking in on {{deal}}. Still interested? Let me know!" },
  { id: 2, name: "More Info", text: "Hi {{name}}, here's more info on {{deal}}: ARV $145K, Repairs ~$25K. Ready to make an offer?" },
  { id: 3, name: "Urgent", text: "{{name}}, heads up - got another buyer looking at {{deal}}. Want first shot at it?" },
];

const EMAIL_TEMPLATES = [
  { id: 1, name: "Deal Details", subject: "Details on {{deal}}", body: "Hi {{name}},\n\nHere are the full details on {{deal}}:\n\n- Address: {{deal}}, {{city}}\n- Asking: $85,000\n- ARV: $145,000\n- Repairs: ~$25,000\n- Beds/Baths: 3/2\n- Sqft: 1,450\n\nLet me know if you'd like to schedule a showing!\n\nBest,\nJohn" },
  { id: 2, name: "Follow-up", subject: "Following up on {{deal}}", body: "Hi {{name}},\n\nJust wanted to follow up on {{deal}}. Are you still interested?\n\nThis one's getting a lot of attention, so let me know if you'd like to move forward.\n\nBest,\nJohn" },
];

export function LeadActionModal({ lead, open, onClose, defaultTab = "sms" }: LeadActionModalProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [smsMessage, setSmsMessage] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  if (!lead) return null;

  const applyTemplate = (template: typeof SMS_TEMPLATES[0]) => {
    const text = template.text
      .replace(/{{name}}/g, lead.name.split(" ")[0])
      .replace(/{{deal}}/g, lead.deal);
    setSmsMessage(text);
  };

  const applyEmailTemplate = (template: typeof EMAIL_TEMPLATES[0]) => {
    const subject = template.subject
      .replace(/{{name}}/g, lead.name.split(" ")[0])
      .replace(/{{deal}}/g, lead.deal);
    const body = template.body
      .replace(/{{name}}/g, lead.name.split(" ")[0])
      .replace(/{{deal}}/g, lead.deal)
      .replace(/{{city}}/g, lead.dealCity);
    setEmailSubject(subject);
    setEmailBody(body);
  };

  const handleSend = async () => {
    setSending(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSending(false);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
      setSmsMessage("");
      setEmailSubject("");
      setEmailBody("");
    }, 1500);
  };

  const handleCall = () => {
    // In production, this would initiate a call via Close CRM
    window.open(`tel:${lead.phone}`);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0a0a0f] border-white/[0.08] max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Avatar className="size-10">
              <AvatarFallback className="bg-gradient-to-br from-orange-500 to-pink-600 text-white font-semibold">
                {lead.avatar}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{lead.name}</p>
              <p className="text-sm text-white/50 font-normal">{lead.company}</p>
            </div>
          </DialogTitle>
        </DialogHeader>

        {/* Lead Info */}
        <div className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] text-sm">
          <div className="flex items-center gap-2 text-white/60">
            <Home className="size-4 text-orange-400" />
            <span>{lead.deal}</span>
          </div>
          <span className="text-white/30">•</span>
          <span className="text-white/40">{lead.dealCity}</span>
          <span className="text-white/30">•</span>
          <span className="text-white/40">{lead.phone}</span>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="mt-2">
          <TabsList className="bg-white/[0.04] border border-white/[0.06] w-full">
            <TabsTrigger value="sms" className="flex-1 data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <MessageSquare className="size-4 mr-2" />
              SMS
            </TabsTrigger>
            <TabsTrigger value="email" className="flex-1 data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400">
              <Mail className="size-4 mr-2" />
              Email
            </TabsTrigger>
            <TabsTrigger value="call" className="flex-1 data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400">
              <Phone className="size-4 mr-2" />
              Call
            </TabsTrigger>
          </TabsList>

          {/* SMS Tab */}
          <TabsContent value="sms" className="mt-4 space-y-4">
            <div>
              <Label className="text-white/60 text-xs mb-2 block">Quick Templates</Label>
              <div className="flex flex-wrap gap-2">
                {SMS_TEMPLATES.map((template) => (
                  <Badge
                    key={template.id}
                    variant="outline"
                    className="cursor-pointer bg-white/[0.02] border-white/[0.08] hover:bg-cyan-500/10 hover:border-cyan-500/30 hover:text-cyan-400 transition-colors"
                    onClick={() => applyTemplate(template)}
                  >
                    {template.name}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-white/60 text-xs mb-2 block">Message</Label>
              <textarea
                value={smsMessage}
                onChange={(e) => setSmsMessage(e.target.value)}
                placeholder="Type your message..."
                className="w-full h-32 p-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white resize-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent outline-none"
              />
              <p className="text-xs text-white/30 mt-1">{smsMessage.length}/160 characters</p>
            </div>
            <Button
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              onClick={handleSend}
              disabled={!smsMessage || sending}
            >
              {sending ? "Sending..." : sent ? "Sent!" : (
                <>
                  <Send className="size-4 mr-2" />
                  Send SMS
                </>
              )}
            </Button>
          </TabsContent>

          {/* Email Tab */}
          <TabsContent value="email" className="mt-4 space-y-4">
            <div>
              <Label className="text-white/60 text-xs mb-2 block">Templates</Label>
              <div className="flex flex-wrap gap-2">
                {EMAIL_TEMPLATES.map((template) => (
                  <Badge
                    key={template.id}
                    variant="outline"
                    className="cursor-pointer bg-white/[0.02] border-white/[0.08] hover:bg-purple-500/10 hover:border-purple-500/30 hover:text-purple-400 transition-colors"
                    onClick={() => applyEmailTemplate(template)}
                  >
                    {template.name}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-white/60 text-xs mb-2 block">Subject</Label>
              <Input
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                placeholder="Email subject..."
                className="bg-white/[0.04] border-white/[0.08]"
              />
            </div>
            <div>
              <Label className="text-white/60 text-xs mb-2 block">Body</Label>
              <textarea
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                placeholder="Type your email..."
                className="w-full h-40 p-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white resize-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent outline-none"
              />
            </div>
            <Button
              className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
              onClick={handleSend}
              disabled={!emailSubject || !emailBody || sending}
            >
              {sending ? "Sending..." : sent ? "Sent!" : (
                <>
                  <Send className="size-4 mr-2" />
                  Send Email
                </>
              )}
            </Button>
          </TabsContent>

          {/* Call Tab */}
          <TabsContent value="call" className="mt-4 space-y-4">
            <div className="text-center py-6">
              <div className="size-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <Phone className="size-10 text-green-400" />
              </div>
              <p className="text-lg font-semibold">{lead.phone}</p>
              <p className="text-sm text-white/50 mt-1">{lead.name} • {lead.company}</p>
            </div>
            <Button
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 h-12"
              onClick={handleCall}
            >
              <Phone className="size-5 mr-2" />
              Call Now
            </Button>
            <p className="text-xs text-white/30 text-center">
              This will open your phone app to make the call
            </p>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
