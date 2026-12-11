"use client";

import React, { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ReviewSlide {
  id: string;
  comment: string;
  client: string;
  dateRange?: string;
}

interface ClientReviewRotatorProps {
  reviews: ReviewSlide[];
  intervalMs?: number;
}

export function ClientReviewRotator({
  reviews,
  intervalMs = 7000,
}: ClientReviewRotatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reviews.length <= 1 || isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [reviews.length, intervalMs, isPaused]);

  if (reviews.length === 0) {
    return null;
  }

  return (
    <div
      className="relative z-20 px-8 sm:px-12 lg:px-16 py-20 md:py-28"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-2xl space-y-6">
        <Quote className="w-8 h-8 text-accent" />

        {/* Overlay all slides in one grid cell so container height stays fixed across fades */}
        <div className="grid grid-cols-1">
          {reviews.map((review, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={review.id}
                aria-hidden={!isActive}
                className={cn(
                  "col-start-1 row-start-1 space-y-6 transition-all duration-700 ease-in-out",
                  isActive
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-2 pointer-events-none"
                )}
              >
                <blockquote className="text-xl font-mono font-bold text-foreground leading-snug">
                  &ldquo;{review.comment}&rdquo;
                </blockquote>
                <div className="space-y-1">
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-widest">
                    {review.client}
                  </p>
                  {review.dateRange && (
                    <p className="text-sm font-mono text-muted-foreground/70">
                      {review.dateRange}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {reviews.length > 1 && (
          <div className="flex items-center gap-2 pt-2">
            {reviews.map((review, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show review from ${review.client}`}
                  className={cn(
                    "h-[3px] transition-all duration-500 cursor-pointer",
                    isActive
                      ? "w-8 bg-accent"
                      : "w-4 bg-foreground/20 hover:bg-foreground/40"
                  )}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
