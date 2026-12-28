import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MainLayout } from '../../../components/layout';
import { Reveal, Toast } from '../../../components/ui';
import { PricingSection } from '../../subscription';
import { HeroSection } from '../components/HeroSection';
import { PersonalColorIntro } from '../components/PersonalColorIntro';
import { HowItWorks } from '../components/HowItWorks';
import { DrapingShowcase } from '../components/DrapingShowcase';
import { FaqSection } from '../components/FaqSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { DiagnosticQuizModal } from '../components/DiagnosticQuizModal';

export function LandingPage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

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
