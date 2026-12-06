import React from "react";
import { Section } from "@/components/section";
import { FadeIn } from "@/components/fade-in";
import { WorkCard } from "@/components/work-card";
import { PROJECTS } from "@/lib/data";

export default function WorkPage() {
  return (
    <Section className="pt-14 pb-16 md:pt-20 md:pb-24">
      <FadeIn className="space-y-12">
        <h1 className="text-[4rem] font-sans font-bold tracking-tight text-foreground leading-[1.1]">
          Work
        </h1>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <FadeIn key={project.slug} delay={idx * 0.1} className="h-full">
              <WorkCard project={project} priority={idx === 0} />
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
