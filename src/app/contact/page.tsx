import React from "react";
import { Section } from "@/components/section";
import { FadeIn } from "@/components/fade-in";
import { ContactForm } from "@/components/contact-form";
import { SITE_METADATA } from "@/lib/data";
import { Mail, Clock, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <Section className="pt-14 pb-16 md:pt-20 md:pb-24">
      <FadeIn className="space-y-12">
        <h1 className="text-[4rem] font-sans font-bold tracking-tight text-foreground leading-[1.1]">
          Start a Project
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border border-border bg-card p-6 space-y-6">
              <h2 className="text-sm font-mono font-bold text-foreground uppercase">
                DIRECT CONTACT CHANNELS
              </h2>

              <div className="space-y-4 text-sm font-mono text-muted-foreground">
                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase text-muted-foreground block">EMAIL</span>
                    <a
                      href={`mailto:${SITE_METADATA.email}`}
                      className="text-foreground hover:text-accent font-medium transition-colors"
                    >
                      {SITE_METADATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase text-muted-foreground block">RESPONSE TIME</span>
                    <span className="text-foreground font-medium">Within 24 Hours (Mon–Fri)</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase text-muted-foreground block">LOCATION / TIMEZONE</span>
                    <span className="text-foreground font-medium">{SITE_METADATA.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-border bg-background p-6 text-sm font-mono space-y-2">
              <h3 className="font-bold text-foreground">NDA REQUIRED?</h3>
              <p className="text-muted-foreground text-sm font-mono leading-relaxed">
                Send your NDA to <a href={`mailto:${SITE_METADATA.email}`} className="text-accent underline">{SITE_METADATA.email}</a> before sharing IP-sensitive files.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
