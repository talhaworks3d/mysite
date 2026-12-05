"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";
import { Menu, X, Box } from "lucide-react";

const NAV_ITEMS = [
  { label: "WORK", href: "/work" },
  { label: "CONFIGURATOR", href: "/configurator" },
  { label: "SERVICES", href: "/services" },
  { label: "PRICING", href: "/pricing" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isTopHovered, setIsTopHovered] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (mobileMenuOpen) {
        setIsHidden(false);
        return;
      }

      const currentY = window.scrollY;
      if (currentY <= 16) {
        setIsHidden(false);
        setIsTopHovered(false);
      } else if (currentY > lastScrollY.current + 6 && currentY > 64) {
        setIsHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setIsHidden(false);
        setIsTopHovered(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  const shouldHide = isHidden && !isTopHovered && !mobileMenuOpen;

  return (
    <>
      {shouldHide && (
        <div
          className="fixed top-0 left-0 right-0 h-6 z-50"
          onMouseEnter={() => setIsTopHovered(true)}
          aria-hidden="true"
        />
      )}
      <header
        onMouseEnter={() => {
          if (isHidden) setIsTopHovered(true);
        }}
        onMouseLeave={() => setIsTopHovered(false)}
        className={cn(
          "sticky top-0 z-50 w-full border-b border-border bg-background transition-all duration-200",
          shouldHide ? "-translate-y-full" : "translate-y-0"
        )}
      >
      <div className="page-container page-gutter h-16 flex items-center justify-between">
        {/* Brand / Logo + Navigation immediately from the left */}
        <div className="flex items-center space-x-8 lg:space-x-12">
          <Link
            href="/"
            className="group flex items-center space-x-2.5 px-3 py-1.5 border border-border bg-card text-foreground hover:bg-foreground hover:text-background hover:border-foreground text-sm font-mono tracking-widest shrink-0 transition-all duration-200"
          >
            <Box className="w-4 h-4 shrink-0 transition-colors duration-200" />
            <span>STUDIO XYZ</span>
          </Link>

          {/* Desktop Navigation immediately following brand name */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-sm font-mono tracking-widest">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "transition-colors hover:text-foreground relative py-1",
                    isActive ? "text-foreground font-semibold" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Action / Theme Switcher on far right */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 border border-border text-foreground hover:bg-card cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background px-4 py-6 space-y-4 text-sm font-mono">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "block py-2 text-sm font-mono tracking-wider border-b border-border/40",
                pathname === item.href ? "text-accent font-semibold" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
    </>
  );
}
