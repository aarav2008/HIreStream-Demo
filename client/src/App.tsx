import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider, useRole } from "@/hooks/use-role";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing";
import CandidateDashboard from "@/pages/candidate-dashboard";
import AgentDashboard from "@/pages/agent-dashboard";
import EmployerDashboard from "@/pages/employer-dashboard";
import AdminDashboard from "@/pages/admin-dashboard";

function AppContent() {
  const { role } = useRole();

  const renderPage = () => {
    switch (role) {
      case "candidate":
        return <CandidateDashboard />;
      case "agent":
        return <AgentDashboard />;
      case "employer":
        return <EmployerDashboard />;
      case "admin":
        return <AdminDashboard />;
      case "landing":
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1" data-testid="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={AppContent} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RoleProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </RoleProvider>
    </QueryClientProvider>
  );
}

export default App;
