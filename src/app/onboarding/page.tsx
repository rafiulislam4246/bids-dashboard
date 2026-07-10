"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  DollarSign,
  Home,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GlowCard, Spotlight, BorderBeam } from "@/components/motion";

const STEPS = [
  { id: 1, title: "Business Info", icon: Building2 },
  { id: 2, title: "Market Settings", icon: MapPin },
  { id: 3, title: "Buyer List", icon: FileSpreadsheet },
  { id: 4, title: "Complete", icon: Sparkles },
];

const STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
];

const PROPERTY_TYPES = ["SFR", "Duplex", "Triplex", "Quad", "Multi-Family", "Townhouse", "Condo", "Land"];

const PRICE_RANGES = [
  { label: "Under $50K", min: 0, max: 50000 },
  { label: "$50K - $100K", min: 50000, max: 100000 },
  { label: "$100K - $150K", min: 100000, max: 150000 },
  { label: "$150K - $200K", min: 150000, max: 200000 },
  { label: "$200K - $300K", min: 200000, max: 300000 },
  { label: "$300K+", min: 300000, max: 1000000 },
];

// Animation variants
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const celebrationVariants = {
  initial: { scale: 0.8, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 200,
      damping: 15,
    },
  },
};

const glowPulse = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(34, 197, 94, 0.3), 0 0 40px rgba(34, 197, 94, 0.1)",
      "0 0 40px rgba(34, 197, 94, 0.5), 0 0 80px rgba(34, 197, 94, 0.2)",
      "0 0 20px rgba(34, 197, 94, 0.3), 0 0 40px rgba(34, 197, 94, 0.1)",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    // Business Info
    businessName: "",
    ownerName: "",
    email: "",
    phone: "",

    // Market Settings
    primaryCity: "",
    primaryState: "OH",
    additionalAreas: "",
    priceRanges: [] as string[],
    propertyTypes: [] as string[],

    // Buyer List
    buyerCount: 0,
    fileUploaded: false,
  });

  const updateForm = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: "priceRanges" | "propertyTypes", value: string) => {
    setFormData(prev => {
      const arr = prev[field];
      if (arr.includes(value)) {
        return { ...prev, [field]: arr.filter(v => v !== value) };
      } else {
        return { ...prev, [field]: [...arr, value] };
      }
    });
  };

  const handleFileUpload = () => {
    setUploading(true);
    // Simulate file upload
    setTimeout(() => {
      setUploading(false);
      setUploadedFile("buyers_list.csv");
      updateForm("buyerCount", 156);
      updateForm("fileUploaded", true);
    }, 2000);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.businessName && formData.ownerName && formData.email && formData.phone;
      case 2:
        return formData.primaryCity && formData.primaryState;
      case 3:
        return true; // Optional
      case 4:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setDirection(1);
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setDirection(-1);
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    console.log("Submitting:", formData);
    // TODO: Send to API
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen bg-[#050508] flex relative overflow-hidden">
      {/* Spotlight Background Effect */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="rgba(249, 115, 22, 0.15)"
      />
      <Spotlight
        className="-top-40 right-0 md:right-60 md:-top-20"
        fill="rgba(236, 72, 153, 0.1)"
      />

      {/* Left Side - Progress */}
      <div className="w-80 bg-[#0a0a0f]/80 backdrop-blur-xl border-r border-white/[0.06] p-8 flex flex-col relative z-10">
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="size-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring" as const, stiffness: 300 }}
          >
            <Zap className="size-6 text-white" />
          </motion.div>
          <div>
            <span className="font-bold text-xl tracking-tight">DispoFlow</span>
            <p className="text-xs text-white/40">Setup Wizard</p>
          </div>
        </motion.div>

        <div className="space-y-2">
          {STEPS.map((s, idx) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{
                x: 4,
                transition: { duration: 0.2 }
              }}
              className={`relative flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer ${
                step === s.id
                  ? "bg-gradient-to-r from-orange-500/20 to-pink-600/10 border border-orange-500/30"
                  : step > s.id
                  ? "bg-green-500/10 border border-green-500/20"
                  : "bg-white/[0.02] hover:bg-white/[0.04]"
              }`}
            >
              {/* Animated progress line */}
              {step === s.id && (
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 to-pink-600 rounded-l-xl"
                  layoutId="activeStepIndicator"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ type: "spring" as const, stiffness: 300, damping: 30 }}
                />
              )}
              {step > s.id && (
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 rounded-l-xl"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}

              <motion.div
                className={`size-10 rounded-lg flex items-center justify-center ${
                  step === s.id
                    ? "bg-gradient-to-br from-orange-500 to-pink-600"
                    : step > s.id
                    ? "bg-green-500"
                    : "bg-white/10"
                }`}
                animate={step === s.id ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5, repeat: step === s.id ? Infinity : 0, repeatDelay: 2 }}
              >
                {step > s.id ? (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring" as const, stiffness: 300 }}
                  >
                    <CheckCircle2 className="size-5 text-white" />
                  </motion.div>
                ) : (
                  <s.icon className={`size-5 ${step === s.id ? "text-white" : "text-white/50"}`} />
                )}
              </motion.div>
              <div>
                <p className={`font-medium ${step >= s.id ? "text-white" : "text-white/50"}`}>
                  {s.title}
                </p>
                <p className="text-xs text-white/30">Step {s.id} of 4</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-auto pt-8 border-t border-white/[0.06]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-white/40">Need help?</p>
          <motion.p
            className="text-sm text-orange-400 mt-1 cursor-pointer"
            whileHover={{ x: 4 }}
          >
            Contact Support
          </motion.p>
        </motion.div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 p-8 overflow-auto relative z-10">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            {/* Step 1: Business Info */}
            {step === 1 && (
              <motion.div
                key="step1"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" as const }}
                className="space-y-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h1 className="text-2xl font-bold">Business Information</h1>
                  <p className="text-white/50 mt-1">Tell us about your wholesaling business</p>
                </motion.div>

                <Card className="bg-[#0a0a0f]/80 backdrop-blur-sm border-white/[0.06]">
                  <CardContent className="p-6">
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      animate="show"
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-2 gap-6">
                        <motion.div variants={staggerItem} className="space-y-2">
                          <Label className="flex items-center gap-2">
                            <Building2 className="size-4 text-orange-400" />
                            Business Name
                          </Label>
                          <Input
                            placeholder="Cleveland Cash Buyers LLC"
                            value={formData.businessName}
                            onChange={(e) => updateForm("businessName", e.target.value)}
                            className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50 h-12"
                          />
                        </motion.div>
                        <motion.div variants={staggerItem} className="space-y-2">
                          <Label className="flex items-center gap-2">
                            <User className="size-4 text-orange-400" />
                            Your Name
                          </Label>
                          <Input
                            placeholder="John Smith"
                            value={formData.ownerName}
                            onChange={(e) => updateForm("ownerName", e.target.value)}
                            className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50 h-12"
                          />
                        </motion.div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <motion.div variants={staggerItem} className="space-y-2">
                          <Label className="flex items-center gap-2">
                            <Mail className="size-4 text-orange-400" />
                            Email Address
                          </Label>
                          <Input
                            type="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => updateForm("email", e.target.value)}
                            className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50 h-12"
                          />
                        </motion.div>
                        <motion.div variants={staggerItem} className="space-y-2">
                          <Label className="flex items-center gap-2">
                            <Phone className="size-4 text-orange-400" />
                            Phone Number
                          </Label>
                          <Input
                            type="tel"
                            placeholder="+1 (216) 555-0123"
                            value={formData.phone}
                            onChange={(e) => updateForm("phone", e.target.value)}
                            className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50 h-12"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 2: Market Settings */}
            {step === 2 && (
              <motion.div
                key="step2"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" as const }}
                className="space-y-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h1 className="text-2xl font-bold">Market Settings</h1>
                  <p className="text-white/50 mt-1">Configure your target markets and preferences</p>
                </motion.div>

                <Card className="bg-[#0a0a0f]/80 backdrop-blur-sm border-white/[0.06]">
                  <CardContent className="p-6">
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      animate="show"
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-2 gap-6">
                        <motion.div variants={staggerItem} className="space-y-2">
                          <Label>Primary City</Label>
                          <Input
                            placeholder="Cleveland"
                            value={formData.primaryCity}
                            onChange={(e) => updateForm("primaryCity", e.target.value)}
                            className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50 h-12"
                          />
                        </motion.div>
                        <motion.div variants={staggerItem} className="space-y-2">
                          <Label>State</Label>
                          <Select
                            value={formData.primaryState}
                            onValueChange={(v) => updateForm("primaryState", v || "OH")}
                          >
                            <SelectTrigger className="bg-white/[0.04] border-white/[0.08] h-12">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0a0a0f] border-white/[0.08]">
                              {STATES.map((state) => (
                                <SelectItem key={state} value={state}>
                                  {state}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </motion.div>
                      </div>

                      <motion.div variants={staggerItem} className="space-y-2">
                        <Label>Additional Areas (Optional)</Label>
                        <Input
                          placeholder="Parma, Lakewood, Euclid (comma separated)"
                          value={formData.additionalAreas}
                          onChange={(e) => updateForm("additionalAreas", e.target.value)}
                          className="bg-white/[0.04] border-white/[0.08] focus-visible:ring-orange-500/50 h-12"
                        />
                      </motion.div>

                      <motion.div variants={staggerItem} className="space-y-3">
                        <Label className="flex items-center gap-2">
                          <DollarSign className="size-4 text-orange-400" />
                          Price Ranges You Work With
                        </Label>
                        <div className="flex flex-wrap gap-2">
                          {PRICE_RANGES.map((range, idx) => (
                            <motion.div
                              key={range.label}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 + idx * 0.05 }}
                            >
                              <Badge
                                variant="outline"
                                className={`cursor-pointer px-4 py-2 text-sm transition-all ${
                                  formData.priceRanges.includes(range.label)
                                    ? "bg-orange-500/20 text-orange-400 border-orange-500/50"
                                    : "bg-white/[0.04] text-white/60 border-white/[0.08] hover:border-white/20"
                                }`}
                                onClick={() => toggleArrayItem("priceRanges", range.label)}
                              >
                                {range.label}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>

                      <motion.div variants={staggerItem} className="space-y-3">
                        <Label className="flex items-center gap-2">
                          <Home className="size-4 text-orange-400" />
                          Property Types
                        </Label>
                        <div className="flex flex-wrap gap-2">
                          {PROPERTY_TYPES.map((type, idx) => (
                            <motion.div
                              key={type}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.4 + idx * 0.05 }}
                            >
                              <Badge
                                variant="outline"
                                className={`cursor-pointer px-4 py-2 text-sm transition-all ${
                                  formData.propertyTypes.includes(type)
                                    ? "bg-purple-500/20 text-purple-400 border-purple-500/50"
                                    : "bg-white/[0.04] text-white/60 border-white/[0.08] hover:border-white/20"
                                }`}
                                onClick={() => toggleArrayItem("propertyTypes", type)}
                              >
                                {type}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 3: Buyer List */}
            {step === 3 && (
              <motion.div
                key="step3"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" as const }}
                className="space-y-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h1 className="text-2xl font-bold">Import Buyer List</h1>
                  <p className="text-white/50 mt-1">Upload your existing buyers or skip for now</p>
                </motion.div>

                <Card className="bg-[#0a0a0f]/80 backdrop-blur-sm border-white/[0.06]">
                  <CardContent className="p-6">
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      animate="show"
                      className="space-y-6"
                    >
                      <motion.div variants={staggerItem}>
                        {!uploadedFile ? (
                          <motion.div
                            className="border-2 border-dashed border-white/[0.08] rounded-xl p-12 text-center hover:border-orange-500/30 transition-colors cursor-pointer"
                            onClick={handleFileUpload}
                            whileHover={{ scale: 1.01, borderColor: "rgba(249, 115, 22, 0.3)" }}
                            whileTap={{ scale: 0.99 }}
                          >
                            {uploading ? (
                              <div className="space-y-4">
                                <motion.div
                                  className="size-16 rounded-2xl bg-orange-500/20 flex items-center justify-center mx-auto"
                                  animate={{ scale: [1, 1.1, 1] }}
                                  transition={{ duration: 1, repeat: Infinity }}
                                >
                                  <Upload className="size-8 text-orange-400" />
                                </motion.div>
                                <p className="text-white/70">Uploading...</p>
                              </div>
                            ) : (
                              <>
                                <motion.div
                                  className="size-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mx-auto mb-4"
                                  whileHover={{ rotate: 5, scale: 1.05 }}
                                >
                                  <Upload className="size-8 text-white/40" />
                                </motion.div>
                                <p className="font-medium text-lg">Drop your buyer list here</p>
                                <p className="text-white/40 mt-1">or click to browse</p>
                                <p className="text-xs text-white/30 mt-4">
                                  Supports CSV, Excel (.xlsx) - Max 10MB
                                </p>
                              </>
                            )}
                          </motion.div>
                        ) : (
                          <motion.div
                            className="border border-green-500/30 bg-green-500/10 rounded-xl p-6"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring" as const, stiffness: 200 }}
                          >
                            <div className="flex items-center gap-4">
                              <motion.div
                                className="size-12 rounded-lg bg-green-500/20 flex items-center justify-center"
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring" as const, stiffness: 300, delay: 0.2 }}
                              >
                                <CheckCircle2 className="size-6 text-green-400" />
                              </motion.div>
                              <div className="flex-1">
                                <p className="font-medium text-green-400">File Uploaded Successfully!</p>
                                <p className="text-sm text-white/50">{uploadedFile}</p>
                              </div>
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring" as const, delay: 0.3 }}
                              >
                                <Badge className="bg-green-500/20 text-green-400 border-0 text-lg px-4 py-2">
                                  {formData.buyerCount} Buyers
                                </Badge>
                              </motion.div>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>

                      <motion.div variants={staggerItem} className="bg-white/[0.02] rounded-lg p-4">
                        <p className="font-medium mb-2">Required Columns:</p>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2 text-white/60">
                            <CheckCircle2 className="size-4 text-green-400" />
                            Name
                          </div>
                          <div className="flex items-center gap-2 text-white/60">
                            <CheckCircle2 className="size-4 text-green-400" />
                            Phone
                          </div>
                        </div>
                        <p className="font-medium mt-4 mb-2">Optional Columns:</p>
                        <div className="grid grid-cols-2 gap-2 text-sm text-white/40">
                          <div>Email</div>
                          <div>Areas/ZIP</div>
                          <div>Price Min</div>
                          <div>Price Max</div>
                          <div>Property Types</div>
                          <div>Notes</div>
                        </div>
                      </motion.div>

                      <motion.div
                        variants={staggerItem}
                        className="flex items-center gap-4 p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg"
                      >
                        <motion.div
                          animate={{ rotate: [0, 15, -15, 0] }}
                          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                        >
                          <Sparkles className="size-6 text-orange-400" />
                        </motion.div>
                        <div>
                          <p className="font-medium">Don't have a list yet?</p>
                          <p className="text-sm text-white/50">
                            No problem! You get 3,000+ pre-loaded buyers to start with.
                          </p>
                        </div>
                      </motion.div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 4: Complete */}
            {step === 4 && (
              <motion.div
                key="step4"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" as const }}
                className="space-y-6"
              >
                <motion.div
                  className="text-center py-8"
                  variants={celebrationVariants}
                  initial="initial"
                  animate="animate"
                >
                  <motion.div
                    className="size-24 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-lg"
                    variants={glowPulse}
                    animate="animate"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring" as const, stiffness: 200, delay: 0.3 }}
                    >
                      <CheckCircle2 className="size-12 text-white" />
                    </motion.div>
                  </motion.div>
                  <motion.h1
                    className="text-3xl font-bold"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    You're All Set!
                  </motion.h1>
                  <motion.p
                    className="text-white/50 mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Your DispoFlow system is ready to go
                  </motion.p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <GlowCard glowColor="rgba(34, 197, 94, 0.4)">
                    <div className="relative overflow-hidden">
                      <BorderBeam
                        size={150}
                        duration={8}
                        colorFrom="#22c55e"
                        colorTo="#10b981"
                      />
                      <CardContent className="p-6">
                        <h3 className="font-semibold mb-4">Setup Summary</h3>
                        <motion.div
                          className="space-y-3"
                          variants={staggerContainer}
                          initial="hidden"
                          animate="show"
                        >
                          <motion.div
                            variants={staggerItem}
                            className="flex items-center justify-between p-3 bg-white/[0.02] rounded-lg"
                          >
                            <span className="text-white/60">Business</span>
                            <span className="font-medium">{formData.businessName || "—"}</span>
                          </motion.div>
                          <motion.div
                            variants={staggerItem}
                            className="flex items-center justify-between p-3 bg-white/[0.02] rounded-lg"
                          >
                            <span className="text-white/60">Primary Market</span>
                            <span className="font-medium">
                              {formData.primaryCity}, {formData.primaryState}
                            </span>
                          </motion.div>
                          <motion.div
                            variants={staggerItem}
                            className="flex items-center justify-between p-3 bg-white/[0.02] rounded-lg"
                          >
                            <span className="text-white/60">Your Buyers</span>
                            <span className="font-medium">{formData.buyerCount || 0} imported</span>
                          </motion.div>
                          <motion.div
                            variants={staggerItem}
                            className="flex items-center justify-between p-3 bg-white/[0.02] rounded-lg"
                          >
                            <span className="text-white/60">Pre-loaded Buyers</span>
                            <span className="font-medium text-green-400">3,247 available</span>
                          </motion.div>
                        </motion.div>
                      </CardContent>
                    </div>
                  </GlowCard>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <Card className="bg-gradient-to-br from-orange-500/10 to-pink-600/10 border-orange-500/20">
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">What's Next?</h3>
                      <div className="space-y-2 text-sm">
                        {[
                          "Add your first deal from the dashboard",
                          "Watch buyers get auto-matched",
                          "Send your blast and track responses"
                        ].map((text, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-start gap-3"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.9 + idx * 0.1 }}
                          >
                            <motion.span
                              className={`size-6 rounded-full ${idx === 0 ? 'bg-orange-500' : 'bg-white/20'} text-white flex items-center justify-center text-xs font-bold`}
                              whileHover={{ scale: 1.1 }}
                            >
                              {idx + 1}
                            </motion.span>
                            <p className="text-white/70">{text}</p>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <motion.div
            className="flex justify-between mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div whileHover={{ x: -2 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
                className="border-white/[0.08] bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06]"
              >
                <ArrowLeft className="size-4 mr-2" />
                Back
              </Button>
            </motion.div>

            {step < 4 ? (
              <motion.div whileHover={{ x: 2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0 px-8"
                >
                  Continue
                  <ArrowRight className="size-4 ml-2" />
                </Button>
              </motion.div>
            ) : (
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  boxShadow: [
                    "0 0 0 rgba(34, 197, 94, 0)",
                    "0 0 30px rgba(34, 197, 94, 0.4)",
                    "0 0 0 rgba(34, 197, 94, 0)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="rounded-lg"
              >
                <Button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0 px-8"
                >
                  Go to Dashboard
                  <Sparkles className="size-4 ml-2" />
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
