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
      isComingSoon: false,
    },
    {
      emoji: '☯️',
      iconBgColor: '#DBEAFE',
      title: '음양오행 테스트',
      description: '나의 오행 밸런스를 알아보고 성향을 체크해보세요',
      href: '/five-elements-test',
      isComingSoon: false,
    },
    {
      emoji: '🌙',
      iconBgColor: '#FCE7F3',
      title: '사주 테스트',
      description: '태어난 날로 보는 나의 기질과 기본 운',
      href: '/saju-test',
      isComingSoon: false,
    },
    {
      emoji: '💼',
      iconBgColor: '#FEF3C7',
      title: '직업 적합도 테스트',
      description: '내 성향에 딱 맞는 직업 스타일 찾기',
      href: '/job-test',
      isComingSoon: false,
    },
    {
      emoji: '✨',
      iconBgColor: '#D1FAE5',
      title: '에니어그램 테스트',
      description: '9가지 성격 유형으로 보는 나의 깊은 성향',
      href: '/enneagram-test',
      isComingSoon: false,
    },
    {
      emoji: '🌑',
      iconBgColor: '#C7D2E8',
      title: 'Dark Empath 성향 테스트',
      description: '내 안의 공감 능력과 그림자 에너지의 균형을 확인해보세요',
      href: '/dark-empath-test',
      isComingSoon: false,
    },
    {
      emoji: '🧬',
      iconBgColor: '#E8D5FF',
      title: '소시오패스 성향 체크',
      description: '공감·도덕성·타인 배려 수준을 가볍게 점검해보세요',
      href: '/sociopathy-test',
      isComingSoon: false,
    },
    {
      emoji: '⚡',
      iconBgColor: '#FCD34D',
      title: '사이코패스 성향 체크',
      description: '나는 신중형일까, 충동형일까? 내 위험추구 성향을 확인해보세요',
      href: '/psychopathy-test',
      isComingSoon: false,
    },
    {
      emoji: '🎨',
      iconBgColor: '#F3D1FF',
      title: 'True Colors 성격 테스트',
      description: '4가지 색상으로 나의 성격 유형과 커뮤니케이션 스타일을 알아보세요',
      href: '/truecolor-test',
      isComingSoon: false,
    },
    {
      emoji: '🔄',
      iconBgColor: '#FFE5CC',
      title: 'DISC 행동 유형 테스트',
      description: '주도형·영향형·안정형·신중형 중 나의 행동 패턴을 파악하세요',
      href: '/disc-test',
      isComingSoon: false,
    },
    {
      emoji: '🌊',
      iconBgColor: '#CCF3FF',
      title: '내향·외향 성향 테스트',
      description: '당신은 내향인일까, 외향인일까? 에너지 원천을 확인해보세요',
      href: '/introvert-extrovert-test',
      isComingSoon: false,
    },
    {
      emoji: '💎',
      iconBgColor: '#FFFACD',
      title: '감정지능(EQ) 성향 테스트',
      description: '자기인식·자기조절·사회적 인식·관계관리로 보는 당신의 감정지능 유형',
      href: '/eq-test',
      isComingSoon: false,
    },
    {
      emoji: '🧪',
      iconBgColor: '#E8F5E9',
      title: '도파민 성향 테스트',
      description: '자극 추구와 보상 패턴으로 보는 당신의 도파민 성향 유형',
      href: '/dopamine-test',
      isComingSoon: false,
    },
    {
      emoji: '💕',
      iconBgColor: '#FFE5F0',
      title: '연애 애착유형 테스트',
      description: '불안과 회피로 보는 당신의 연애 애착 유형과 관계 패턴',
      href: '/attachment-test',
      isComingSoon: false,
    },
    {
      emoji: '💞',
      iconBgColor: '#FFCCCC',
      title: '연애 스타일 테스트',
      description: '돌봄형·열정형·분석형·독립형 중 당신의 연애 스타일을 알아보세요',
      href: '/lovestyle-test',
      isComingSoon: false,
    },
    {
      emoji: '✨',
      iconBgColor: '#E9D5FF',
      title: '마음속 또 다른 나 테스트',
      description: '숨은 전략가·조용한 보호자·감정의 바다·내면의 불꽃 중 당신의 내면 페르소나를 발견해보세요',
      href: '/innerpersona-test',
      isComingSoon: false,
    },
    {
      emoji: '🌑',
      iconBgColor: '#1F2937',
      title: '섀도우 페르소나 테스트',
      description: '당신이 숨긴 면을 마주해보세요. 가려진 전략가부터 말 없는 보호자까지 6가지 섀도우 타입',
      href: '/shadowpersona-test',
      isComingSoon: false,
    },
    {
      emoji: '💫',
      iconBgColor: '#FEE2E2',
      title: '감정 과부하 테스트',
      description: '민감형·흡수형·균형형·차단형 중 당신의 감정 처리 방식을 알아보세요',
      href: '/overload-test',
      isComingSoon: false,
    },
    {
      emoji: '🏆',
      iconBgColor: '#FEF3C7',
      title: '승부욕 성향 테스트',
      description: '불꽃형·전략형·균형형·안정형 중 당신의 경쟁 성향을 알아보세요',
      href: '/competition-test',
      isComingSoon: false,
    },
    {
      emoji: '💕',
      iconBgColor: '#FFD1DC',
      title: '궁합 테스트',
      description: '두 사람의 성향 정보를 입력하고 궁합 점수를 확인해보세요',
      href: '/compatibility-test',
      isComingSoon: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-6 py-12 max-w-4xl">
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
      </main>

      <Footer />
    </div>
  );
}
