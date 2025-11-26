import { useEffect } from 'react';
import Header from '@/components/Header';
import IntroCard from '@/components/IntroCard';
import TestCard from '@/components/TestCard';
import Footer from '@/components/Footer';

export default function HomePage() {
  const tests = [
    {
      emoji: '🧠',
      iconBgColor: '#E9D5FF',
      title: 'MBTI 테스트',
      description: '16가지 성격유형으로 나를 분석해보는 기본 심리테스트',
      href: '/mbti-test',
    },
    {
      emoji: '☯️',
      iconBgColor: '#DBEAFE',
      title: '음양오행 테스트',
      description: '나의 오행 밸런스를 알아보고 성향을 체크해보세요',
      href: '/five-elements-test',
    },
    {
      emoji: '🌙',
      iconBgColor: '#FCE7F3',
      title: '사주 테스트',
      description: '태어난 날로 보는 나의 기질과 기본 운',
      href: '/saju-test',
    },
    {
      emoji: '💼',
      iconBgColor: '#FEF3C7',
      title: '직업 적합도 테스트',
      description: '내 성향에 딱 맞는 직업 스타일 찾기',
      href: '/job-test',
    },
    {
      emoji: '✨',
      iconBgColor: '#D1FAE5',
      title: '에니어그램 테스트',
      description: '9가지 성격 유형으로 보는 나의 깊은 성향',
      href: '/enneagram-test',
    },
    {
      emoji: '🔮',
      iconBgColor: '#E5E7EB',
      title: '더 많은 테스트 준비 중',
      description: '곧 더 많은 자기이해 컨텐츠가 추가될 예정이에요.',
      href: '/coming-soon',
      isComingSoon: true,
    },
  ];

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://ads-partners.coupang.com/g.js';
    script.async = true;
    document.head.appendChild(script);

    const loadBanners = () => {
      if (window.PartnersCoupang) {
        new window.PartnersCoupang.G({
          id: 930335,
          trackingCode: 'AF0734094',
          subId: null,
          template: 'carousel',
          width: '140',
          height: '680'
        });
      }
    };

    script.onload = loadBanners;
    if (document.readyState === 'complete') {
      loadBanners();
    }

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 w-full">
        <div className="flex justify-center gap-4 lg:gap-6 px-2 md:px-6 py-12">
          {/* Left Banner - Hidden on mobile and tablet */}
          <div className="hidden lg:flex lg:w-[140px] lg:flex-shrink-0 justify-center sticky top-24 h-fit">
            <div id="coupang-left-banner" style={{ width: '140px' }}></div>
          </div>

          {/* Main Content */}
          <div className="flex-1 max-w-4xl">
            <div className="mb-12">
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

          {/* Right Banner - Hidden on mobile and tablet */}
          <div className="hidden lg:flex lg:w-[140px] lg:flex-shrink-0 justify-center sticky top-24 h-fit">
            <div id="coupang-right-banner" style={{ width: '140px' }}></div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
