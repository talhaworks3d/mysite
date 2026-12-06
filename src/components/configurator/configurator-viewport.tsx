"use client";

import React, { useEffect, useState } from "react";
import { useConfigurator } from "./configurator-context";
import { ConfiguratorControls } from "./configurator-controls";
import { Maximize2, Minimize2 } from "lucide-react";

export function ConfiguratorViewport() {
  const { iframeRef, setIsReady } = useConfigurator();
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    const el = document.getElementById("configurator-viewport-container");
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(console.error);
    } else {
      document.exitFullscreen().catch(console.error);
    }
  };

  return (
    <div
      id="configurator-viewport-container"
      className="relative w-full aspect-video min-h-[480px] sm:min-h-[540px] md:min-h-[620px] lg:min-h-[680px] bg-neutral-950 border border-border overflow-hidden select-none shadow-lg"
    >
      {/* Bottom-left horizontal main controls + submenu */}
      <ConfiguratorControls />

      {/* Fullscreen toggle — bottom-right corner */}
      <button
        type="button"
        onClick={toggleFullscreen}
        className="absolute bottom-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-background/85 border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors backdrop-blur-md cursor-pointer"
        title="Toggle Viewport Fullscreen"
        aria-label="Toggle Viewport Fullscreen"
      >
        {isFullscreen ? (
          <Minimize2 className="w-4 h-4" />
        ) : (
          <Maximize2 className="w-4 h-4" />
        )}
      </button>

      {/* PlayCanvas Iframe */}
      <iframe
        ref={iframeRef}
        src="https://playcanv.as/apps/881852a9/index.html"
        title="Porsche 918 Spyder 3D Configurator Studio"
        onLoad={() => setIsReady(true)}
        className="w-full h-full border-0 relative z-10 pointer-events-auto"
        allow="fullscreen; xr-spatial-tracking"
        loading="eager"
      />
    </div>
  );
}
