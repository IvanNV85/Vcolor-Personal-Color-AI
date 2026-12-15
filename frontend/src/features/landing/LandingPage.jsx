import { useState } from 'react';
import { MainLayout } from '../../components/layout';
import { Toast } from '../../components/ui';
import { PricingSection } from '../subscription';
import { SurveyBanner } from '../survey';
import { HeroSection } from './HeroSection';
import { HowItWorks } from './HowItWorks';
import { DrapingShowcase } from './DrapingShowcase';
import { FaqSection } from './FaqSection';
import { DiagnosticQuizModal } from './DiagnosticQuizModal';

export function LandingPage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  return (
    <MainLayout>
      <HeroSection onOpenQuiz={() => setQuizOpen(true)} />
      <HowItWorks />
      <DrapingShowcase />
      <PricingSection
        onSelectTier={(tier) => setToastMsg(`Đã kích hoạt gói ${tier.toUpperCase()} trên trình duyệt!`)}
      />
      <FaqSection />
      <SurveyBanner onSubmitted={setToastMsg} />

      <DiagnosticQuizModal isOpen={quizOpen} onClose={() => setQuizOpen(false)} />
      <Toast
        message={toastMsg}
        isVisible={Boolean(toastMsg)}
        onClose={() => setToastMsg('')}
      />
    </MainLayout>
  );
}
