import React from "react";
import { Section } from "@/components/section";
import { FadeIn } from "@/components/fade-in";
import { WorkCard } from "@/components/work-card";
import { PROJECTS } from "@/lib/data";

export default function WorkPage() {
  return (
    <Section className="py-12 md:py-20">
      <FadeIn className="space-y-8">
        <div className="border-b border-border pb-8">
          <h1 className="text-[4rem] font-sans font-bold text-foreground tracking-tight">
            Work
          </h1>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {PROJECTS.map((project, idx) => (
            <FadeIn key={project.slug} delay={idx * 0.05} className="h-full">
              <WorkCard project={project} priority={idx === 0} />
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
