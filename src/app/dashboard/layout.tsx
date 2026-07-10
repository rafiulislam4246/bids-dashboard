"use client";

import { Sidebar } from "@/components/dashboard/sidebar";
import { useState, createContext, useContext, useEffect } from "react";

// Context for sidebar state
export const SidebarContext = createContext<{
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}>({
  collapsed: false,
  setCollapsed: () => {},
});

export const useSidebar = () => useContext(SidebarContext);

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setMobileMenuOpen(false);
      }
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed }}>
      <div className="min-h-screen bg-zinc-950" style={{ backgroundColor: "#09090b" }}>
        {/* Background gradient - indigo theme */}
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))] pointer-events-none" />

        {/* Mobile menu overlay */}
        {isMobile && mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Desktop sidebar - hidden on mobile unless toggled */}
        <div className={`${isMobile ? (mobileMenuOpen ? "block" : "hidden") : "block"}`}>
          <Sidebar onMobileClose={() => setMobileMenuOpen(false)} isMobile={isMobile} />
        </div>

        {/* Mobile header with toggle */}
        {isMobile && (
          <div className="fixed top-0 left-0 right-0 h-14 bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800/50 z-30 flex items-center px-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-lg hover:bg-zinc-800/50 transition-colors"
            >
              <svg
                className="w-6 h-6 text-zinc-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <span className="ml-3 text-lg font-semibold text-white">DispoFlow</span>
          </div>
        )}

        <div
          className="transition-[margin] duration-300 relative"
          style={{ marginLeft: isMobile ? 0 : collapsed ? 72 : 260 }}
        >
          <main
            className={`p-4 md:p-6 bg-zinc-950 ${isMobile ? "pt-20" : ""}`}
          >
            {children}
          </main>
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
