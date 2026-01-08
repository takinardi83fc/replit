import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import CopyLinkButton from '@/components/CopyLinkButton';
import { getLoveStyleProfile } from '@/data/lovestyle-profiles';
import { Home, RotateCcw, Heart, AlertTriangle, Lightbulb, Target, Flame, Briefcase } from 'lucide-react';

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

export default function LoveStyleResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const caregiver = parseInt(params.get('caregiver') || '0');
  const passionate = parseInt(params.get('passionate') || '0');
  const analytical = parseInt(params.get('analytical') || '0');
  const independent = parseInt(params.get('independent') || '0');
  const profile = getLoveStyleProfile(caregiver, passionate, analytical, independent);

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
    setLocation('/lovestyle-test');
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
                style={{ backgroundColor: profile.typeCode }}
                data-testid={`lovestyle-badge-${profile.style}`}
              >
                {profile.style === 'caregiver' && '💝'}
                {profile.style === 'passionate' && '🔥'}
                {profile.style === 'analytical' && '🧠'}
                {profile.style === 'independent' && '⭐'}
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-title">
              {profile.title}
            </h1>
            <p className="text-lg text-muted-foreground" data-testid="text-summary">
              {profile.summary}
            </p>
          </CardHeader>

          <CardContent className="p-6 md:p-10 space-y-10">
            
            <SectionCard>
              <SectionTitle icon={Target}>당신의 연애 스타일</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-description">
                {profile.mainDescription}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Heart}>연애 패턴</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-relationship">
                {profile.relationshipPattern}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Flame}>애정 표현 방식</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-expression">
                {profile.loveExpression}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Lightbulb}>강점</SectionTitle>
              <ul className="space-y-3" data-testid="list-strengths">
                {profile.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="leading-relaxed">{strength}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <div className="bg-pink-50 dark:bg-pink-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-pink-700 dark:text-pink-400 mb-3 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                관계 스타일
              </h3>
              <p className="text-foreground leading-relaxed">
                {profile.relationshipStyleKo}
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-400 mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                업무 스타일
              </h3>
              <p className="text-foreground leading-relaxed">
                {profile.workStyleKo}
              </p>
            </div>

            <div className="bg-orange-50 dark:bg-orange-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                스트레스 대응
              </h3>
              <p className="text-foreground leading-relaxed">
                {profile.stressResponseKo}
              </p>
            </div>

            <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-700 dark:text-purple-400 mb-3 flex items-center gap-2">
                <Target className="w-5 h-5" />
                성장 영역
              </h3>
              <p className="text-foreground leading-relaxed">
                {profile.developmentAreasKo}
              </p>
            </div>

            <SectionCard>
              <SectionTitle icon={AlertTriangle}>주의할 점</SectionTitle>
              <ul className="space-y-3" data-testid="list-cautions">
                {profile.cautions.map((caution, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-amber-500 mt-1">!</span>
                    <span className="leading-relaxed">{caution}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Lightbulb}>성장 방향</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-tips">
                {profile.developmentTips}
              </p>
            </SectionCard>

            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-6 border border-amber-200 dark:border-amber-900/50">
              <p className="text-sm text-muted-foreground">
                ※ 본 테스트는 연애 성향을 탐색하는 엔터테인먼트용이며 심리적 진단이 아닙니다.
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
