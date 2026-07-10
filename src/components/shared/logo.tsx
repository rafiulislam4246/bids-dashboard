"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  linkToHome?: boolean;
  showText?: boolean;
}

export function Logo({
  className = "",
  size = "md",
  linkToHome = true,
  showText = true,
}: LogoProps) {
  const sizes = {
    sm: { icon: "size-7", text: "text-lg", iconSize: "size-4" },
    md: { icon: "size-9", text: "text-xl", iconSize: "size-5" },
    lg: { icon: "size-12", text: "text-3xl", iconSize: "size-7" },
  };

  const { icon, text, iconSize } = sizes[size];

  const logoContent = (
    <div className={`flex items-center gap-2 group ${className}`}>
      <motion.div
        className={`${icon} rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow`}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <Layers className={`${iconSize} text-white`} />
      </motion.div>
      {showText && (
        <span
          className={`font-bold ${text} tracking-tight bg-gradient-to-r from-white via-indigo-100 to-violet-200 bg-clip-text text-transparent`}
        >
          DispoFlow
        </span>
      )}
    </div>
  );

  if (linkToHome) {
    return (
      <Link href="/" className="flex items-center">
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}
