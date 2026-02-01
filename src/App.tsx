import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import OmOs from "./pages/OmOs";
import Projekter from "./pages/Projekter";
import Job from "./pages/Job";
import Kontakt from "./pages/Kontakt";
import Privatlivspolitik from "./pages/Privatlivspolitik";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/om-os" element={<OmOs />} />
          <Route path="/projekter" element={<Projekter />} />
          <Route path="/job" element={<Job />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/privatlivspolitik" element={<Privatlivspolitik />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
