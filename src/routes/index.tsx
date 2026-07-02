import { createFileRoute } from "@tanstack/react-router";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { getAllCompanies } from "@/lib/companyData";
import { CompanyCard } from "@/components/CompanyCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: Index,
});

const FILTERS = [
  { label: "All", value: "All", color: "bg-slate-800 text-white" },
  { label: "Super Dream", value: "Super Dream", color: "bg-[#7c3aed] text-white" },
  { label: "Dream", value: "Dream", color: "bg-[#2563eb] text-white" },
  { label: "Standard", value: "Standard", color: "bg-[#16a34a] text-white" },
  { label: "Regular", value: "Regular", color: "bg-[#d97706] text-white" },
] as const;

function Index() {
  const all = useMemo(() => getAllCompanies(), []);
  const [rawQuery, setRawQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [filter, setFilter] = useState<string>("All");

  useEffect(() => {
    const t = setTimeout(() => setDebounced(rawQuery), 200);
    return () => clearTimeout(t);
  }, [rawQuery]);

  const q = useDeferredValue(debounced).trim().toLowerCase();

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: all.length };
    for (const f of FILTERS) if (f.value !== "All") c[f.value] = all.filter((x) => x.companyType === f.value).length;
    return c;
  }, [all]);

  const filtered = useMemo(() => {
    return all.filter((c) => {
      if (filter !== "All" && c.companyType !== filter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.headquarters.toLowerCase().includes(q)
      );
    });
  }, [all, filter, q]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Sri Venkateswara College of Engineering Companies Research & Placement Analytics Portal
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your strategic edge for campus placements.
          </p>
          <div className="mt-6 relative max-w-2xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={rawQuery}
              onChange={(e) => setRawQuery(e.target.value)}
              placeholder="Search companies, industries, locations…"
              className="w-full rounded-lg border border-border bg-white pl-10 pr-10 py-2.5 text-sm outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
            />
            {rawQuery && (
              <button
                type="button"
                onClick={() => setRawQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium border transition",
                  active
                    ? f.color + " border-transparent"
                    : "bg-white text-foreground border-border hover:border-slate-400",
                )}
              >
                {f.label} <span className={cn("ml-1", active ? "opacity-80" : "text-muted-foreground")}>({counts[f.value] ?? 0})</span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 flex flex-col items-center justify-center text-center">
            <p className="text-sm text-muted-foreground">No companies match your filters.</p>
            <button
              onClick={() => { setFilter("All"); setRawQuery(""); }}
              className="mt-3 rounded-md bg-[#2563eb] px-4 py-2 text-sm font-medium text-white hover:bg-[#1d4ed8]"
            >
              Reset
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((c) => (
              <CompanyCard key={c.companyId} company={c} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
