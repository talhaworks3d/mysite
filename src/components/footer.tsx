import React from "react";
import Link from "next/link";
import { SITE_METADATA } from "@/lib/data";

export function Footer() {
  return (
    <footer className="w-full bg-background mt-auto text-sm font-mono text-muted-foreground">
      <div className="page-container">
        <div className="border-t border-border page-gutter py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-border/60">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 text-foreground font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>STUDIO XYZ</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-foreground uppercase tracking-widest text-xs font-bold">NAVIGATION</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/work" className="hover:text-foreground transition-colors">WORK</Link></li>
              <li><Link href="/configurator" className="hover:text-foreground transition-colors">CONFIGURATOR</Link></li>
              <li><Link href="/services" className="hover:text-foreground transition-colors">SERVICES</Link></li>
              <li><Link href="/pricing" className="hover:text-foreground transition-colors">PRICING</Link></li>
              <li><Link href="/about" className="hover:text-foreground transition-colors">ABOUT</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-foreground uppercase tracking-widest text-xs font-bold">CONNECT</h4>
            <ul className="space-y-2 text-xs">
              <li><a href={`mailto:${SITE_METADATA.email}`} className="hover:text-foreground transition-colors">{SITE_METADATA.email}</a></li>
            </ul>
          </div>
        </div>

          <div className="pt-6 flex items-center justify-between text-xs text-muted-foreground">
            <div>
              © {new Date().getFullYear()} Studio XYZ. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
