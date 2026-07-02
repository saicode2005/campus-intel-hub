import { SEED_COMPANIES } from "@/data/seedCompanies";

export interface CompanySummary {
  companyId: number;
  name: string;
  shortName: string;
  logoUrl: string;
  category: string;
  companyType: string;
  incorporationYear: number | string;
  employeeSize: string;
  headquarters: string;
  operatingCountries: string;
  officeLocations: string;
  yoyGrowthRate: string;
  websiteUrl: string;
}

export interface CompanyProfile extends CompanySummary {
  fields: Record<string, unknown>;
}

export interface DashboardSkill {
  id: number;
  name: string;
  requiredLevel: number;
  proficiency: string;
  bloom: "CU" | "AP" | "AS" | "EV" | "CR";
  criticality: "Critical" | "Important" | "Baseline";
  difficulty: "EXPERT" | "ADVANCED" | "PRO" | "BEGINNER";
}

export const asString = (v: unknown): string => {
  if (v === null || v === undefined) return "";
  return String(v);
};

export const asRecord = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" ? (v as Record<string, unknown>) : {};

export const isNullish = (v: unknown): boolean => {
  const s = asString(v).trim().toLowerCase();
  return s === "" || s === "na" || s === "n/a" || s === "none" || s === "-" || s === "null" || s === "undefined";
};

export const splitItems = (v: unknown): string[] => {
  const s = asString(v);
  if (!s) return [];
  return s
    .split(/\n|;|•|\u2022/g)
    .map((x) => x.trim())
    .filter(Boolean);
};

export const titleCaseFromCode = (s: string): string =>
  s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export const scoreToDifficulty = (score: number): DashboardSkill["difficulty"] => {
  if (score >= 8) return "EXPERT";
  if (score >= 6) return "ADVANCED";
  if (score >= 4) return "PRO";
  return "BEGINNER";
};

export const proficiencyToBloom = (level: number): DashboardSkill["bloom"] => {
  if (level <= 2) return "CU";
  if (level <= 4) return "AP";
  if (level <= 6) return "AS";
  if (level <= 8) return "EV";
  return "CR";
};

export const scoreToCriticality = (score: number): DashboardSkill["criticality"] => {
  if (score >= 7) return "Critical";
  if (score >= 5) return "Important";
  return "Baseline";
};

export const normalizeCompanySummary = (short: Record<string, unknown>, companyId: number): CompanySummary => ({
  companyId,
  name: asString(short.name),
  shortName: asString(short.short_name),
  logoUrl: asString(short.logo_url),
  category: asString(short.category),
  companyType: asString(short.company_type),
  incorporationYear: (short.incorporation_year as number | string) ?? "",
  employeeSize: asString(short.employee_size),
  headquarters: asString(short.headquarters_address),
  operatingCountries: asString(short.operating_countries),
  officeLocations: asString(short.office_locations),
  yoyGrowthRate: asString(short.yoy_growth_rate),
  websiteUrl: asString(short.website_url),
});

export const normalizeCompanyProfile = (
  full: Record<string, unknown>,
  short: Record<string, unknown>,
  companyId: number,
): CompanyProfile => ({
  ...normalizeCompanySummary({ ...short, ...full }, companyId),
  fields: { ...full },
});

export const normalizeDashboardSkills = (
  skillLevels: Array<Record<string, unknown>>,
): DashboardSkill[] =>
  skillLevels.map((s) => {
    const level = Number(s.required_level ?? 0);
    return {
      id: Number(s.skill_set_id),
      name: asString(s.skill_set_name),
      requiredLevel: level,
      proficiency: asString(s.required_proficiency),
      bloom: proficiencyToBloom(level),
      criticality: scoreToCriticality(level),
      difficulty: scoreToDifficulty(level),
    };
  });

export const getAllCompanies = (): CompanySummary[] =>
  SEED_COMPANIES.map((c) => normalizeCompanySummary(c.short_json, c.company_id));

export const getCompanyById = (id: number) => {
  const raw = SEED_COMPANIES.find((c) => c.company_id === id);
  if (!raw) return null;
  return {
    summary: normalizeCompanySummary(raw.short_json, raw.company_id),
    profile: normalizeCompanyProfile(raw.full_json, raw.short_json, raw.company_id),
    skills: normalizeDashboardSkills(raw.skill_levels),
  };
};
