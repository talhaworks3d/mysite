import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

interface WorkCardProps {
  project: Project;
  priority?: boolean;
}

export function WorkCard({ project, priority = false }: WorkCardProps) {
  const displayName = project.client.replace(/\s*\([^)]*\)$/, "");

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col h-full border border-border bg-card hover:border-foreground transition-all duration-200"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/20 border-b border-border">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-background border border-border p-1.5 text-foreground">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
      <div className="p-5 flex items-center justify-between gap-4">
        <h3 className="text-xl font-sans font-semibold text-foreground tracking-tight group-hover:text-accent transition-colors">
          {displayName}
        </h3>
        <span className="text-sm font-mono text-muted-foreground shrink-0">
          {project.year}
        </span>
      </div>
    </Link>
  );
}
