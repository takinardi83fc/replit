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
      href: '/yin-yang-five-elements.html',
    },
    {
      emoji: '🌙',
      iconBgColor: '#FCE7F3',
      title: '사주 테스트',
      description: '태어난 날로 보는 나의 기질과 기본 운',
      href: '/saju.html',
    },
    {
      emoji: '💼',
      iconBgColor: '#FEF3C7',
      title: '직업 적합도 테스트',
      description: '내 성향에 딱 맞는 직업 스타일 찾기',
      href: '/job-test.html',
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
      href: '#',
      isComingSoon: true,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto mb-12">
          <IntroCard />
        </div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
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
      </main>

      <Footer />
    </div>
  );
}
