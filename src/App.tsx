import { Suspense } from "react";
import { Route, Routes, useRoutes, Navigate } from "react-router-dom";
import routes from "tempo-routes";
import Dashboard from "./pages/dashboard-new";
import Home from "./pages/home";
import MapPage from "./pages/map";
import PotholeDetection from "./pages/pothole-detection";
import { ProtectedRoute } from "./components/protected-route";
import { LoadingSpinner } from "./components/loading-spinner";

function App() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    }>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pothole-detection" element={<PotholeDetection />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}
      </>
    </Suspense >
  );
}

export default App;
