import { useState } from 'react';
import Header from '@/components/Header';
import IntroCard from '@/components/IntroCard';
import TestCard from '@/components/TestCard';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  
  const tests = [
    { emoji: '🎆', iconBgColor: '#FEF08A', key: 'fortune2026', href: '/fortune2026-test', isComingSoon: false },
    { emoji: '🔮', iconBgColor: '#E9D5FF', key: 'astrology', href: '/astrology-test', isComingSoon: false },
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
    { emoji: '💑', iconBgColor: '#FFD1DC', key: 'sajuCompatibility', href: '/saju-compatibility-test', isComingSoon: false },
  ].map((test) => ({
    ...test,
    title: t(`tests.${test.key}.title`),
    description: t(`tests.${test.key}.description`),
  }));

  const filteredTests = tests.filter((test) => {
    const query = searchQuery.toLowerCase();
    return (
      test.title.toLowerCase().includes(query) ||
      test.description.toLowerCase().includes(query) ||
      test.key.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-6 py-6 max-w-4xl">
          <div className="mb-6">
            <IntroCard />
          </div>

          <div className="mb-8 relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder={language === 'ko' ? '테스트를 검색해보세요...' : 'Search tests...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-12 h-12 text-base rounded-lg"
                data-testid="input-search-tests"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  data-testid="button-clear-search"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
            {searchQuery && (
              <p className="text-sm text-muted-foreground mt-2 ml-4">
                {language === 'ko' ? `${filteredTests.length}개의 테스트를 찾았습니다` : `Found ${filteredTests.length} tests`}
              </p>
            )}
          </div>

          {filteredTests.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <p className="text-xl text-muted-foreground mb-2" data-testid="text-no-results">
                {language === 'ko' ? '찾는 테스트가 없습니다' : 'No tests found'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'ko' ? '다른 키워드로 검색해보세요' : 'Try another keyword'}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredTests.map((test, index) => (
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
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
