import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomePage from "@/pages/home";
import MBTITestPage from "@/pages/mbti-test";
import MBTIResultPage from "@/pages/mbti-result";
import EnneagramTestPage from "@/pages/enneagram-test";
import EnneagramResultPage from "@/pages/enneagram-result";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/mbti-test" component={MBTITestPage} />
      <Route path="/mbti-result" component={MBTIResultPage} />
      <Route path="/enneagram-test" component={EnneagramTestPage} />
      <Route path="/enneagram-result" component={EnneagramResultPage} />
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
