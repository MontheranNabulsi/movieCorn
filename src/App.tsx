
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Room from "./pages/Room";
import Music from "./pages/Music";
import Social from "./pages/Social";
import Timeline from "./pages/Timeline";
import Market from "./pages/Market";
import Support from "./pages/Support";
import { AuthProvider } from "./hooks/useAuth";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AuthProvider>
        <Routes>
          <Route path="/" element={<Index key="browse" />} />
          <Route path="/tv" element={<Index key="tv" kind="series" />} />
          <Route path="/movies" element={<Index key="movies" kind="movie" />} />
          <Route path="/room" element={<Room />} />
          <Route path="/music" element={<Music />} />
          <Route path="/social" element={<Social />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/market" element={<Market />} />
          <Route path="/support" element={<Support />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Index />} />
        </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
