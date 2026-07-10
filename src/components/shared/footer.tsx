"use client";

import Link from "next/link";
import { Globe, Building2, Video, Mail } from "lucide-react";
import { Logo } from "@/components/shared/logo";

const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/features" },
      { name: "How It Works", href: "/how-it-works" },
      { name: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "FAQ", href: "/faq" },
      { name: "Dashboard", href: "/dashboard" },
      { name: "Help Center", href: "/help" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Privacy", href: "/privacy" },
    ],
  },
];

const socialLinks = [
  { name: "Website", href: "#", icon: Globe },
  { name: "Company", href: "#", icon: Building2 },
  { name: "Videos", href: "#", icon: Video },
  { name: "Email", href: "mailto:hello@dispoflow.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="py-12 md:py-16 px-4 sm:px-6 border-t border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-10 mb-12">
          {/* Logo and Description */}
          <div className="col-span-2 lg:col-span-2 mb-4 lg:mb-0">
            <div className="mb-4">
              <Logo size="sm" linkToHome={false} />
            </div>
            <p className="text-zinc-400 max-w-xs text-sm leading-relaxed mb-6">
              The fastest way to distribute deals to your buyer network. Build
              lists, send broadcasts, and close deals in minutes.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="size-9 rounded-lg bg-zinc-800/50 hover:bg-indigo-500/20 border border-zinc-700/50 hover:border-indigo-500/50 flex items-center justify-center text-zinc-400 hover:text-indigo-400 transition-all duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold mb-4 text-sm text-white">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 hover:text-indigo-400 transition-colors text-sm py-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-zinc-800 gap-4">
          <p className="text-zinc-500 text-xs sm:text-sm order-2 sm:order-1">
            &copy; {new Date().getFullYear()} DispoFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-6 order-1 sm:order-2">
            <Link
              href="/privacy"
              className="text-zinc-400 hover:text-indigo-400 transition-colors text-sm py-1"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-zinc-400 hover:text-indigo-400 transition-colors text-sm py-1"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
