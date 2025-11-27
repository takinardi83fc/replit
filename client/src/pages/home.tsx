import Header from '@/components/Header';
import IntroCard from '@/components/IntroCard';
import TestCard from '@/components/TestCard';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

export default function HomePage() {
  const { language, t } = useLanguage();
  
  const tests = [
    { emoji: '🧠', iconBgColor: '#E9D5FF', key: 'mbti', href: '/mbti-test', isComingSoon: false },
    { emoji: '☯️', iconBgColor: '#DBEAFE', key: 'fiveElements', href: '/five-elements-test', isComingSoon: false },
    { emoji: '🌙', iconBgColor: '#FCE7F3', key: 'saju', href: '/saju-test', isComingSoon: false },
    { emoji: '💼', iconBgColor: '#FEF3C7', key: 'job', href: '/job-test', isComingSoon: false },
    { emoji: '✨', iconBgColor: '#D1FAE5', key: 'enneagram', href: '/enneagram-test', isComingSoon: false },
    { emoji: '🌑', iconBgColor: '#C7D2E8', key: 'darkEmpath', href: '/dark-empath-test', isComingSoon: false },
    { emoji: '🧬', iconBgColor: '#E8D5FF', key: 'sociopathy', href: '/sociopathy-test', isComingSoon: false },
    { emoji: '⚡', iconBgColor: '#FCD34D', key: 'psychopathy', href: '/psychopathy-test', isComingSoon: false },
    { emoji: '🎨', iconBgColor: '#F3D1FF', key: 'trueColor', href: '/truecolor-test', isComingSoon: false },
    { emoji: '🔄', iconBgColor: '#FFE5CC', key: 'disc', href: '/disc-test', isComingSoon: false },
    { emoji: '🌊', iconBgColor: '#CCF3FF', key: 'introvertExtrovert', href: '/introvert-extrovert-test', isComingSoon: false },
    { emoji: '💎', iconBgColor: '#FFFACD', key: 'eq', href: '/eq-test', isComingSoon: false },
    { emoji: '🧪', iconBgColor: '#E8F5E9', key: 'dopamine', href: '/dopamine-test', isComingSoon: false },
    { emoji: '💕', iconBgColor: '#FFE5F0', key: 'attachment', href: '/attachment-test', isComingSoon: false },
    { emoji: '💞', iconBgColor: '#FFCCCC', key: 'loveStyle', href: '/lovestyle-test', isComingSoon: false },
    { emoji: '✨', iconBgColor: '#E9D5FF', key: 'innerPersona', href: '/innerpersona-test', isComingSoon: false },
    { emoji: '🌑', iconBgColor: '#1F2937', key: 'shadowPersona', href: '/shadowpersona-test', isComingSoon: false },
    { emoji: '💫', iconBgColor: '#FEE2E2', key: 'overload', href: '/overload-test', isComingSoon: false },
    { emoji: '🏆', iconBgColor: '#FEF3C7', key: 'competition', href: '/competition-test', isComingSoon: false },
    { emoji: '💕', iconBgColor: '#FFD1DC', key: 'compatibility', href: '/compatibility-test', isComingSoon: false },
    { emoji: '🧠', iconBgColor: '#FFE5CC', key: 'adhd', href: '/adhd-test', isComingSoon: false },
    { emoji: '🎯', iconBgColor: '#E9D5FF', key: 'borderlineStyle', href: '/borderline-style-test', isComingSoon: false },
  ].map((test) => ({
    ...test,
    title: t(`tests.${test.key}.title`),
    description: t(`tests.${test.key}.description`),
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-6 py-6 max-w-4xl">
          <div className="mb-6">
            <IntroCard />
          </div>

          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {tests.map((test, index) => (
              <TestCard
                key={index}
                emoji={test.emoji}
                iconBgColor={test.iconBgColor}
                title={test.title}
                description={test.description}
                href={test.href}
                isComingSoon={test.isComingSoon}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
