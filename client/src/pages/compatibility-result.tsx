import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, RotateCcw, Heart, AlertTriangle, Lightbulb, Target, Zap } from 'lucide-react';
import CopyLinkButton from '@/components/CopyLinkButton';

function SectionTitle({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>, children: React.ReactNode }) {
  return (
    <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
      <Icon className="w-5 h-5 text-primary" />
      {children}
    </h3>
  );
}

function SectionCard({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-card/50 rounded-xl p-6 border border-border/50 ${className}`}>
      {children}
    </div>
  );
}

export default function CompatibilityResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  
  const person1Name = params.get('p1Name') || '';
  const person2Name = params.get('p2Name') || '';
  const totalScore = parseInt(params.get('totalScore') || '0');
  const compatibilityType = params.get('compatibilityType') || '';
  const mbtiScore = parseInt(params.get('mbtiScore') || '0');
  const attachmentScore = parseInt(params.get('attachmentScore') || '0');
  const emotionScore = parseInt(params.get('emotionScore') || '0');
  const traitScore = parseInt(params.get('traitScore') || '0');

  const person1 = {
    name: person1Name,
    mbti: params.get('p1Mbti') || '',
    attachment: params.get('p1Attachment') || '',
    energy: params.get('p1Energy') || '',
    emotion: params.get('p1Emotion') || '',
    trait: params.get('p1Trait') || '',
  };

  const person2 = {
    name: person2Name,
    mbti: params.get('p2Mbti') || '',
    attachment: params.get('p2Attachment') || '',
    energy: params.get('p2Energy') || '',
    emotion: params.get('p2Emotion') || '',
    trait: params.get('p2Trait') || '',
  };

  const getCompatibilityColor = () => {
    if (totalScore >= 85) return '#EC4899';
    if (totalScore >= 70) return '#3B82F6';
    if (totalScore >= 50) return '#10B981';
    return '#EF4444';
  };

  const getSummary = () => {
    if (totalScore >= 85) {
      return `${person1Name}과 ${person2Name}은 거의 모든 면에서 잘 맞는 관계입니다. 자연스럽고 편안한 상호작용이 특징이며, 함께할 때 서로를 더 좋게 만드는 에너지를 가지고 있습니다.`;
    } else if (totalScore >= 70) {
      return `${person1Name}과 ${person2Name}은 주요 가치관이 맞는 관계입니다. 약간의 노력과 이해로 더욱 튼튼한 관계를 만들 수 있으며, 함께 성장할 수 있는 좋은 파트너입니다.`;
    } else if (totalScore >= 50) {
      return `${person1Name}과 ${person2Name}은 서로 다른 점이 있지만, 이해와 배려로 극복 가능한 관계입니다. 차이를 인정하고 존중할 때 더욱 의미 있는 관계로 발전할 수 있습니다.`;
    } else {
      return `${person1Name}과 ${person2Name}은 서로 다른 성향이 많은 관계입니다. 개방적인 대화와 노력이 많이 필요하지만, 차이를 이해하려는 의지가 있다면 새로운 관점을 배울 기회가 될 수 있습니다.`;
    }
  };

  const handleRetakeTest = () => {
    setLocation('/compatibility-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-primary/5 py-8 md:py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-10 md:py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-6">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center mx-auto text-4xl font-bold text-white"
                style={{ backgroundColor: getCompatibilityColor() }}
                data-testid="compatibility-badge"
              >
                💕
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-title">
              {person1Name} & {person2Name}의 궁합
            </h1>
            <div className="text-5xl font-bold mb-2" style={{ color: getCompatibilityColor() }} data-testid="text-score">
              {totalScore}점
            </div>
            <p className="text-2xl font-semibold text-foreground mb-4" data-testid="text-type">
              {compatibilityType}
            </p>
            <p className="text-lg text-muted-foreground" data-testid="text-summary">
              {getSummary()}
            </p>
          </CardHeader>

          <CardContent className="p-6 md:p-10 space-y-10">
            
            <SectionCard>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg bg-card/30 border border-border/50">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">MBTI 호환도</h4>
                  <div className="text-2xl font-bold text-foreground">{mbtiScore}/40</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card/30 border border-border/50">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">애착 유형</h4>
                  <div className="text-2xl font-bold text-foreground">{attachmentScore}/30</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card/30 border border-border/50">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">감정·이성</h4>
                  <div className="text-2xl font-bold text-foreground">{emotionScore}/20</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card/30 border border-border/50">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">성향 조화</h4>
                  <div className="text-2xl font-bold text-foreground">{traitScore}/10</div>
                </div>
              </div>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Target}>MBTI 간 상호작용</SectionTitle>
              <p className="text-foreground leading-relaxed" data-testid="text-mbti-analysis">
                {person1.name}({person1.mbti})과 {person2.name}({person2.mbti})는 MBTI 특성에 따라 다른 상호작용 패턴을 보입니다. 각자의 강점을 인정하고 이해할 때 더욱 효과적인 소통이 가능합니다.
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Heart}>애착 유형 간 케미</SectionTitle>
              <div className="space-y-3">
                <div>
                  <h5 className="font-semibold text-foreground mb-1">{person1.name}: {person1.attachment} 애착</h5>
                  <p className="text-sm text-muted-foreground">{person1.energy} / {person1.emotion} / {person1.trait}</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">{person2.name}: {person2.attachment} 애착</h5>
                  <p className="text-sm text-muted-foreground">{person2.energy} / {person2.emotion} / {person2.trait}</p>
                </div>
              </div>
              <p className="text-foreground leading-relaxed mt-4" data-testid="text-attachment-analysis">
                애착 유형의 차이를 이해하면 서로의 필요를 더 잘 충족시킬 수 있습니다. 비슷한 애착을 가진 경우 자연스러운 이해가 가능하고, 다른 경우 상호 학습의 기회가 됩니다.
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Zap}>감정/이성 작동 방식 차이</SectionTitle>
              <p className="text-foreground leading-relaxed" data-testid="text-emotion-analysis">
                {person1.name}은 {person1.emotion}을 {person2.name}은 {person2.emotion}을 중심으로 판단합니다. 이러한 차이는 문제 해결과 의사결정 과정에서 보완적인 역할을 할 수 있습니다.
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={AlertTriangle}>갈등 발생 포인트</SectionTitle>
              <ul className="space-y-3" data-testid="list-conflicts">
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-amber-500 mt-1">!</span>
                  <span className="leading-relaxed">에너지 충전 방식의 차이로 인한 시간 사용 패턴 갈등</span>
                </li>
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-amber-500 mt-1">!</span>
                  <span className="leading-relaxed">애착 유형 차이에서 오는 필요와 거리두기의 차이</span>
                </li>
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-amber-500 mt-1">!</span>
                  <span className="leading-relaxed">감정과 논리의 우선순위 차이에서 오는 오해</span>
                </li>
              </ul>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Lightbulb}>서로에게 좋은 점</SectionTitle>
              <ul className="space-y-3" data-testid="list-strengths">
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="leading-relaxed">서로 다른 관점이 더 완전한 의사결정을 가능하게 함</span>
                </li>
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="leading-relaxed">성향의 차이가 서로의 성장 기회가 됨</span>
                </li>
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="leading-relaxed">보완적인 역할로 부족한 부분을 채울 수 있음</span>
                </li>
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="leading-relaxed">다양한 활동과 경험을 함께 나눌 수 있음</span>
                </li>
              </ul>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={AlertTriangle}>서로가 조심할 점</SectionTitle>
              <ul className="space-y-3" data-testid="list-cautions">
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-amber-500 mt-1">!</span>
                  <span className="leading-relaxed">상대의 반응을 자신의 잣대로만 해석하지 않기</span>
                </li>
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-amber-500 mt-1">!</span>
                  <span className="leading-relaxed">자신의 필요와 요구가 절대적이라고 생각하지 않기</span>
                </li>
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-amber-500 mt-1">!</span>
                  <span className="leading-relaxed">작은 차이를 크게 확대해석하지 않기</span>
                </li>
                <li className="flex items-start gap-3 text-foreground">
                  <span className="text-amber-500 mt-1">!</span>
                  <span className="leading-relaxed">상대를 변화시키려는 욕심보다 이해하려는 노력 우선</span>
                </li>
              </ul>
            </SectionCard>

            <SectionCard className="bg-gradient-to-r from-pink-50/50 to-purple-50/50 dark:from-pink-950/20 dark:to-purple-950/20 border-primary/20">
              <SectionTitle icon={Heart}>당신들의 궁합을 더 좋게 만드는 팁</SectionTitle>
              <ol className="space-y-3 text-foreground" data-testid="list-tips">
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">1)</span>
                  <span>주 1회 이상 질 높은 대화 시간 가지기: 최근의 감정, 생각, 꿈을 깊이 있게 나누세요.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">2)</span>
                  <span>작은 차이를 존중하기: 서로 다른 성향이 당신을 더 완전하게 만든다고 생각하세요.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">3)</span>
                  <span>상대의 사랑 언어 배우기: 상대가 원하는 방식으로 관심과 사랑을 표현하려 노력하세요.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">4)</span>
                  <span>함께 새로운 것 시도하기: 둘 다 처음인 활동을 함께 하며 새로운 추억을 만드세요.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">5)</span>
                  <span>갈등 시 타이밍 맞추기: 화난 순간이 아닌 차분한 시간에 대화하세요.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">6)</span>
                  <span>작은 감사 표현 습관: 일상 속 작은 것도 고마워하는 마음을 전하세요.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">7)</span>
                  <span>개인의 시간도 소중히 여기기: 함께도 중요하지만 각자의 성장 시간도 필요합니다.</span>
                </li>
              </ol>
            </SectionCard>

            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-6 border border-amber-200 dark:border-amber-900/50">
              <p className="text-sm text-muted-foreground">
                ※ 본 테스트는 성향 기반의 가벼운 궁합 분석이며, 관계의 성공을 보장하지 않습니다. 모든 관계는 소통, 이해, 그리고 노력이 필요합니다.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <CopyLinkButton />
          <Button
            onClick={handleRetakeTest}
            size="lg"
            variant="outline"
            className="gap-2"
            data-testid="button-retake-test"
          >
            <RotateCcw className="w-4 h-4" />
            다시 테스트하기
          </Button>
          <Button
            onClick={handleGoHome}
            size="lg"
            className="gap-2"
            data-testid="button-go-home"
          >
            <Home className="w-4 h-4" />
            다른 테스트 보기
          </Button>
        </div>
      </div>
    </div>
  );
}
