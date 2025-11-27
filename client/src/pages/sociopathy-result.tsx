import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getSociopathyProfile } from '@/data/sociopathy-profiles';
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

export default function SociopathyResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const empathy = parseInt(params.get('empathy') || '0');
  const egocentric = parseInt(params.get('egocentric') || '0');
  const profile = getSociopathyProfile(empathy, egocentric);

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
    setLocation('/sociopathy-test');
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
              <Badge className="text-xl md:text-2xl font-bold px-6 py-2" data-testid="badge-type">
                {profile.title}
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-title">
              {profile.summary}
            </h1>
          </CardHeader>

          <CardContent className="p-6 md:p-10 space-y-10">
            
            <SectionCard>
              <SpectrumBar
                title="당신의 공감·자기중심성 스펙트럼"
                leftLabel="공감"
                rightLabel="자기중심"
                value={(egocentric / (empathy + egocentric)) * 100}
                leftColor="#D1FAE5"
                rightColor="#FCE7F3"
              />
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Target}>내 공감·도덕성 스타일 분석</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-analysis">
                {profile.mainDescription}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Heart}>관계에서 보이는 패턴</SectionTitle>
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
              <SectionTitle icon={Lightbulb}>공감 능력 향상 팁</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-development">
                {profile.developmentTips}
              </p>
            </SectionCard>

            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-6 border border-amber-200 dark:border-amber-900/50">
              <p className="text-sm text-muted-foreground">
                ※ 이 테스트는 가벼운 자기이해용 체크이며, 정신건강 또는 성격 장애(소시오패스, 반사회적 성격장애 등)에 대한 진단이나 판정을 제공하지 않습니다.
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
