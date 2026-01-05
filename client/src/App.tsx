import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/layout/Navbar";
import Home from "@/pages/Home";
import FamilyTree from "@/pages/FamilyTree";
import HealthPlan from "@/pages/HealthPlan";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/family-tree" component={FamilyTree} />
      <Route path="/health-plan" component={HealthPlan} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
        <Navbar />
        <Router />
        <Toaster />
    </QueryClientProvider>
  );
}

export default App;
