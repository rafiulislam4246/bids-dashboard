"use client";

import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Building2,
  Phone,
  Mail,
  Globe,
  Key,
  Save,
  Check,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-zinc-400 text-sm">Manage your account settings</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-48 flex lg:flex-col gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-indigo-500/20 text-indigo-400"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              <tab.icon className="size-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 space-y-6">
          {activeTab === "profile" && (
            <>
              <Card className="bg-zinc-900/50 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Company Information</CardTitle>
                  <CardDescription>Your business details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-zinc-400 mb-1 block">Company Name</label>
                      <Input
                        defaultValue="CrazyRE Wholesaling"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-zinc-400 mb-1 block">Phone</label>
                      <Input
                        defaultValue="+1 (330) 555-0123"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-zinc-400 mb-1 block">Email</label>
                    <Input
                      defaultValue="jamison@propertyabundanceusa.com"
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-400 mb-1 block">Markets</label>
                    <Input
                      defaultValue="Cleveland, Akron, Columbus, Cincinnati, Toledo"
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900/50 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-white text-lg">SMS Settings</CardTitle>
                  <CardDescription>Configure your outbound messaging</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm text-zinc-400 mb-1 block">Sender Name</label>
                    <Input
                      defaultValue="CrazyRE"
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-zinc-400 mb-1 block">Daily Send Limit</label>
                      <Input
                        defaultValue="500"
                        type="number"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-zinc-400 mb-1 block">Send Window</label>
                      <Input
                        defaultValue="9:00 AM - 8:00 PM"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === "notifications" && (
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-white text-lg">Notification Preferences</CardTitle>
                <CardDescription>Choose how you want to be notified</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: "Hot Lead Alerts", desc: "Get notified when a hot lead responds", enabled: true },
                  { label: "Buyer Responses", desc: "Notifications for buyer interest", enabled: true },
                  { label: "Daily Summary", desc: "End of day activity report", enabled: false },
                  { label: "Campaign Updates", desc: "SMS campaign status changes", enabled: true },
                  { label: "Call Summaries", desc: "AI call outcome notifications", enabled: true },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-zinc-800 last:border-0">
                    <div>
                      <p className="text-white font-medium">{item.label}</p>
                      <p className="text-sm text-zinc-500">{item.desc}</p>
                    </div>
                    <button
                      className={`w-12 h-6 rounded-full transition-colors ${
                        item.enabled ? "bg-indigo-500" : "bg-zinc-700"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          item.enabled ? "translate-x-6" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-white text-lg">Security Settings</CardTitle>
                <CardDescription>Manage your account security</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-zinc-400 mb-1 block">Current Password</label>
                  <Input
                    type="password"
                    placeholder="Enter current password"
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-1 block">New Password</label>
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-1 block">Confirm New Password</label>
                  <Input
                    type="password"
                    placeholder="Confirm new password"
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
                <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
                  <Key className="size-4 mr-2" />
                  Update Password
                </Button>
              </CardContent>
            </Card>
          )}

          {activeTab === "billing" && (
            <>
              <Card className="bg-zinc-900/50 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Current Plan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-lg">
                    <div>
                      <p className="text-lg font-bold text-white">Monthly Plan</p>
                      <p className="text-sm text-zinc-400">All features included</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">$500<span className="text-sm text-zinc-400">/mo</span></p>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900/50 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Usage This Month</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: "SMS Sent", used: 3420, limit: 10000 },
                    { label: "AI Call Minutes", used: 847, limit: 2000 },
                    { label: "Skip Traces", used: 523, limit: 5000 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-zinc-400">{item.label}</span>
                        <span className="text-white">{item.used.toLocaleString()} / {item.limit.toLocaleString()}</span>
                      </div>
                      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 rounded-full"
                          style={{ width: `${(item.used / item.limit) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </>
          )}

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave} className="bg-indigo-500 hover:bg-indigo-600 text-white">
              {saved ? (
                <>
                  <Check className="size-4 mr-2" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="size-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
