// components/calendly-inline-widget.tsx
"use client";

import { useEffect } from "react";

export function CalendlyInlineWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      className="calendly-inline-widget w-full"
      data-url="https://calendly.com/hello_chakor/30min"
      style={{ minWidth: "320px", height: "700px" }}
    />
  );
}