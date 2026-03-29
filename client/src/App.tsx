import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ErrorBoundary } from "@/components/layout/error-boundary";
import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";

// Lazy load route components
const NotFound = lazy(() => import("@/pages/not-found").then(m => ({ default: m.NotFound })));
const LandingPage = lazy(() => import("@/pages/landing").then(m => ({ default: m.LandingPage })));
const AuthPage = lazy(() => import("@/pages/auth-page").then(m => ({ default: m.AuthPage })));
const CandidateDashboard = lazy(() => import("@/pages/candidate-dashboard").then(m => ({ default: m.CandidateDashboard })));
const AgentDashboard = lazy(() => import("@/pages/agent-dashboard").then(m => ({ default: m.AgentDashboard })));
const EmployerDashboard = lazy(() => import("@/pages/employer-dashboard").then(m => ({ default: m.EmployerDashboard })));
const AdminDashboard = lazy(() => import("@/pages/admin-dashboard").then(m => ({ default: m.AdminDashboard })));

function ProtectedRoute({ component: Component, allowedRoles }: { component: any, allowedRoles?: string[] }) {
  const { user, isLoading } = useAuth();
  const [_, setLocation] = useLocation();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-gov-blue" /></div>;
  }

  if (!user) {
    setLocation("/auth");
    return null;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    setLocation("/");
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-gov-blue focus:text-white font-semibold"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1" data-testid="main-content">
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-gov-blue" /></div>}>
          <Switch>
          <Route path="/" component={LandingPage} />
          <Route path="/auth" component={AuthPage} />
          <Route path="/candidate-dashboard">
            <ProtectedRoute component={CandidateDashboard} allowedRoles={["candidate"]} />
          </Route>
          <Route path="/agent-dashboard">
            <ProtectedRoute component={AgentDashboard} allowedRoles={["agent"]} />
          </Route>
          <Route path="/employer-dashboard">
            <ProtectedRoute component={EmployerDashboard} allowedRoles={["employer"]} />
          </Route>
          <Route path="/admin-dashboard">
            <ProtectedRoute component={AdminDashboard} allowedRoles={["admin"]} />
          </Route>
          <Route component={NotFound} />
        </Switch>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
