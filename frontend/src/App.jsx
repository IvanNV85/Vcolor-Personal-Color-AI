import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Header, Footer, SmoothScrollProvider, SnowfallOverlay } from './components/layout';
import { PageTransition } from './components/ui';
import { AuthProvider, ProtectedRoute, AuthPage } from './features/auth';
import { LandingPage } from './features/landing';
import { StudioPage } from './features/color-analysis';
import { DossierPage } from './features/dossier';
import { CosmeticsPage } from './features/cosmetics';

function AppRoutes() {
  const location = useLocation();
  return (
    <Routes location={location}>
      <Route path="/" element={<PageTransition key="/"><LandingPage /></PageTransition>} />
      <Route path="/studio" element={<PageTransition key="/studio"><StudioPage /></PageTransition>} />
      <Route path="/auth" element={<PageTransition key="/auth"><AuthPage /></PageTransition>} />
      <Route
        path="/dossier"
        element={
          <ProtectedRoute>
            <PageTransition key="/dossier"><DossierPage /></PageTransition>
          </ProtectedRoute>
        }
      />
      <Route
        path="/cosmetics"
        element={
          <ProtectedRoute>
            <PageTransition key="/cosmetics"><CosmeticsPage /></PageTransition>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <SmoothScrollProvider>
            <div className="min-h-screen flex flex-col bg-surface text-on-surface">
              <SnowfallOverlay />
              <Header />
              <main className="w-full flex-1 bg-surface overflow-x-hidden">
                <AppRoutes />
              </main>
              <Footer />
            </div>
          </SmoothScrollProvider>
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}
