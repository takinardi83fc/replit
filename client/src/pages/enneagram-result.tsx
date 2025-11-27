import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getEnneagramProfile } from '@/data/enneagramProfiles';

const typeNames: Record<number, string> = {
  1: '개혁가',
  2: '조력가',
  3: '성취자',
  4: '예술가',
  5: '탐구자',
  6: '충성가',
  7: '열광가',
  8: '도전자',
  9: '평화주의자'
};
import { 
  Home, 
  RotateCcw,
  Heart,
  Zap,
  AlertTriangle,
  TrendingUp,
  Users,
  Briefcase,
  Sparkles,
  BookOpen,
  Target
} from 'lucide-react';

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

export default function EnneagramResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const typeNum = parseInt(params.get('type') || '1');
  const profile = getEnneagramProfile(typeNum);

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <p className="text-foreground mb-4">결과를 찾을 수 없습니다.</p>
            <Button onClick={() => setLocation('/')} data-testid="button-go-home">홈으로</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleRetakeTest = () => {
    setLocation('/enneagram-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-primary/5 py-8 md:py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        
        {/* (1) 상단 유형 배지 + 유형 이름 */}
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-10 md:py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-6">
              <Badge className="text-2xl md:text-3xl font-bold px-8 py-3" data-testid="badge-type">
                유형 {profile.type}
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2" data-testid="text-name">
              {profile.name}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground font-medium mb-4">{profile.engName}</p>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto" data-testid="text-summary">
              {profile.summary}
            </p>
          </CardHeader>

          <CardContent className="p-6 md:p-10 space-y-10">
            
            {/* (2) 핵심 성향 요약 */}
            <SectionCard>
              <SectionTitle icon={Target}>핵심 성향 요약</SectionTitle>
              <ul className="space-y-3" data-testid="list-core-traits">
                {profile.coreTraits.map((trait, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span className="leading-relaxed">{trait}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            {/* (3) 기본 성격 설명 */}
            <SectionCard>
              <SectionTitle icon={Heart}>기본 성격 설명</SectionTitle>
              <div className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-personality">
                {profile.personality}
              </div>
            </SectionCard>

            {/* (4) 인간관계 성향 */}
            <SectionCard>
              <SectionTitle icon={Users}>인간관계 성향</SectionTitle>
              <div className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-relationships">
                {profile.relationships}
              </div>
            </SectionCard>

            {/* (5) 일·업무 스타일 */}
            <SectionCard>
              <SectionTitle icon={Briefcase}>일·업무 스타일</SectionTitle>
              <div className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-work-style">
                {profile.workStyle}
              </div>
            </SectionCard>

            {/* (6) 강점 */}
            <SectionCard>
              <SectionTitle icon={Sparkles}>강점</SectionTitle>
              <ul className="space-y-3" data-testid="list-strengths">
                {profile.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="leading-relaxed">{strength}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            {/* (7) 약점/주의점 */}
            <SectionCard>
              <SectionTitle icon={AlertTriangle}>약점·주의점</SectionTitle>
              <ul className="space-y-3" data-testid="list-weaknesses">
                {profile.weaknesses.map((weakness, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-amber-500 mt-1">!</span>
                    <span className="leading-relaxed">{weakness}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            {/* (8) 스트레스 패턴 */}
            <SectionCard>
              <SectionTitle icon={Zap}>스트레스 패턴 & 불균형할 때의 모습</SectionTitle>
              <div className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-stress-pattern">
                {profile.stressPattern}
              </div>
            </SectionCard>

            {/* (9) 성장 방향 & 개발 조언 */}
            <SectionCard>
              <SectionTitle icon={TrendingUp}>성장 방향 & 개발 조언</SectionTitle>
              <div className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-growth">
                {profile.growth}
              </div>
            </SectionCard>

            {/* (10) 잘 맞는 유형 */}
            <SectionCard>
              <SectionTitle icon={Heart}>잘 맞는 유형 (도움을 주는 유형)</SectionTitle>
              <div className="space-y-3" data-testid="list-good-types">
                {profile.goodTypes.map((item, index) => (
                  <div key={index} className="bg-background/50 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">유형 {item.type} {typeNames[item.type]}</h4>
                    <p className="text-muted-foreground text-sm">{item.reason}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* (11) 충돌 가능성이 있는 유형 */}
            <SectionCard>
              <SectionTitle icon={AlertTriangle}>충돌 가능성이 있는 유형 (긴장 관계)</SectionTitle>
              <div className="space-y-3" data-testid="list-bad-types">
                {profile.badTypes.map((item, index) => (
                  <div key={index} className="bg-background/50 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">유형 {item.type} {typeNames[item.type]}</h4>
                    <p className="text-muted-foreground text-sm">{item.reason}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* (12) 추천 직업군 */}
            <SectionCard>
              <SectionTitle icon={Briefcase}>추천 직업군</SectionTitle>
              <div className="flex flex-wrap gap-2" data-testid="list-recommended-jobs">
                {profile.recommendedJobs.map((job, index) => (
                  <Badge key={index} variant="secondary" className="text-sm py-1.5 px-3">
                    {job}
                  </Badge>
                ))}
              </div>
            </SectionCard>

            {/* (13) 추천 라이프스타일 키워드 */}
            <SectionCard>
              <SectionTitle icon={Sparkles}>추천 라이프스타일 키워드</SectionTitle>
              <div className="flex flex-wrap gap-2" data-testid="list-lifestyle-keywords">
                {profile.lifestyleKeywords.map((keyword, index) => (
                  <Badge key={index} variant="outline" className="text-sm py-1.5 px-3">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </SectionCard>

            {/* (14) 소설형 '당신의 하루' */}
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-xl p-6 md:p-8 border border-primary/20">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                당신의 하루
              </h3>
              <p className="text-foreground leading-relaxed italic text-center" data-testid="text-example-day">
                {profile.exampleDay}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* (15) 하단 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
