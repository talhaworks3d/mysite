"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  useConfigurator,
  PAINT_OPTIONS,
  WHEEL_OPTIONS,
  TRIM_OPTIONS,
  PaintOption,
  WheelOption,
  TrimOption,
} from "./configurator-context";
import { cn } from "@/lib/utils";
import { SlidersHorizontal, DoorOpen, Check } from "lucide-react";

type TabId = "paint" | "wheels" | "trim" | "doors";

interface FloatingTooltipState {
  title: string;
  subtitle?: string;
  x: number;
}

function MainWheelIcon({ isWeissach }: { isWeissach: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="6.5" strokeOpacity="0.45" strokeWidth="1.1" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <line
          key={deg}
          x1="12"
          y1="12"
          x2="12"
          y2="3.5"
          transform={`rotate(${deg} 12 12)`}
          strokeLinecap="round"
        />
      ))}
      <circle
        cx="12"
        cy="12"
        r="2.2"
        fill={isWeissach ? "#eab308" : "currentColor"}
        stroke="none"
      />
    </svg>
  );
}

function MainSeatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 4.5a2 2 0 0 1 2-1.5h2.5a1.5 1.5 0 0 1 1.5 1.5l-.8 9.5H18a2 2 0 0 1 2 2v1.5H6.5a1.5 1.5 0 0 1-1.5-1.5V14l1.8-9.5Z" />
      <path d="M9.5 7.5h2.5" strokeOpacity="0.6" />
      <path d="M7 19.5h12" strokeWidth="1.4" />
    </svg>
  );
}

function WheelIcon({ variant }: { variant: WheelOption["id"] }) {
  if (variant === "weissach") {
    return (
      <svg viewBox="0 0 40 40" className="w-7 h-7" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="#18181b" stroke="#52525b" strokeWidth="2" />
        <circle cx="20" cy="20" r="13" fill="none" stroke="#d4af37" strokeWidth="1.5" />
        {[0, 72, 144, 216, 288].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 20 20)`}>
            <path d="M20 20 L17 8 M20 20 L23 8" stroke="#e5c158" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        ))}
        <circle cx="20" cy="20" r="3.5" fill="#d4af37" />
        <circle cx="20" cy="20" r="1.4" fill="#18181b" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className="w-7 h-7" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="#18181b" stroke="#52525b" strokeWidth="2" />
      <circle cx="20" cy="20" r="13" fill="none" stroke="#d4d4d8" strokeWidth="1.5" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 20 20)`}>
          <path d="M18.5 20 L18.2 7.5 M21.5 20 L21.8 7.5" stroke="#e4e4e7" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="20" cy="20" r="4" fill="#a1a1aa" />
      <circle cx="20" cy="20" r="1.5" fill="#18181b" />
    </svg>
  );
}

function TrimSwatch({ variant }: { variant: TrimOption["id"] }) {
  if (variant === "carbon") {
    return (
      <svg viewBox="0 0 40 40" className="w-7 h-7 rounded-full border border-foreground/30" aria-hidden="true">
        <defs>
          <pattern id="carbon-weave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="3" height="6" fill="#18181b" />
            <rect x="3" width="3" height="6" fill="#3f3f46" />
          </pattern>
        </defs>
        <circle cx="20" cy="20" r="20" fill="url(#carbon-weave)" />
      </svg>
    );
  }

  if (variant === "alcantara") {
    return (
      <svg viewBox="0 0 40 40" className="w-7 h-7 rounded-full border border-foreground/30" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="#2e2e34" />
        <rect x="17" y="0" width="6" height="40" fill="#ef4444" opacity="0.9" />
        <line x1="15" y1="0" x2="15" y2="40" stroke="#ffffff" strokeOpacity="0.45" strokeDasharray="2 2" strokeWidth="1" />
        <line x1="25" y1="0" x2="25" y2="40" stroke="#ffffff" strokeOpacity="0.45" strokeDasharray="2 2" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className="w-7 h-7 rounded-full border border-foreground/30" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#2b211b" />
      <line x1="0" y1="14" x2="40" y2="14" stroke="#d97706" strokeOpacity="0.75" strokeDasharray="3 2" strokeWidth="1.3" />
      <line x1="0" y1="26" x2="40" y2="26" stroke="#d97706" strokeOpacity="0.75" strokeDasharray="3 2" strokeWidth="1.3" />
    </svg>
  );
}

function TopTooltip({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <span className="pointer-events-none opacity-0 group-hover/tip:opacity-100 group-focus-visible/tip:opacity-100 transition-opacity duration-150 absolute bottom-full left-0 mb-2 z-50 bg-background/95 border border-border px-2.5 py-1.5 text-left whitespace-nowrap shadow-lg backdrop-blur-md">
      <span className="block text-xs font-mono font-semibold text-foreground">
        {title}
      </span>
      {subtitle && (
        <span className="block text-[11px] font-mono text-muted-foreground">
          {subtitle}
        </span>
      )}
    </span>
  );
}

export function ConfiguratorControls() {
  const { state, setPaint, setWheels, setTrim, toggleDoor } = useConfigurator();
  const [activeTab, setActiveTab] = useState<TabId | null>("paint");
  const [isOpen, setIsOpen] = useState(true);
  const [hoveredTip, setHoveredTip] = useState<FloatingTooltipState | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const tabs: { id: TabId; label: string }[] = [
    { id: "paint", label: "Exterior Paint" },
    { id: "wheels", label: "Wheels" },
    { id: "trim", label: "Interior" },
    { id: "doors", label: "Doors" },
  ];

  const showSubmenuTooltip = (
    el: HTMLElement,
    title: string,
    subtitle?: string
  ) => {
    const scrollLeft = scrollContainerRef.current?.scrollLeft ?? 0;
    const x = el.offsetLeft - scrollLeft + el.offsetWidth / 2;
    setHoveredTip({ title, subtitle, x });
  };

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next && activeTab === null) {
        setActiveTab("paint");
      }
      return next;
    });
    setHoveredTip(null);
  };

  const handleTabClick = (tabId: TabId) => {
    setActiveTab((prev) => (prev === tabId ? null : tabId));
    setHoveredTip(null);
  };

  return (
    <div className="absolute bottom-4 left-4 right-16 z-30 flex items-center gap-2 pointer-events-none select-none">
      {/* Standalone tweaks toggle button (highest layer so panels emerge from underneath) */}
      <button
        type="button"
        onClick={handleToggle}
        className={cn(
          "group/tip relative z-30 shrink-0 pointer-events-auto w-10 h-10 flex items-center justify-center bg-background/95 border border-border backdrop-blur-md shadow-lg transition-colors cursor-pointer",
          isOpen
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground hover:border-foreground/40"
        )}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Configurator Controls" : "Open Configurator Controls"}
      >
        <SlidersHorizontal className={cn("w-4 h-4 transition-colors", isOpen && "text-accent")} />
        <TopTooltip title={isOpen ? "Close Controls" : "Customize"} />
      </button>

      {/* Main options bar emerging from under the tweaks button */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="main-tabs"
            initial={{ opacity: 0, x: -48 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              x: -48,
              transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
            }}
            className="relative z-20 shrink-0 pointer-events-auto h-10 flex items-center bg-background/95 border border-border backdrop-blur-md shadow-lg"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  aria-label={tab.label}
                  className={cn(
                    "group/tip relative w-10 h-full flex items-center justify-center border-r border-border last:border-r-0 transition-colors cursor-pointer",
                    isActive
                      ? "bg-muted text-foreground shadow-[inset_0_-2px_0_var(--accent)]"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  {tab.id === "paint" && (
                    <span
                      className="w-[18px] h-[18px] rounded-full border border-foreground/40 ring-1 ring-foreground/20 ring-offset-1 ring-offset-background shadow-inner"
                      style={{ backgroundColor: state.paint.hex }}
                    />
                  )}
                  {tab.id === "wheels" && (
                    <MainWheelIcon isWeissach={state.wheels.id === "weissach"} />
                  )}
                  {tab.id === "trim" && <MainSeatIcon />}
                  {tab.id === "doors" && (
                    <DoorOpen
                      className={cn(
                        "w-[18px] h-[18px]",
                        state.doors.L || state.doors.R ? "text-accent" : ""
                      )}
                    />
                  )}
                  <TopTooltip title={tab.label} />
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submenu bar emerging from under the main options bar */}
      <AnimatePresence mode="wait" initial={false}>
        {isOpen && activeTab && (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -120 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              x: -120,
              transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
            }}
            className="relative z-10 min-w-0 max-w-full pointer-events-auto"
            onMouseLeave={() => setHoveredTip(null)}
          >
            <div
              ref={scrollContainerRef}
              onScroll={() => setHoveredTip(null)}
              className={cn(
                "no-scrollbar flex items-center h-10 bg-background/85 border border-border backdrop-blur-md shadow-lg overflow-x-auto",
                activeTab === "paint" ? "px-[7px]" : "px-1"
              )}
            >
              {activeTab === "paint" && (
                <div className="flex items-center gap-2">
                  {PAINT_OPTIONS.map((option) => (
                    <PaintSwatchDot
                      key={option.id}
                      option={option}
                      isSelected={state.paint.id === option.id}
                      onSelect={() => setPaint(option)}
                      onHover={(el) =>
                        showSubmenuTooltip(
                          el,
                          option.name,
                          option.price === 0
                            ? option.tier
                            : `${option.tier} · +$${option.price.toLocaleString()}`
                        )
                      }
                      onLeave={() => setHoveredTip(null)}
                    />
                  ))}
                </div>
              )}

              {activeTab === "wheels" && (
                <div className="flex items-center gap-1.5">
                  {WHEEL_OPTIONS.map((wheel) => {
                    const isSelected = state.wheels.id === wheel.id;
                    const priceLabel =
                      wheel.price === 0
                        ? "Standard"
                        : `+$${wheel.price.toLocaleString()}`;
                    return (
                      <button
                        key={wheel.id}
                        type="button"
                        onClick={() => setWheels(wheel.id)}
                        onMouseEnter={(e) =>
                          showSubmenuTooltip(e.currentTarget, wheel.name, priceLabel)
                        }
                        onFocus={(e) =>
                          showSubmenuTooltip(e.currentTarget, wheel.name, priceLabel)
                        }
                        onMouseLeave={() => setHoveredTip(null)}
                        aria-label={wheel.name}
                        className={cn(
                          "relative w-[30px] h-[30px] flex items-center justify-center border transition-all cursor-pointer shrink-0",
                          isSelected
                            ? "bg-card border-accent ring-1 ring-accent"
                            : "bg-card/60 border-border hover:border-foreground/40"
                        )}
                      >
                        <div className="scale-[0.82]">
                          <WheelIcon variant={wheel.id} />
                        </div>
                        {isSelected && (
                          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                            <Check className="w-2 h-2" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeTab === "trim" && (
                <div className="flex items-center gap-1.5">
                  {TRIM_OPTIONS.map((trim) => {
                    const isSelected = state.trim.id === trim.id;
                    const priceLabel =
                      trim.price === 0
                        ? "Included"
                        : `+$${trim.price.toLocaleString()}`;
                    return (
                      <button
                        key={trim.id}
                        type="button"
                        onClick={() => setTrim(trim.id)}
                        onMouseEnter={(e) =>
                          showSubmenuTooltip(e.currentTarget, trim.name, priceLabel)
                        }
                        onFocus={(e) =>
                          showSubmenuTooltip(e.currentTarget, trim.name, priceLabel)
                        }
                        onMouseLeave={() => setHoveredTip(null)}
                        aria-label={trim.name}
                        className={cn(
                          "relative w-[30px] h-[30px] flex items-center justify-center border transition-all cursor-pointer shrink-0",
                          isSelected
                            ? "bg-card border-accent ring-1 ring-accent"
                            : "bg-card/60 border-border hover:border-foreground/40"
                        )}
                      >
                        <div className="scale-[0.78]">
                          <TrimSwatch variant={trim.id} />
                        </div>
                        {isSelected && (
                          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                            <Check className="w-2 h-2" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeTab === "doors" && (
                <div className="flex items-center gap-1.5">
                  {(["L", "R"] as const).map((side) => {
                    const isOpen = state.doors[side];
                    const label =
                      side === "L" ? "Left Driver Door" : "Right Passenger Door";
                    const statusLabel = isOpen ? "Open" : "Closed";
                    return (
                      <button
                        key={side}
                        type="button"
                        onClick={() => toggleDoor(side)}
                        onMouseEnter={(e) =>
                          showSubmenuTooltip(e.currentTarget, label, statusLabel)
                        }
                        onFocus={(e) =>
                          showSubmenuTooltip(e.currentTarget, label, statusLabel)
                        }
                        onMouseLeave={() => setHoveredTip(null)}
                        aria-label={label}
                        className={cn(
                          "relative w-[30px] h-[30px] flex items-center justify-center gap-0.5 border transition-all cursor-pointer shrink-0",
                          isOpen
                            ? "bg-accent text-accent-foreground border-accent"
                            : "bg-card/60 border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
                        )}
                      >
                        <DoorOpen className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-mono font-bold">
                          {side}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Floating tooltip rendered above submenu outside scroll container */}
            {hoveredTip && (
              <div
                style={{ left: hoveredTip.x }}
                className="pointer-events-none absolute bottom-full -translate-x-1/2 mb-2 z-50 bg-background/95 border border-border px-2.5 py-1.5 text-center whitespace-nowrap shadow-lg backdrop-blur-md"
              >
                <span className="block text-xs font-mono font-semibold text-foreground">
                  {hoveredTip.title}
                </span>
                {hoveredTip.subtitle && (
                  <span className="block text-[11px] font-mono text-muted-foreground">
                    {hoveredTip.subtitle}
                  </span>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PaintSwatchDot({
  option,
  isSelected,
  onSelect,
  onHover,
  onLeave,
}: {
  option: PaintOption;
  isSelected: boolean;
  onSelect: () => void;
  onHover: (el: HTMLElement) => void;
  onLeave: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={(e) => onHover(e.currentTarget)}
      onFocus={(e) => onHover(e.currentTarget)}
      onMouseLeave={onLeave}
      aria-label={option.name}
      className={cn(
        "relative w-6 h-6 rounded-full flex items-center justify-center transition-transform cursor-pointer shrink-0",
        isSelected
          ? "ring-2 ring-accent ring-offset-2 ring-offset-background scale-105"
          : "hover:scale-110"
      )}
    >
      <span
        className="w-full h-full rounded-full border border-foreground/30 shadow-inner relative overflow-hidden block"
        style={{ backgroundColor: option.hex }}
      >
        {option.finish === "metallic" && (
          <span className="absolute inset-0 bg-gradient-to-tr from-white/25 via-transparent to-white/10 pointer-events-none" />
        )}
      </span>
    </button>
  );
}
