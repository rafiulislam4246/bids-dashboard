"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  User,
  Bell,
  Shield,
  CreditCard,
  Link,
  MessageSquare,
  Save,
  Check,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { GlowCard, BorderBeam } from "@/components/motion";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "integrations", label: "Integrations", icon: Link },
  { id: "sms", label: "SMS Settings", icon: MessageSquare },
  { id: "billing", label: "Billing", icon: CreditCard },
];

// Animation variants for tab content fade-in
const tabContentVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" as const }
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: "easeIn" as const }
  }
};

// Animation variants for notification items
const notificationItemVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.01,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    transition: { duration: 0.2 }
  }
};

// Animation for save button success
const saveButtonVariants = {
  idle: { scale: 1 },
  success: {
    scale: [1, 1.05, 1],
    transition: { duration: 0.3 }
  }
};

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [notifications, setNotifications] = useState([
    { label: "New responses", desc: "When a buyer responds to your deal", enabled: true },
    { label: "Interested buyers", desc: "When a buyer marks interest", enabled: true },
    { label: "Deal updates", desc: "Status changes on your deals", enabled: true },
    { label: "Weekly summary", desc: "Performance report every Monday", enabled: false },
    { label: "Marketing tips", desc: "Tips to improve your outreach", enabled: false },
  ]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleNotification = (index: number) => {
    setNotifications(prev => prev.map((item, i) =>
      i === index ? { ...item, enabled: !item.enabled } : item
    ));
  };

  return (
    <div className="flex min-h-screen bg-[#050508]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Settings" subtitle="Configure your preferences" />
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          <Tabs defaultValue="profile" value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-[#0a0a0f] border border-white/[0.06] p-1 h-auto">
              {TABS.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-pink-600/10 data-[state=active]:text-white px-4 py-2"
                >
                  <tab.icon className="size-4 mr-2" />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <AnimatePresence mode="wait">

            {/* Profile Tab */}
            <TabsContent value="profile" className={activeTab !== "profile" ? "hidden" : ""}>
              <motion.div
                key="profile"
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
              <Card className="bg-[#0a0a0f] border-white/[0.06]">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your account details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-6">
                    <Avatar className="size-20 ring-4 ring-orange-500/30">
                      <AvatarFallback className="bg-gradient-to-br from-orange-500 to-pink-600 text-white text-2xl">
                        JW
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70">
                        Change Photo
                      </Button>
                      <p className="text-xs text-white/40 mt-2">JPG, PNG or GIF. Max 2MB.</p>
                    </div>
                  </div>

                  <Separator className="bg-white/[0.06]" />

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input
                        defaultValue="John Wholesaler"
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Company Name</Label>
                      <Input
                        defaultValue="Cleveland Cash Buyers LLC"
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input
                        type="email"
                        defaultValue="john@clevelandcash.com"
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone</Label>
                      <Input
                        defaultValue="+1 (216) 555-0123"
                        className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Primary Market</Label>
                    <Input
                      defaultValue="Cleveland, OH"
                      className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                    />
                  </div>

                  <motion.div
                    variants={saveButtonVariants}
                    animate={saved ? "success" : "idle"}
                  >
                    <Button
                      className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700"
                      onClick={handleSave}
                    >
                      {saved ? (
                        <>
                          <Check className="size-4 mr-2" />
                          Saved!
                        </>
                      ) : (
                        <>
                          <Save className="size-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
              </motion.div>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className={activeTab !== "notifications" ? "hidden" : ""}>
              <motion.div
                key="notifications"
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
              <Card className="bg-[#0a0a0f] border-white/[0.06]">
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Choose how you want to be notified</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {notifications.map((item, index) => (
                    <motion.div
                      key={item.label}
                      variants={notificationItemVariants}
                      initial="initial"
                      whileHover="hover"
                      className="flex items-center justify-between p-4 rounded-lg bg-white/[0.02] cursor-pointer"
                      onClick={() => toggleNotification(index)}
                    >
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-white/40">{item.desc}</p>
                      </div>
                      <motion.div
                        className={`w-12 h-6 rounded-full p-1 cursor-pointer ${
                          item.enabled ? "bg-orange-500" : "bg-white/20"
                        }`}
                        animate={{ backgroundColor: item.enabled ? "#f97316" : "rgba(255,255,255,0.2)" }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.div
                          className="size-4 rounded-full bg-white"
                          animate={{ x: item.enabled ? 24 : 0 }}
                          transition={{ type: "spring" as const, stiffness: 500, damping: 30 }}
                        />
                      </motion.div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
              </motion.div>
            </TabsContent>

            {/* Integrations Tab */}
            <TabsContent value="integrations" className={activeTab !== "integrations" ? "hidden" : ""}>
              <motion.div
                key="integrations"
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
              <Card className="bg-[#0a0a0f] border-white/[0.06]">
                <CardHeader>
                  <CardTitle>Connected Services</CardTitle>
                  <CardDescription>Manage your integrations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Twilio", desc: "SMS messaging", connected: true, color: "red" },
                    { name: "Close CRM", desc: "Lead management", connected: false, color: "blue" },
                    { name: "Zapier", desc: "Automation", connected: false, color: "orange" },
                  ].map((item) => (
                    <GlowCard
                      key={item.name}
                      className="border border-white/[0.06]"
                      glowColor={item.connected ? "rgba(34, 197, 94, 0.3)" : "rgba(249, 115, 22, 0.3)"}
                    >
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                          <div className={`size-12 rounded-lg bg-${item.color}-500/20 flex items-center justify-center`}>
                            <Link className={`size-6 text-${item.color}-400`} />
                          </div>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-white/40">{item.desc}</p>
                          </div>
                        </div>
                        {item.connected ? (
                          <Badge className="bg-green-500/20 text-green-400 border-0">
                            <Check className="size-3 mr-1" />
                            Connected
                          </Badge>
                        ) : (
                          <Button variant="outline" className="border-white/[0.08] bg-white/[0.02] text-white/70">
                            Connect
                          </Button>
                        )}
                      </div>
                    </GlowCard>
                  ))}
                </CardContent>
              </Card>
              </motion.div>
            </TabsContent>

            {/* SMS Settings Tab */}
            <TabsContent value="sms" className={activeTab !== "sms" ? "hidden" : ""}>
              <motion.div
                key="sms"
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
              <Card className="bg-[#0a0a0f] border-white/[0.06]">
                <CardHeader>
                  <CardTitle>SMS Configuration</CardTitle>
                  <CardDescription>Customize your messaging settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Sender Name</Label>
                    <Input
                      defaultValue="Cleveland Cash Buyers"
                      className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50"
                    />
                    <p className="text-xs text-white/40">This appears as your sender ID</p>
                  </div>

                  <div className="space-y-2">
                    <Label>Default Message Template</Label>
                    <textarea
                      className="w-full h-32 p-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white resize-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
                      defaultValue={`Hey {{buyer_name}}! Got a hot deal for you:

📍 {{address}}
💰 Asking: {{asking_price}}
🏠 {{beds}}bd/{{baths}}ba | {{sqft}} sqft
📊 ARV: {{arv}}

Interested? Reply YES or call me!`}
                    />
                  </div>

                  <motion.div
                    variants={saveButtonVariants}
                    animate={saved ? "success" : "idle"}
                  >
                    <Button
                      className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700"
                      onClick={handleSave}
                    >
                      <Save className="size-4 mr-2" />
                      Save Template
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
              </motion.div>
            </TabsContent>

            {/* Billing Tab */}
            <TabsContent value="billing" className={activeTab !== "billing" ? "hidden" : ""}>
              <motion.div
                key="billing"
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
              <Card className="bg-[#0a0a0f] border-white/[0.06]">
                <CardHeader>
                  <CardTitle>Billing & Plan</CardTitle>
                  <CardDescription>Manage your subscription</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative p-4 rounded-lg bg-gradient-to-r from-orange-500/20 to-pink-600/20 border border-orange-500/30 overflow-hidden">
                    <BorderBeam size={150} duration={8} colorFrom="#f97316" colorTo="#ec4899" />
                    <div className="flex items-center justify-between relative z-10">
                      <div>
                        <Badge className="bg-orange-500 text-white border-0 mb-2">Lifetime Plan</Badge>
                        <p className="text-2xl font-bold">$3,500</p>
                        <p className="text-sm text-white/50">One-time payment - Lifetime access</p>
                      </div>
                      <Shield className="size-12 text-orange-400/50" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Plan Features</h4>
                    {[
                      "Unlimited buyers",
                      "Unlimited deal distributions",
                      "SMS integration",
                      "Analytics dashboard",
                      "Priority support",
                    ].map((feature, index) => (
                      <motion.div
                        key={feature}
                        className="flex items-center gap-2 text-sm text-white/70"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Check className="size-4 text-green-400" />
                        {feature}
                      </motion.div>
                    ))}
                  </div>

                  <Separator className="bg-white/[0.06]" />

                  <div>
                    <h4 className="font-medium mb-3">Payment Method</h4>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/[0.02]">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded bg-white/10 flex items-center justify-center">
                          <CreditCard className="size-5 text-white/50" />
                        </div>
                        <div>
                          <p className="font-medium">•••• •••• •••• 4242</p>
                          <p className="text-xs text-white/40">Expires 12/26</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-white/50">
                        Update
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              </motion.div>
            </TabsContent>
            </AnimatePresence>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
