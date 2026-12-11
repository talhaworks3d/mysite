import { Section } from "@/components/section";
import { Button } from "@/components/button";
import { WorkCard } from "@/components/work-card";
import { FadeIn } from "@/components/fade-in";
import ConfiguratorEmbed from "@/components/configurator-embed";
import { ClientReviewRotator, type ReviewSlide } from "@/components/client-review-rotator";
import { PROJECTS, CAPABILITIES } from "@/lib/data";
import { ArrowRight, Terminal } from "lucide-react";

const CLIENT_LOCATION_LABELS: Record<string, string> = {
  "camera-control-cinema-robots": "Camera Control — Los Angeles",
  "simbridge-simulation-assets": "Simbridge — Santa Clara",
};

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const clientReviews: ReviewSlide[] = PROJECTS.flatMap((p) =>
    p.review
      ? [
          {
            id: p.slug,
            comment: p.review.comment,
            client: CLIENT_LOCATION_LABELS[p.slug] ?? p.client,
            dateRange: p.review.dateRange,
          },
        ]
      : []
  );

  return (
    <div>
      {/* 1. Hero Section */}
      <Section className="grid-bg py-0 md:py-0 lg:py-0 hero-padding relative overflow-hidden">
        <FadeIn className="hero-split-grid gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-[4rem] font-sans font-bold tracking-tight text-foreground leading-[1.1]">
              Engineered 3D visuals.
            </h1>

            <div className="pt-4 flex flex-wrap sm:flex-nowrap items-center gap-3">
              <Button href="/work" variant="primary" size="md" className="px-4 py-2.5 whitespace-nowrap">
                View Work
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button href="/configurator" variant="outline" size="md" className="px-4 py-2.5 whitespace-nowrap">
                Open Configurator
              </Button>
            </div>
          </div>

          <div className="w-full">
            <ConfiguratorEmbed loading="eager" />
          </div>
        </FadeIn>
      </Section>

      {/* 2. Capabilities Strip */}
      <Section bleed className="py-0 md:py-0 lg:py-0">
        <div className="bg-background py-5 page-gutter text-sm font-mono overflow-x-auto">
          <div className="flex items-center gap-6 min-w-[600px] text-muted-foreground">
            <span className="flex items-center text-foreground font-bold tracking-wider uppercase shrink-0">
              <Terminal className="w-4 h-4 mr-2 text-accent" />
              CAPABILITIES
            </span>
            {CAPABILITIES.map((cap, idx) => (
              <span key={idx} className="flex items-center space-x-2 shrink-0">
                <span className="text-border">/</span>
                <span>{cap}</span>
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. Media Backdrop — Hero Reel (placeholder for video/animation) */}
      <Section bleed className="py-0 md:py-0 lg:py-0">
        <div className="relative w-full aspect-video min-h-[480px] overflow-hidden bg-muted dark:bg-black">
          {/* Media slot — swap src for your video/image when ready */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5 dark:to-black/80 z-10" />
          {/* Placeholder backdrop — replace with <video> or <Image> */}
          <div className="absolute inset-0 bg-muted dark:bg-[#0a0a0a]" />

          {/* Overlaid text — Nothing style: bottom-left anchored */}
          <div className="absolute bottom-0 left-0 right-0 z-20 p-8 md:p-14">
            <FadeIn>
              <div className="max-w-4xl space-y-3">
                <h2 className="text-[4rem] font-sans font-bold text-foreground leading-tight">
                  13 Cinema Robots.
                </h2>
                <p className="text-xl font-mono text-muted-foreground">
                  CAD to render-ready in weeks, not months.
                </p>
                <div className="pt-2">
                  <Button
                    href="/work/camera-control-cinema-robots"
                    variant="outline"
                    size="md"
                    className="dark:bg-[#141414] dark:border-white/40 dark:text-white dark:hover:bg-white dark:hover:text-black dark:hover:border-white"
                  >
                    View
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* 4. Media Backdrop — Client Reviews */}
      {clientReviews.length > 0 && (
        <Section bleed className="py-0 md:py-0 lg:py-0">
          <div className="relative w-full overflow-hidden bg-card dark:bg-black">
            {/* Media slot — place a dark product image/video here */}
            <div className="absolute inset-0 bg-card dark:bg-[#080808]" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/5 dark:from-black/70 via-transparent dark:via-black/30 to-transparent z-10" />

            <ClientReviewRotator reviews={clientReviews} />
          </div>
        </Section>
      )}

      {/* 5. Media Backdrop — Simbridge */}
      <Section bleed className="py-0 md:py-0 lg:py-0">
        <div className="relative w-full aspect-video min-h-[480px] overflow-hidden bg-muted dark:bg-black">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5 dark:to-black/80 z-10" />
          <div className="absolute inset-0 bg-muted dark:bg-[#060606]" />

          <div className="absolute bottom-0 left-0 right-0 z-20 p-8 md:p-14">
            <FadeIn>
              <div className="max-w-4xl space-y-3">
                <h2 className="text-[4rem] font-sans font-bold text-foreground leading-tight">
                  Real to sim.
                </h2>
                <p className="text-xl font-mono text-muted-foreground">
                  Photorealistic articulated appliances for Isaac Sim and MuJoCo.
                </p>
                <div className="pt-2">
                  <Button
                    href="/work/simbridge-simulation-assets"
                    variant="outline"
                    size="md"
                    className="dark:bg-[#141414] dark:border-white/40 dark:text-white dark:hover:bg-white dark:hover:text-black dark:hover:border-white"
                  >
                    View
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* 6. Featured Work Grid */}
      <Section bleed className="py-0 md:py-0 lg:py-0">
        <div className="page-gutter pt-14 pb-16 md:pt-20 md:pb-24 space-y-12">
          <FadeIn>
            <h2 className="text-[4rem] font-sans font-bold text-foreground">
              Work
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, idx) => (
              <FadeIn key={project.slug} delay={idx * 0.1} className="h-full">
                <WorkCard project={project} priority={idx === 0} />
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <Button href="/work" variant="outline" size="md">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </FadeIn>
        </div>
      </Section>

      {/* 7. Contact CTA */}
      <Section bleed className="py-0 md:py-0 lg:py-0">
        <FadeIn className="w-full text-center space-y-6 bg-background page-gutter pt-14 pb-16 md:pt-20 md:pb-24">
          <h2 className="text-[4rem] font-sans font-bold text-foreground">
            Ready to visualize?
          </h2>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Button href="/contact" variant="primary" size="lg">
              Start a Project
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button href="/pricing" variant="outline" size="lg">
              Pricing
            </Button>
          </div>
        </FadeIn>
      </Section>
    </div>
  );
}
