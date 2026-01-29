import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ExecutiveSummary from "./pages/ExecutiveSummary";
import Technology from "./pages/Technology";
import AQIDashboard from "./pages/AQIDashboard";
import Implementation from "./pages/Implementation";
import Auth from "./pages/Auth";
import Contact from "./pages/Contact";
import Financial from "./pages/investor/Financial";
import InvestorPortal from "./pages/investor/Portal";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

import ProblemStatement from "./pages/ProblemStatement";
import ScientificBasis from "./pages/ScientificBasis";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/executive-summary" element={<ExecutiveSummary />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/problem-statement" element={<ProblemStatement />} />
          <Route path="/scientific-basis" element={<ScientificBasis />} />
          <Route path="/aqi-dashboard" element={<AQIDashboard />} />
          <Route path="/implementation" element={<Implementation />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/investor/financial" element={<Financial />} />
          <Route path="/investor/portal" element={<InvestorPortal />} />
          <Route path="/investor/calculator" element={<Financial />} />
          <Route path="/investor/documents" element={<InvestorPortal />} />
          <Route path="/investor/nda" element={<InvestorPortal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
