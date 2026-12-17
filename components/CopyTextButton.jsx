"use client";

import { useState } from "react";
import { playStudioSfx } from "@/lib/studio-sound.js";

export default function CopyTextButton({ text, label = "Copy", copiedLabel = "Copied!" }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    playStudioSfx("tap");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <button
      type="button"
      className="btn btn-ghost btn-sm"
      onClick={onCopy}
      style={copied ? { borderColor: "var(--line-dot)", color: "var(--dot-text)" } : undefined}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
