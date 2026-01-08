import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getCompetitionProfile } from '@/data/competition-profiles';
import { Home, RotateCcw, Heart, AlertTriangle, Lightbulb, Target, Zap, Briefcase } from 'lucide-react';
import { SpectrumBar } from '@/components/SpectrumBar';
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

export default function CompetitionResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const score = parseInt(params.get('score') || '48');
  const spectrumValue = ((score - 16) / 64) * 100;
  const profile = getCompetitionProfile(score);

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
    setLocation('/competition-test');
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
                data-testid={`competition-badge-${profile.drive}`}
              >
                {profile.drive === 'fire' && '🔥'}
                {profile.drive === 'strategic' && '🎯'}
                {profile.drive === 'balanced' && '⚖️'}
                {profile.drive === 'harmonizer' && '🌸'}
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
                title="당신의 경쟁 성향 스펙트럼"
                leftLabel="낮은 경쟁"
                rightLabel="높은 경쟁"
                value={spectrumValue}
                leftColor="#D1FAE5"
                rightColor="#FCD34D"
              />
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Target}>당신의 승부욕 성향</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-description">
                {profile.mainDescription}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Zap}>동기 패턴</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-motivation">
                {profile.motivationPattern}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Heart}>성취 방식</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-achievement">
                {profile.achievementStyle}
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

            <SectionCard className="bg-pink-50/50 dark:bg-pink-950/20 border-pink-200/50 dark:border-pink-900/30">
              <SectionTitle icon={Heart}>관계 스타일</SectionTitle>
              <p className="text-foreground leading-relaxed" data-testid="text-relationship-style">
                {profile.relationshipStyleKo}
              </p>
            </SectionCard>

            <SectionCard className="bg-slate-50/50 dark:bg-slate-900/20 border-slate-200/50 dark:border-slate-800/30">
              <SectionTitle icon={Briefcase}>업무 스타일</SectionTitle>
              <p className="text-foreground leading-relaxed" data-testid="text-work-style">
                {profile.workStyleKo}
              </p>
            </SectionCard>

            <SectionCard className="bg-orange-50/50 dark:bg-orange-950/20 border-orange-200/50 dark:border-orange-900/30">
              <SectionTitle icon={AlertTriangle}>스트레스 대응</SectionTitle>
              <p className="text-foreground leading-relaxed" data-testid="text-stress-response">
                {profile.stressResponseKo}
              </p>
            </SectionCard>

            <SectionCard className="bg-purple-50/50 dark:bg-purple-950/20 border-purple-200/50 dark:border-purple-900/30">
              <SectionTitle icon={Target}>성장 영역</SectionTitle>
              <p className="text-foreground leading-relaxed" data-testid="text-development-areas">
                {profile.developmentAreasKo}
              </p>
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
              <SectionTitle icon={Lightbulb}>성장 방향</SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-tips">
                {profile.developmentTips}
              </p>
            </SectionCard>

            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-6 border border-amber-200 dark:border-amber-900/50">
              <p className="text-sm text-muted-foreground">
                ※ 본 테스트는 자기 성향을 탐색하는 엔터테인먼트용이며 심리적 진단이 아닙니다.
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
