import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Header, Footer, SmoothScrollProvider, SnowfallOverlay } from './components/layout';
import { PageTransition } from './components/ui';
import { AuthProvider, AuthPage } from './features/auth';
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
      <Route
        path="/studio/dossier"
        element={<PageTransition key="/studio/dossier"><DossierPage /></PageTransition>}
      />
      <Route
        path="/studio/cosmetics"
        element={<PageTransition key="/studio/cosmetics"><CosmeticsPage /></PageTransition>}
      />
      <Route path="/auth" element={<PageTransition key="/auth"><AuthPage /></PageTransition>} />
      <Route path="/dossier" element={<Navigate to="/studio/dossier" replace />} />
      <Route path="/cosmetics" element={<Navigate to="/studio/cosmetics" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function AppShell() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <SnowfallOverlay />
        {!isAuthPage && <Header />}
        <main className="w-full flex-1 bg-surface overflow-x-hidden">
          <AppRoutes />
        </main>
        {!isAuthPage && <Footer />}
      </div>
    </SmoothScrollProvider>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}
