import type { Metadata } from "next";
import React, { Suspense } from "react";
import { Section } from "@/components/section";
import { ConfiguratorProvider } from "@/components/configurator/configurator-context";
import { ConfiguratorViewport } from "@/components/configurator/configurator-viewport";
import { ConfiguratorSummary } from "@/components/configurator/configurator-summary";

export const metadata: Metadata = {
  title: "918 Spyder 3D Configurator | Studio XYZ",
  description:
    "Interactive real-time 3D WebGL configurator. Customize paint, wheels, interior trim, and kinematic doors.",
};


export default function ConfiguratorPage() {
  return (
    <Section className="pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="space-y-12">
        <h1 className="text-[4rem] font-sans font-bold tracking-tight text-foreground leading-[1.1]">
          918 Spyder 3D Studio
        </h1>

        {/* Configurator Studio Layout */}
        <Suspense fallback={<div className="h-[600px] w-full animate-pulse bg-muted/10 border border-border flex items-center justify-center text-sm font-mono text-muted-foreground">Loading Studio...</div>}>
          <ConfiguratorProvider>
            <div className="space-y-6">
              <ConfiguratorViewport />
              <ConfiguratorSummary />
            </div>
          </ConfiguratorProvider>
        </Suspense>
      </div>
    </Section>
  );
}
