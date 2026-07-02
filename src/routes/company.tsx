import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useCompany } from "@/context/CompanyContext";

export const Route = createFileRoute("/company")({
  component: AppLayout,
});

function AppLayout() {
  const { selected, hydrated } = useCompany();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (hydrated && !selected) {
      void navigate({ to: "/" });
    }
  }, [hydrated, selected, navigate]);

  useEffect(() => {
    if (pathname === "/company" || pathname === "/company/") {
      void navigate({ to: "/company/intelligence", replace: true });
    }
  }, [pathname, navigate]);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-white">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 flex h-12 items-center gap-2 border-b border-border bg-white px-3">
            <SidebarTrigger />
            <nav className="text-xs text-muted-foreground flex items-center gap-1.5 min-w-0">
              <Link to="/" className="hover:text-foreground">Companies</Link>
              <span>/</span>
              <span className="text-foreground truncate">{selected?.companyName ?? "…"}</span>
            </nav>
          </header>
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
