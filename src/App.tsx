import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Livros from "./pages/Livros";
import Louvores from "./pages/Louvores";
import Hidratacao from "./pages/Hidratacao";
import Fuscas from "./pages/Fuscas";
import Distancia from "./pages/Distancia";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/livros" element={<Livros />} />
          <Route path="/louvores" element={<Louvores />} />
          <Route path="/hidratacao" element={<Hidratacao />} />
          <Route path="/fuscas" element={<Fuscas />} />
          <Route path="/distancia" element={<Distancia />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
