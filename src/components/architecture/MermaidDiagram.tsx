"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MinusIcon, PlusIcon, RotateCcwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MermaidDiagramProps = {
  chart: string;
  title: string;
  className?: string;
};

let mermaidInitialized = false;

async function getMermaid() {
  const mermaid = (await import("mermaid")).default;

  if (!mermaidInitialized) {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "dark",
      themeVariables: {
        primaryColor: "#1e3a5f",
        primaryTextColor: "#e2e8f0",
        primaryBorderColor: "#3b82f6",
        lineColor: "#93c5fd",
        secondaryColor: "#243b63",
        tertiaryColor: "#13233f",
        background: "#0f1a2d",
        mainBkg: "#1a2d4d",
        nodeBorder: "#3b82f6",
        clusterBkg: "#13233f",
        titleColor: "#f8fafc",
        edgeLabelBackground: "#13233f",
      },
      flowchart: {
        curve: "basis",
        htmlLabels: true,
        padding: 12,
      },
    });
    mermaidInitialized = true;
  }

  return mermaid;
}

export function MermaidDiagram({ chart, title, className }: MermaidDiagramProps) {
  const autoId = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      if (!containerRef.current) {
        return;
      }

      setReady(false);
      setError(null);

      try {
        const mermaid = await getMermaid();
        const renderId = `mermaid-${autoId}-${Math.random().toString(36).slice(2, 8)}`;
        const { svg } = await mermaid.render(renderId, chart);

        if (cancelled || !containerRef.current) {
          return;
        }

        containerRef.current.innerHTML = svg;
        const svgEl = containerRef.current.querySelector("svg");
        if (svgEl) {
          svgEl.setAttribute("role", "img");
          svgEl.setAttribute("aria-label", title);
          svgEl.style.maxWidth = "100%";
          svgEl.style.height = "auto";
        }
        setReady(true);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Unable to render diagram."
          );
        }
      }
    }

    void renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [autoId, chart, title]);

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs tracking-wide text-muted-foreground uppercase">
          Architecture diagram
        </p>
        <div className="flex items-center gap-1" role="group" aria-label="Diagram zoom">
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            aria-label="Zoom out"
            onClick={() => setZoom((value) => Math.max(0.75, Number((value - 0.1).toFixed(2))))}
          >
            <MinusIcon />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            aria-label="Reset zoom"
            onClick={() => setZoom(1)}
          >
            <RotateCcwIcon />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            aria-label="Zoom in"
            onClick={() => setZoom((value) => Math.min(1.75, Number((value + 0.1).toFixed(2))))}
          >
            <PlusIcon />
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border/60 bg-[#0f1a2d] p-4">
        {!ready && !error ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Loading diagram…
          </p>
        ) : null}
        {error ? (
          <p className="py-6 text-sm text-destructive" role="alert">
            Diagram failed to render: {error}
          </p>
        ) : null}
        <div
          ref={containerRef}
          className={cn(
            "min-w-0 origin-top-left transition-transform duration-200 [&_svg]:mx-auto",
            !ready && "sr-only"
          )}
          style={{ transform: `scale(${zoom})` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Tip: scroll horizontally on smaller screens, or use zoom controls for readability.
      </p>
    </div>
  );
}
