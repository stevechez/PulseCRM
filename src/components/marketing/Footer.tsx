import React from "react";
import Link from "next/link";
import { Activity, Twitter, Github, Linkedin, ArrowRight } from "lucide-react";

const footerLinks = {
  product: [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Integrations", href: "#" },
    { name: "Changelog", href: "#" },
    { name: "Documentation", href: "#" },
  ],
  company: [
    { name: "About Us", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Partners", href: "#" },
  ],
  legal: [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Cookie Policy", href: "#" },
    { name: "Security", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pt-20 pb-10 dark:border-white/10 dark:bg-[#050505]">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-6 flex items-center gap-2 group w-fit">
              <div className="rounded-lg bg-primary p-1.5 transition-transform group-hover:scale-105">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-black italic tracking-tighter text-slate-900 dark:text-white">
                PULSE
              </span>
            </Link>
            <p className="mb-8 max-w-sm text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              The high-performance CRM built for teams that move at light speed. Stop waiting, start closing.
            </p>
            
            <div className="mb-6">
              <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">
                Subscribe to our newsletter
              </p>
              <div className="flex max-w-sm items-center rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-white/10 dark:bg-white/5">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-4 text-sm outline-none placeholder:text-slate-400 dark:text-white"
                />
                <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white transition-transform hover:scale-105">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="mb-6 text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Product</h4>
            <ul className="space-y-4">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm font-medium text-slate-500 transition-colors hover:text-primary dark:text-slate-400 dark:hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Company</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm font-medium text-slate-500 transition-colors hover:text-primary dark:text-slate-400 dark:hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Legal</h4>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm font-medium text-slate-500 transition-colors hover:text-primary dark:text-slate-400 dark:hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-8 md:flex-row dark:border-white/10">
          <p className="text-xs font-bold text-slate-400">
            © {new Date().getFullYear()} Pulse Technologies, Inc. All rights reserved.
          </p>
          <div className="flex gap-4 text-slate-400">
            <Link href="#" className="transition-colors hover:text-primary dark:hover:text-white"><Twitter size={20} /></Link>
            <Link href="#" className="transition-colors hover:text-primary dark:hover:text-white"><Github size={20} /></Link>
            <Link href="#" className="transition-colors hover:text-primary dark:hover:text-white"><Linkedin size={20} /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}