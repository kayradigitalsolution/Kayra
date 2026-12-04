"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => null });

class SceneBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error("Hero 3D scene failed to render; showing static background instead.", error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Lazy-loads the WebGL hero. If WebGL is unavailable or the scene errors, the
 * CSS gradient/orb fallback underneath remains visible.
 */
export function HeroCanvas() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) return;
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(() => setEnabled(true));
    else window.setTimeout(() => setEnabled(true), 200);
  }, []);

  return (
    <div className="absolute inset-0">
      {/* Static fallback — always present beneath the canvas */}
      <div
        aria-hidden
        className={`absolute right-[8%] top-1/2 hidden size-[420px] -translate-y-1/2 rounded-full transition-opacity duration-1000 lg:block ${ready ? "opacity-0" : "opacity-100"}`}
        style={{ background: "radial-gradient(circle at 35% 35%, #ff6b74 0%, #E53945 30%, rgba(229,57,69,0) 70%)", filter: "blur(10px)" }}
      />
      {enabled && (
        <SceneBoundary>
          <div className={`absolute inset-0 transition-opacity duration-[1600ms] ${ready ? "opacity-100" : "opacity-0"}`}>
            <HeroScene onReady={() => setReady(true)} />
          </div>
        </SceneBoundary>
      )}
    </div>
  );
}
