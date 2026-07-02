import { createFileRoute } from "@tanstack/react-router";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ExternalLink, Linkedin, Youtube } from "lucide-react";
import { useCompany } from "@/context/CompanyContext";
import { getCompanyById, isNullish, splitItems, asString } from "@/lib/companyData";
import { buildIntelligenceSections, type IntelField } from "@/data/intelligenceData";
import { CompanyLogo } from "@/components/CompanyLogo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/company/intelligence")({
  component: CompanyIntelligence,
});

const NA_PILL = (
  <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
    Not Available
  </span>
);

function renderValue(value: unknown, format: IntelField["format"] = "auto"): ReactNode {
  if (isNullish(value)) return NA_PILL;
  const s = asString(value);

  if (format === "url" || /^https?:\/\//i.test(s)) {
    return (
      <a href={s} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#2563eb] hover:underline break-all">
        {s} <ExternalLink className="h-3 w-3" />
      </a>
    );
  }
  if (format === "video") {
    return (
      <a href={s} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#2563eb] hover:underline">
        <Youtube className="h-4 w-4" /> Watch video
      </a>
    );
  }
  if (format === "rating") {
    return <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">{s}</span>;
  }

  const items = splitItems(s);
  if (format === "list" || (format === "auto" && items.length > 1)) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {items.map((it, i) => (
          <span key={i} className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
            {it}
          </span>
        ))}
      </div>
    );
  }
  if (format === "paragraph") {
    return <p className="text-sm text-foreground leading-relaxed">{s}</p>;
  }
  return <span className="text-sm text-foreground">{s}</span>;
}

const FieldRow = memo(function FieldRow({ field, value }: { field: IntelField; value: unknown }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-4 py-2.5 border-b border-border last:border-0">
      <div className="sm:w-1/3 text-xs font-medium text-muted-foreground pt-0.5">{field.label}</div>
      <div className="sm:w-2/3 min-w-0">{renderValue(value, field.format)}</div>
    </div>
  );
});

const SectionCard = memo(function SectionCard({
  section,
  profile,
  innerRef,
}: {
  section: ReturnType<typeof buildIntelligenceSections>[number];
  profile: Record<string, unknown>;
  innerRef: (el: HTMLElement | null) => void;
}) {
  const Icon = section.icon;
  return (
    <section
      ref={innerRef}
      id={`section-${section.id}`}
      className="rounded-xl border border-border bg-card p-4 sm:p-5 scroll-mt-32"
    >
      <div className="flex items-center gap-2 mb-3">
        <Icon className="h-4 w-4 text-[#2563eb]" />
        <h2 className="font-heading text-base font-semibold text-foreground">{section.title}</h2>
        <span className="ml-auto text-xs text-muted-foreground">{section.fields.length}</span>
      </div>
      <div>
        {section.fields.map((f) => (
          <FieldRow key={f.key} field={f} value={profile[f.key]} />
        ))}
      </div>
    </section>
  );
});

function CompanyIntelligence() {
  const { selected, hydrated } = useCompany();
  const data = useMemo(() => (selected ? getCompanyById(selected.companyId) : null), [selected]);
  const sections = useMemo(() => buildIntelligenceSections(data?.profile.fields), [data]);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const tabsContainerRef = useRef<HTMLDivElement | null>(null);
  const isScrollingRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollToSection = useCallback((idx: number) => {
    const el = sectionRefs.current[idx];
    if (!el) return;
    isScrollingRef.current = true;
    setActiveIdx(idx);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => { isScrollingRef.current = false; }, 600);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (isScrollingRef.current) return;
      let current = 0;
      const y = window.scrollY + 200;
      sectionRefs.current.forEach((el, i) => {
        if (el && el.offsetTop <= y) current = i;
      });
      setActiveIdx(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const container = tabsContainerRef.current;
    const activeBtn = container?.querySelector<HTMLElement>(`[data-tab-idx="${activeIdx}"]`);
    if (container && activeBtn) {
      const target = activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
      container.scrollTo({ left: target, behavior: "smooth" });
    }
  }, [activeIdx]);

  if (!hydrated) return null;
  if (!data) return null;

  const p = data.profile;
  const fields = p.fields;
  const website = asString(fields.website_url) || p.websiteUrl;
  const linkedin = asString(fields.linkedin_url);

  return (
    <div>
      <div className="sticky top-12 z-20 bg-white border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-3">
          <CompanyLogo name={p.name} websiteUrl={website} fallbackUrl={p.logoUrl} size={40} />
          <div className="min-w-0 flex-1">
            <h1 className="font-heading text-base sm:text-lg font-semibold truncate">{p.name}</h1>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 mt-0.5">
              {p.category || "Company"}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            {!isNullish(website) && (
              <a href={website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-slate-50">
                <ExternalLink className="h-3.5 w-3.5" /> Website
              </a>
            )}
            {!isNullish(linkedin) && (
              <a href={linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-slate-50">
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
            )}
          </div>
        </div>
        <div ref={tabsContainerRef} className="overflow-x-auto scrollbar-none border-t border-border">
          <div className="mx-auto max-w-6xl px-4 flex gap-1 py-2 whitespace-nowrap">
            {sections.map((s, i) => (
              <button
                key={s.id}
                data-tab-idx={i}
                onClick={() => scrollToSection(i)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition",
                  activeIdx === i
                    ? "bg-[#EFF6FF] text-[#2563eb]"
                    : "text-muted-foreground hover:bg-slate-100 hover:text-foreground",
                )}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 space-y-4">
        {sections.map((s, i) => (
          <SectionCard
            key={s.id}
            section={s}
            profile={fields}
            innerRef={(el) => { sectionRefs.current[i] = el; }}
          />
        ))}
      </div>
    </div>
  );
}
