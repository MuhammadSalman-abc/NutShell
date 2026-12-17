"use client";

import { useEffect, useState } from "react";

const IntroLoader = (): React.ReactElement | null => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2600);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div aria-label="Loading portfolio" className="intro-loader" role="status">
      <div className="loader-scene" aria-hidden="true">
        <div className="loader-aura" />
        <div className="loader-orbit orbit-a" />
        <div className="loader-orbit orbit-b" />
        <div className="loader-orbit orbit-c" />
        <div className="loader-lightning bolt-one" />
        <div className="loader-lightning bolt-two" />
        <div className="loader-core"><i /><i /><i /></div>
      </div>
      <p><span /> Loading experience</p>
    </div>
  );
};

export { IntroLoader };
