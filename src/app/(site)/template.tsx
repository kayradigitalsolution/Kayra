"use client";

import { useEffect, useState } from "react";

type KWindow = Window & { __kayraIntroDone?: boolean };

/** Re-mounts on every navigation: a navy curtain lifts and the page eases in. */
export default function Template({ children }: { children: React.ReactNode }) {
  // On the first (server-rendered) load the Preloader handles the intro, so this is false
  // during hydration. On client-side navigations it is true from the very first render.
  const [curtain, setCurtain] = useState(
    () => typeof window !== "undefined" && Boolean((window as KWindow).__kayraIntroDone),
  );

  useEffect(() => {
    if (!curtain) return;
    const id = window.setTimeout(() => setCurtain(false), 1000);
    return () => window.clearTimeout(id);
  }, [curtain]);

  return (
    <>
      {curtain && <div className="page-curtain" aria-hidden />}
      <div className="page-enter">{children}</div>
    </>
  );
}
