import { memo } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, MapPin, TrendingDown, TrendingUp, Users } from "lucide-react";
import { CompanyLogo } from "./CompanyLogo";
import { useCompany } from "@/context/CompanyContext";
import type { CompanySummary } from "@/lib/companyData";
import { isNullish } from "@/lib/companyData";
import { cn } from "@/lib/utils";

const TYPE_COLORS: Record<string, string> = {
  "Super Dream": "bg-[#7c3aed] text-white",
  Dream: "bg-[#2563eb] text-white",
  Standard: "bg-[#16a34a] text-white",
  Regular: "bg-[#d97706] text-white",
};

const NA = <span className="italic text-muted-foreground">not publicly available</span>;

function fieldOr(v: string) {
  return isNullish(v) ? NA : <>{v}</>;
}

export const CompanyCard = memo(function CompanyCard({ company }: { company: CompanySummary }) {
  const navigate = useNavigate();
  const { select } = useCompany();
  const negative = company.yoyGrowthRate.trim().startsWith("-");
  const typeClass = TYPE_COLORS[company.companyType] ?? "bg-slate-600 text-white";

  const handleClick = () => {
    select({
      companyId: company.companyId,
      companyName: company.name,
      logoUrl: company.logoUrl,
    });
    void navigate({ to: "/company/intelligence" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group relative flex flex-col gap-3 rounded-xl border border-border bg-card p-4 text-left transition hover:border-[#2563eb] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
    >
      <div className="flex items-start justify-between gap-3">
        <CompanyLogo name={company.name} websiteUrl={company.websiteUrl} fallbackUrl={company.logoUrl} size={44} />
        {company.companyType && (
          <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", typeClass)}>
            {company.companyType}
          </span>
        )}
      </div>
      <div>
        <h3 className="font-heading text-base font-semibold text-foreground leading-tight">{company.name}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">{company.shortName}</p>
      </div>
      <div className="space-y-1.5 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{fieldOr(company.headquarters)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{fieldOr(company.employeeSize)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {negative ? (
            <TrendingDown className="h-3.5 w-3.5 shrink-0 text-red-600" />
          ) : (
            <TrendingUp className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
          )}
          <span className={cn("truncate", negative && "text-red-600")}>{fieldOr(company.yoyGrowthRate)}</span>
        </div>
      </div>
      <ArrowRight className="absolute bottom-3 right-3 h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-[#2563eb]" />
    </button>
  );
});
