import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard";
import InventoryPage from "@/pages/Inventory";
import InstallationPage from "@/pages/Installation";
import ProcurementPage from "@/pages/Procurement";
import RemovalRepairPage from "@/pages/RemovalRepair";
import ScrapPage from "@/pages/Scrap";
import FleetPage from "@/pages/Fleet";
import TelematicsPage from "@/pages/Telematics";
import VerificationPage from "@/pages/Verification";
import AnomaliesPage from "@/pages/Anomalies";
import ReportsPage from "@/pages/Reports";
import AuditTrailPage from "@/pages/AuditTrail";
import RBACPage from "@/pages/RBAC";
import SettingsPage from "@/pages/Settings";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/procurement" element={<ProcurementPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/installation" element={<InstallationPage />} />
            <Route path="/removal" element={<RemovalRepairPage />} />
            <Route path="/scrap" element={<ScrapPage />} />
            <Route path="/fleet" element={<FleetPage />} />
            <Route path="/telematics" element={<TelematicsPage />} />
            <Route path="/verification" element={<VerificationPage />} />
            <Route path="/anomalies" element={<AnomaliesPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/audit-trail" element={<AuditTrailPage />} />
            <Route path="/rbac" element={<RBACPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
