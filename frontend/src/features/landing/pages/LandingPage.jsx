import { useState } from 'react';
import { MainLayout } from '../../../components/layout';
import { Reveal, Toast } from '../../../components/ui';
import { PricingSection } from '../../subscription';
import { HeroSection } from '../components/HeroSection';
import { PersonalColorIntro } from '../components/PersonalColorIntro';
import { HowItWorks } from '../components/HowItWorks';
import { AnalysisProcessSection } from '../components/AnalysisProcessSection';
import { FaqSection } from '../components/FaqSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { DiagnosticQuizModal } from '../components/DiagnosticQuizModal';

export function LandingPage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  return (
    <MainLayout>
      <HeroSection onOpenQuiz={() => setQuizOpen(true)} />
      <Reveal>
        <PersonalColorIntro />
      </Reveal>
      <Reveal delay={0.05}>
        <HowItWorks />
      </Reveal>
      <Reveal delay={0.05}>
        <AnalysisProcessSection />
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
        <FinalCtaSection onOpenQuiz={() => setQuizOpen(true)} />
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
