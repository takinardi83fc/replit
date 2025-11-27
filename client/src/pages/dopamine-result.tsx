import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getDopamineProfile } from '@/data/dopamine-profiles';
import { Home, RotateCcw, Heart, AlertTriangle, Lightbulb, Target } from 'lucide-react';
import { SpectrumBar } from '@/components/SpectrumBar';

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

export default function DopamineResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const reward = parseInt(params.get('reward') || '0');
  const stimulation = parseInt(params.get('stimulation') || '0');
  const boredom = parseInt(params.get('boredom') || '0');
  const instant = parseInt(params.get('instant') || '0');
  const profile = getDopamineProfile(reward, stimulation, boredom, instant);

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
    setLocation('/dopamine-test');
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
                data-testid={`dopamine-badge-${profile.type}`}
              >
                {profile.type === 'high-seeker' && '🔥'}
                {profile.type === 'balanced' && '⚖'}
                {profile.type === 'low-stimulation' && '🧘'}
                {profile.type === 'instant-reward' && '⚡'}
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
              <SpectrumBar
                title="당신의 자극 추구 성향"
                leftLabel="낮은 자극"
                rightLabel="높은 자극"
                value={((stimulation + instant + reward) / (reward + stimulation + boredom + instant)) * 100}
                leftColor="#DBEAFE"
                rightColor="#FCD34D"
              />
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Target}>당신의 도파민 성향</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-description">
                {profile.mainDescription}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Heart}>대인관계 특징</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-relationships">
                {profile.relationshipPattern}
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
              <SectionTitle icon={Lightbulb}>추천 조언</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-tips">
                {profile.developmentTips}
              </p>
            </SectionCard>

            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-6 border border-amber-200 dark:border-amber-900/50">
              <p className="text-sm text-muted-foreground">
                ※ 이 테스트는 자기 성향을 탐색하기 위한 엔터테인먼트용이며, 심리적 진단이 아닙니다.
              </p>
            </div>
          </CardContent>
        </Card>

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
