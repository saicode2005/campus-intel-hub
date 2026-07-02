import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Lock } from "lucide-react";
import { useCompany } from "@/context/CompanyContext";
import { getCompanyById, type DashboardSkill } from "@/lib/companyData";
import { SKILL_TOPICS } from "@/data/skillTopics";
import { CompanyLogo } from "@/components/CompanyLogo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/company/skills")({
  component: SkillIntelligence,
});

const BLOOM_META: Record<DashboardSkill["bloom"], { label: string; hex: string; tint: string }> = {
  CU: { label: "Recall", hex: "#3b82f6", tint: "bg-blue-50 text-blue-700 border-blue-200" },
  AP: { label: "Apply", hex: "#22c55e", tint: "bg-green-50 text-green-700 border-green-200" },
  AS: { label: "Analyze", hex: "#eab308", tint: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  EV: { label: "Evaluate", hex: "#ef4444", tint: "bg-red-50 text-red-700 border-red-200" },
  CR: { label: "Create", hex: "#a855f7", tint: "bg-purple-50 text-purple-700 border-purple-200" },
};

const CRIT_META: Record<DashboardSkill["criticality"], string> = {
  Critical: "bg-red-50 text-red-700 border-red-200",
  Important: "bg-amber-50 text-amber-700 border-amber-200",
  Baseline: "bg-slate-50 text-slate-700 border-slate-200",
};

function SkillCard({ skill }: { skill: DashboardSkill }) {
  const [open, setOpen] = useState(false);
  const bloom = BLOOM_META[skill.bloom];
  const crit = CRIT_META[skill.criticality];
  const topics = SKILL_TOPICS[skill.id] ?? [];

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-heading font-semibold text-sm sm:text-base text-foreground truncate">{skill.name}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium", bloom.tint)}>
              {skill.bloom} · {bloom.label}
            </span>
            <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium", crit)}>
              {skill.criticality}
            </span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-heading text-lg font-semibold" style={{ color: bloom.hex }}>
            {skill.requiredLevel}<span className="text-xs text-muted-foreground">/10</span>
          </div>
        </div>
      </div>

      <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${skill.requiredLevel * 10}%`, backgroundColor: bloom.hex }} />
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#2563eb] hover:underline"
      >
        {open ? "Hide roadmap" : "Show 10-level roadmap"}
        {open ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
      </button>

      {open && (
        <ol className="mt-3 space-y-1.5">
          {topics.map((topic, i) => {
            const level = i + 1;
            const locked = level > skill.requiredLevel;
            return (
              <li
                key={level}
                className={cn(
                  "flex items-start gap-2 rounded-md px-2 py-1.5 text-xs",
                  locked ? "bg-slate-50 text-slate-400" : "bg-white text-foreground",
                )}
              >
                <span
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold"
                  style={locked ? { backgroundColor: "#e2e8f0", color: "#94a3b8" } : { backgroundColor: bloom.hex, color: "white" }}
                >
                  {level}
                </span>
                <span className="flex-1">{topic}</span>
                {locked && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                    <Lock className="h-3 w-3" /> Beyond scope
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function SkillIntelligence() {
  const { selected, hydrated } = useCompany();
  const data = useMemo(() => (selected ? getCompanyById(selected.companyId) : null), [selected]);

  if (!hydrated || !data) return null;
  const skills = [...data.skills].sort((a, b) => b.requiredLevel - a.requiredLevel);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex items-center gap-3">
        <CompanyLogo name={data.profile.name} websiteUrl={data.profile.websiteUrl} fallbackUrl={data.profile.logoUrl} size={40} />
        <h1 className="font-heading text-lg sm:text-xl font-semibold">{data.profile.name} — Skill Intelligence</h1>
      </div>

      <div className="mt-5 rounded-xl border border-border bg-card p-4">
        <p className="text-xs font-medium text-muted-foreground mb-2">Bloom's cognitive levels</p>
        <div className="grid grid-cols-5 gap-2">
          {(Object.keys(BLOOM_META) as DashboardSkill["bloom"][]).map((k) => {
            const m = BLOOM_META[k];
            return (
              <div key={k} className={cn("rounded-lg border px-2 py-2 text-center", m.tint)}>
                <div className="text-xs font-semibold">{k}</div>
                <div className="text-[10px]">{m.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {(["Critical", "Important", "Baseline"] as const).map((c) => (
          <div key={c} className={cn("rounded-lg border px-3 py-2 text-xs font-medium", CRIT_META[c])}>
            {c}
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        {skills.map((s) => (
          <SkillCard key={s.id} skill={s} />
        ))}
      </div>
    </div>
  );
}
