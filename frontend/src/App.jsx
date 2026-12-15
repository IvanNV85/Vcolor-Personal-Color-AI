import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { SmoothScrollProvider } from './components/layout';
import { AuthProvider, ProtectedRoute, AuthPage } from './features/auth';
import { LandingPage } from './features/landing';
import { StudioPage } from './features/color-analysis';
import { DossierPage } from './features/dossier';
import { CosmeticsPage } from './features/cosmetics';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <SmoothScrollProvider>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/studio" element={<StudioPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route
                path="/dossier"
                element={
                  <ProtectedRoute>
                    <DossierPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/cosmetics"
                element={
                  <ProtectedRoute>
                    <CosmeticsPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </SmoothScrollProvider>
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}
