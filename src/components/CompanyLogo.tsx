import { useState } from "react";
import { cn } from "@/lib/utils";

interface Props {
  name: string;
  websiteUrl?: string;
  fallbackUrl?: string;
  className?: string;
  size?: number;
}

function domainFromUrl(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function CompanyLogo({ name, websiteUrl, fallbackUrl, className, size = 40 }: Props) {
  const key = (import.meta as { env?: Record<string, string> }).env?.VITE_LOGO_DEV_PUBLISHABLE_KEY;
  const domain = websiteUrl ? domainFromUrl(websiteUrl) : null;
  const sources: string[] = [];
  if (domain && key) sources.push(`https://img.logo.dev/${domain}?token=${key}`);
  if (domain) sources.push(`https://logo.clearbit.com/${domain}`);
  if (fallbackUrl) sources.push(fallbackUrl);

  const [idx, setIdx] = useState(0);
  const src = sources[idx];

  if (!src) {
    return (
      <div
        className={cn("flex items-center justify-center rounded-md bg-slate-100 text-slate-600 font-heading font-semibold", className)}
        style={{ width: size, height: size, fontSize: size * 0.42 }}
        aria-label={name}
      >
        {name?.[0]?.toUpperCase() ?? "?"}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} logo`}
      width={size}
      height={size}
      className={cn("rounded-md object-contain bg-white", className)}
      style={{ width: size, height: size }}
      onError={() => setIdx((i) => i + 1)}
    />
  );
}
