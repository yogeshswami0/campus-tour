import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import CollegePage from "@/pages/CollegePage";
import Explore from "@/pages/Explore";
import Predictor from "@/pages/Predictor";
import Admin from "@/pages/Admin";
import Compare from "@/pages/Compare";
import Forum from "@/pages/Forum";
import Admissions from "@/pages/Admissions";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  // Simplified routing logic to prevent flickering
  // Only show Home for authenticated users, Landing for everyone else
  return (
    <Switch>
      <Route path="/" component={isAuthenticated ? Home : Landing} />
      <Route path="/explore" component={Explore} />
      <Route path="/college/:id" component={CollegePage} />
      <Route path="/predictor" component={Predictor} />
      <Route path="/compare" component={Compare} />
      <Route path="/forum" component={Forum} />
      <Route path="/admissions" component={Admissions} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
