import type { ReactNode } from "react";
import {
  Building2, Compass, Users, DollarSign, Globe, Package, Cpu, Handshake, Swords,
  Target, Leaf, Heart, Newspaper, LineChart, ShieldCheck, MapPin, HardHat,
  GraduationCap, Star, Wallet, Share2, Phone,
} from "lucide-react";

export interface IntelField {
  key: string;
  label: string;
  format?: "url" | "video" | "rating" | "list" | "paragraph" | "auto";
}

export interface IntelSection {
  id: string;
  title: string;
  icon: (props: { className?: string }) => ReactNode;
  fields: IntelField[];
}

export function buildIntelligenceSections(profile?: Record<string, unknown>): IntelSection[] {
  void profile; // fields resolved by consumer
  return [
    { id: "identity", title: "Company Identity", icon: Building2, fields: [
      { key: "name", label: "Legal name" },
      { key: "short_name", label: "Short name" },
      { key: "category", label: "Category" },
      { key: "nature_of_company", label: "Nature" },
      { key: "incorporation_year", label: "Founded" },
    ]},
    { id: "overview", title: "Overview & Vision", icon: Compass, fields: [
      { key: "overview_text", label: "Overview", format: "paragraph" },
      { key: "vision_statement", label: "Vision", format: "paragraph" },
      { key: "mission_statement", label: "Mission", format: "paragraph" },
      { key: "core_values", label: "Core values", format: "list" },
      { key: "history_timeline", label: "History", format: "list" },
    ]},
    { id: "leadership", title: "Leadership", icon: Users, fields: [
      { key: "ceo_name", label: "CEO" },
      { key: "ceo_linkedin_url", label: "CEO LinkedIn", format: "url" },
      { key: "key_leaders", label: "Key leaders", format: "list" },
      { key: "board_members", label: "Board members", format: "list" },
      { key: "warm_intro_pathways", label: "Warm intro pathways", format: "list" },
      { key: "decision_maker_access", label: "Decision maker access" },
    ]},
    { id: "funding", title: "Funding & Financials", icon: DollarSign, fields: [
      { key: "annual_revenue", label: "Annual revenue" },
      { key: "annual_profit", label: "Annual profit" },
      { key: "revenue_mix", label: "Revenue mix" },
      { key: "valuation", label: "Valuation" },
      { key: "yoy_growth_rate", label: "YoY growth" },
      { key: "profitability_status", label: "Profitability" },
      { key: "key_investors", label: "Investors", format: "list" },
      { key: "recent_funding_rounds", label: "Recent rounds" },
      { key: "total_capital_raised", label: "Total raised" },
    ]},
    { id: "global", title: "Global Presence", icon: Globe, fields: [
      { key: "headquarters_address", label: "HQ" },
      { key: "operating_countries", label: "Countries", format: "list" },
      { key: "office_count", label: "Office count" },
      { key: "office_locations", label: "Offices", format: "list" },
      { key: "employee_size", label: "Employees" },
    ]},
    { id: "products", title: "Products & Services", icon: Package, fields: [
      { key: "offerings_description", label: "Offerings", format: "list" },
      { key: "pain_points_addressed", label: "Pain points addressed", format: "list" },
      { key: "focus_sectors", label: "Focus sectors", format: "list" },
      { key: "top_customers", label: "Top customers", format: "list" },
      { key: "product_pipeline", label: "Pipeline", format: "list" },
    ]},
    { id: "tech", title: "Technology Stack", icon: Cpu, fields: [
      { key: "tech_stack", label: "Stack", format: "list" },
      { key: "ai_ml_adoption_level", label: "AI/ML adoption" },
      { key: "r_and_d_investment", label: "R&D investment" },
      { key: "intellectual_property", label: "IP", format: "list" },
      { key: "cybersecurity_posture", label: "Cybersecurity", format: "list" },
      { key: "tech_adoption_rating", label: "Tech adoption rating" },
    ]},
    { id: "partners", title: "Partnerships & Ecosystem", icon: Handshake, fields: [
      { key: "technology_partners", label: "Technology partners", format: "list" },
      { key: "partnership_ecosystem", label: "Ecosystem", format: "list" },
      { key: "industry_associations", label: "Associations", format: "list" },
    ]},
    { id: "competitive", title: "Competitive Landscape", icon: Swords, fields: [
      { key: "key_competitors", label: "Key competitors", format: "list" },
      { key: "market_share_percentage", label: "Market share" },
      { key: "competitive_advantages", label: "Advantages", format: "list" },
      { key: "weaknesses_gaps", label: "Weaknesses", format: "list" },
      { key: "benchmark_vs_peers", label: "Benchmark vs peers", format: "list" },
    ]},
    { id: "market", title: "Market Opportunity", icon: Target, fields: [
      { key: "tam", label: "TAM" },
      { key: "sam", label: "SAM" },
      { key: "som", label: "SOM" },
      { key: "future_projections", label: "Projections" },
      { key: "strategic_priorities", label: "Strategic priorities", format: "list" },
      { key: "go_to_market_strategy", label: "GTM strategy", format: "list" },
      { key: "innovation_roadmap", label: "Innovation roadmap", format: "list" },
    ]},
    { id: "value", title: "Core Value Proposition & ESG", icon: Leaf, fields: [
      { key: "core_value_proposition", label: "Value proposition", format: "list" },
      { key: "unique_differentiators", label: "Differentiators", format: "list" },
      { key: "esg_ratings", label: "ESG", format: "list" },
      { key: "carbon_footprint", label: "Carbon footprint" },
      { key: "ethical_sourcing", label: "Ethical sourcing", format: "list" },
      { key: "sustainability_csr", label: "Sustainability / CSR", format: "list" },
    ]},
    { id: "culture", title: "Culture & Work Life", icon: Heart, fields: [
      { key: "work_culture_summary", label: "Work culture" },
      { key: "manager_quality", label: "Manager quality" },
      { key: "psychological_safety", label: "Psychological safety" },
      { key: "feedback_culture", label: "Feedback culture", format: "list" },
      { key: "diversity_inclusion_score", label: "Diversity & inclusion" },
      { key: "ethical_standards", label: "Ethical standards" },
      { key: "burnout_risk", label: "Burnout risk" },
      { key: "mission_clarity", label: "Mission clarity" },
    ]},
    { id: "news", title: "Recent News & Milestones", icon: Newspaper, fields: [
      { key: "recent_news", label: "Recent news", format: "list" },
      { key: "awards_recognitions", label: "Awards", format: "list" },
      { key: "event_participation", label: "Events", format: "list" },
    ]},
    { id: "sales", title: "Sales & Customer Metrics", icon: LineChart, fields: [
      { key: "sales_motion", label: "Sales motion" },
      { key: "customer_concentration_risk", label: "Customer concentration risk" },
      { key: "customer_testimonials", label: "Testimonials", format: "list" },
      { key: "case_studies", label: "Case studies", format: "list" },
      { key: "exit_strategy_history", label: "Exit history" },
    ]},
    { id: "risk", title: "Risk & Compliance", icon: ShieldCheck, fields: [
      { key: "regulatory_status", label: "Regulatory", format: "list" },
      { key: "legal_issues", label: "Legal issues", format: "list" },
      { key: "supply_chain_dependencies", label: "Supply chain", format: "list" },
      { key: "geopolitical_risks", label: "Geopolitical", format: "list" },
      { key: "macro_risks", label: "Macro risks", format: "list" },
      { key: "layoff_history", label: "Layoff history" },
      { key: "crisis_behavior", label: "Crisis behavior" },
    ]},
    { id: "location", title: "Work Location & Commute", icon: MapPin, fields: [
      { key: "remote_policy_details", label: "Remote policy" },
      { key: "typical_hours", label: "Typical hours" },
      { key: "overtime_expectations", label: "Overtime" },
      { key: "weekend_work", label: "Weekend work" },
      { key: "flexibility_level", label: "Flexibility", format: "list" },
      { key: "location_centrality", label: "Centrality" },
      { key: "public_transport_access", label: "Public transport", format: "list" },
      { key: "cab_policy", label: "Cab policy", format: "list" },
      { key: "airport_commute_time", label: "Airport commute" },
      { key: "office_zone_type", label: "Zone type" },
    ]},
    { id: "safety", title: "Safety & Wellbeing", icon: HardHat, fields: [
      { key: "area_safety", label: "Area safety", format: "list" },
      { key: "safety_policies", label: "Safety policies", format: "list" },
      { key: "infrastructure_safety", label: "Infrastructure", format: "list" },
      { key: "emergency_preparedness", label: "Emergency prep", format: "list" },
      { key: "health_support", label: "Health support", format: "list" },
    ]},
    { id: "growth", title: "Career Growth & Learning", icon: GraduationCap, fields: [
      { key: "training_spend", label: "Training spend" },
      { key: "onboarding_quality", label: "Onboarding" },
      { key: "learning_culture", label: "Learning culture", format: "list" },
      { key: "mentorship_availability", label: "Mentorship", format: "list" },
      { key: "internal_mobility", label: "Internal mobility" },
      { key: "promotion_clarity", label: "Promotion clarity" },
      { key: "tools_access", label: "Tools access", format: "list" },
      { key: "role_clarity", label: "Role clarity" },
      { key: "early_ownership", label: "Early ownership" },
      { key: "cross_functional_exposure", label: "Cross-functional exposure", format: "list" },
      { key: "exit_opportunities", label: "Exit opportunities", format: "list" },
      { key: "skill_relevance", label: "Skill relevance" },
      { key: "global_exposure", label: "Global exposure", format: "list" },
    ]},
    { id: "brand", title: "Brand & Reputation", icon: Star, fields: [
      { key: "brand_value", label: "Brand value" },
      { key: "brand_sentiment_score", label: "Sentiment" },
      { key: "client_quality", label: "Client quality", format: "list" },
      { key: "external_recognition", label: "External recognition" },
      { key: "network_strength", label: "Network strength", format: "list" },
    ]},
    { id: "comp", title: "Compensation & Benefits", icon: Wallet, fields: [
      { key: "leave_policy", label: "Leave policy", format: "list" },
      { key: "family_health_insurance", label: "Family health insurance", format: "list" },
      { key: "relocation_support", label: "Relocation", format: "list" },
      { key: "lifestyle_benefits", label: "Lifestyle benefits", format: "list" },
      { key: "hiring_velocity", label: "Hiring velocity", format: "list" },
      { key: "employee_turnover", label: "Turnover" },
      { key: "avg_retention_tenure", label: "Avg tenure" },
      { key: "diversity_metrics", label: "Diversity metrics", format: "list" },
    ]},
    { id: "digital", title: "Digital Presence & Ratings", icon: Share2, fields: [
      { key: "website_url", label: "Website", format: "url" },
      { key: "linkedin_url", label: "LinkedIn", format: "url" },
      { key: "twitter_handle", label: "Twitter" },
      { key: "facebook_url", label: "Facebook", format: "url" },
      { key: "instagram_url", label: "Instagram", format: "url" },
      { key: "marketing_video_url", label: "Marketing video", format: "video" },
      { key: "website_quality", label: "Website quality" },
      { key: "website_rating", label: "Website rating", format: "rating" },
      { key: "website_traffic_rank", label: "Traffic rank" },
      { key: "social_media_followers", label: "Social followers" },
      { key: "glassdoor_rating", label: "Glassdoor", format: "rating" },
      { key: "indeed_rating", label: "Indeed", format: "rating" },
      { key: "google_rating", label: "Google", format: "rating" },
    ]},
    { id: "contact", title: "Contact Information", icon: Phone, fields: [
      { key: "primary_contact_email", label: "Email" },
      { key: "primary_phone_number", label: "Phone" },
      { key: "contact_person_name", label: "Contact person" },
      { key: "contact_person_title", label: "Title" },
      { key: "contact_person_email", label: "Contact email" },
      { key: "contact_person_phone", label: "Contact phone" },
    ]},
  ];
}
