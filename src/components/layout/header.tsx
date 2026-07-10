"use client";

import { useState } from "react";
import { Bell, Search, Plus, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MobileSidebar } from "./sidebar";

interface HeaderProps {
  title: string;
  subtitle?: string;
  showAddDeal?: boolean;
}

export function Header({ title, subtitle, showAddDeal = true }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Mobile Sidebar */}
      <MobileSidebar open={mobileMenuOpen} onOpenChange={setMobileMenuOpen} />

      <header className="h-14 sm:h-16 border-b border-white/[0.06] bg-[#0a0a0f]/80 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20">
        {/* Left Side - Menu + Title */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden size-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/70 hover:text-white hover:bg-white/[0.08] transition-all"
          >
            <Menu className="size-5" />
          </button>

          {/* Title */}
          <div className="min-w-0">
            <h1 className="text-base sm:text-xl font-semibold truncate">{title}</h1>
            {subtitle && <p className="text-xs sm:text-sm text-white/40 truncate hidden sm:block">{subtitle}</p>}
          </div>
        </div>

        {/* Right Side - Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search - Desktop */}
          <div className="relative w-48 lg:w-64 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/30" />
            <Input
              placeholder="Search..."
              className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30 focus-visible:ring-orange-500/50 focus-visible:border-orange-500/50 h-9"
            />
          </div>

          {/* Search - Mobile Toggle */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="md:hidden size-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.08] transition-all"
          >
            <Search className="size-4" />
          </button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="size-9 text-white/50 hover:text-white hover:bg-white/[0.04] relative"
          >
            <Bell className="size-5" />
            <span className="absolute top-1.5 right-1.5 size-2 bg-orange-500 rounded-full animate-pulse" />
          </Button>

          {/* Add Deal Button - Desktop */}
          {showAddDeal && (
            <Button className="hidden sm:flex bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0 shadow-lg h-9 text-sm">
              <Plus className="size-4 mr-2" />
              Add Deal
            </Button>
          )}

          {/* Add Deal Button - Mobile (Icon only) */}
          {showAddDeal && (
            <Button className="sm:hidden size-9 p-0 bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0 shadow-lg">
              <Plus className="size-4" />
            </Button>
          )}
        </div>
      </header>

      {/* Mobile Search Bar - Expandable */}
      {searchOpen && (
        <div className="md:hidden px-4 py-3 bg-[#0a0a0f] border-b border-white/[0.06]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/30" />
            <Input
              placeholder="Search deals, buyers..."
              className="pl-10 pr-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30 focus-visible:ring-orange-500/50 focus-visible:border-orange-500/50 h-10"
              autoFocus
            />
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
