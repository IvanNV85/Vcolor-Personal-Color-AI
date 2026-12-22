import { useState } from 'react';
import { MainLayout } from '../../components/layout';
import { Reveal, Toast } from '../../components/ui';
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
      <Reveal>
        <HowItWorks />
      </Reveal>
      <Reveal delay={0.05}>
        <DrapingShowcase />
      </Reveal>
      <Reveal delay={0.05}>
        <PricingSection
          onSelectTier={(tier) =>
            setToastMsg(`Đã kích hoạt gói ${tier.toUpperCase()} trên trình duyệt!`)
          }
        />
      </Reveal>
      <Reveal delay={0.05}>
        <FaqSection />
      </Reveal>
      <Reveal delay={0.05}>
        <SurveyBanner onSubmitted={setToastMsg} />
      </Reveal>

      <DiagnosticQuizModal isOpen={quizOpen} onClose={() => setQuizOpen(false)} />
      <Toast
        message={toastMsg}
        isVisible={Boolean(toastMsg)}
        onClose={() => setToastMsg('')}
      />
    </MainLayout>
  );
}
