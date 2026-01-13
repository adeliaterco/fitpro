import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { FavoritesProvider } from "@/contexts/FavoritesContext";
import { BiotipoProvider } from "@/contexts/BiotipoContext";
import { AppLayout } from "@/components/layout/AppLayout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Entrenamientos from "./pages/Entrenamientos";
import BiotipoTest from "./pages/BiotipoTest";
import PlantillasEntrenamiento from "./pages/PlantillasEntrenamiento";
import EjerciciosGifs from "./pages/EjerciciosGifs";
import AirFryer from "./pages/AirFryer";
import Viandas from "./pages/Viandas";
import Pasteles from "./pages/Pasteles";
import Favoritos from "./pages/Favoritos";
import Buscar from "./pages/Buscar";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
      
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/entrenamientos" element={<Entrenamientos />} />
        <Route path="/entrenamientos/biotipo" element={<BiotipoTest />} />
        <Route path="/entrenamientos/plantillas" element={<PlantillasEntrenamiento />} />
        <Route path="/entrenamientos/ejercicios" element={<EjerciciosGifs />} />
        <Route path="/entrenamientos/periodizacion" element={<Entrenamientos />} />
        <Route path="/entrenamientos/desafio" element={<Entrenamientos />} />
        <Route path="/entrenamientos/suplementos" element={<Entrenamientos />} />
        <Route path="/entrenamientos/macros" element={<Entrenamientos />} />
        <Route path="/entrenamientos/progreso" element={<Entrenamientos />} />
        <Route path="/air-fryer" element={<AirFryer />} />
        <Route path="/viandas" element={<Viandas />} />
        <Route path="/pasteles" element={<Pasteles />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/buscar" element={<Buscar />} />
      </Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <FavoritesProvider>
        <BiotipoProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </TooltipProvider>
        </BiotipoProvider>
      </FavoritesProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
