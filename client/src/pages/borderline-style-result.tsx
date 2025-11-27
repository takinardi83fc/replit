import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getBorderlineStyleProfile } from '@/data/borderline-style-profiles';
import { Home, RotateCcw, AlertCircle, Lightbulb, Zap, Layers } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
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

export default function BorderlineStyleResultPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();

  const params = new URLSearchParams(window.location.search);
  const processingSpeed = parseInt(params.get('processingSpeed') || '0');
  const infoStyle = parseInt(params.get('infoStyle') || '0');
  const planningStyle = parseInt(params.get('planningStyle') || '0');
  const taskStyle = parseInt(params.get('taskStyle') || '0');

  const profile = getBorderlineStyleProfile(processingSpeed, infoStyle, planningStyle, taskStyle);

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <p className="text-foreground mb-4">{language === 'ko' ? '결과를 찾을 수 없습니다.' : 'Result not found.'}</p>
            <Button onClick={() => setLocation('/')} data-testid="button-go-home">
              {language === 'ko' ? '홈으로' : 'Back Home'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleRetakeTest = () => {
    setLocation('/borderline-style-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  const typeColors: Record<string, string> = {
    deepDiver: '#E9D5FF',
    fastScanner: '#FCD34D',
    visualIntuitor: '#D1FAE5',
    structuredPlanner: '#DBEAFE'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-6">
              <Badge
                className="text-xl font-bold px-6 py-2"
                data-testid="badge-type"
                style={{ backgroundColor: typeColors[profile.type] }}
              >
                {profile.name}
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-result-title">
              {language === 'ko'
                ? `당신의 인지·학습 스타일은 '${profile.name}'입니다.`
                : `Your cognitive style is '${profile.name}'.`}
            </h1>
            <p className="text-base md:text-lg text-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-summary">
              {profile.summary}
            </p>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-10">
            {/* 스펙트럼 바 */}
            <SectionCard>
              <SpectrumBar
                title={language === 'ko' ? '당신의 처리 스타일 스펙트럼' : 'Your Processing Style'}
                leftLabel={language === 'ko' ? '직관,속도 중심' : 'Intuitive, Speed'}
                rightLabel={language === 'ko' ? '심층·경계선' : 'Deep, Borderline'}
                value={(9 - processingSpeed) / 9 * 100}
                leftColor="#FCD34D"
                rightColor="#E9D5FF"
              />
            </SectionCard>

            {/* 기본 성향 */}
            <SectionCard>
              <SectionTitle icon={Zap}>
                {language === 'ko' ? '기본 성향' : 'Basic Characteristics'}
              </SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.description}
              </p>
            </SectionCard>

            {/* 일/학업 패턴 */}
            <SectionCard>
              <SectionTitle icon={Layers}>
                {language === 'ko' ? '일/학업에서 보이는 패턴' : 'Work/Study Patterns'}
              </SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.workPattern}
              </p>
            </SectionCard>

            {/* 강점 */}
            <SectionCard>
              <SectionTitle icon={Lightbulb}>
                {language === 'ko' ? '강점' : 'Strengths'}
              </SectionTitle>
              <ul className="space-y-2">
                {profile.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            {/* 조금 힘들 수 있는 부분 */}
            <SectionCard>
              <SectionTitle icon={AlertCircle}>
                {language === 'ko' ? '조금 힘들 수 있는 부분' : 'Challenges'}
              </SectionTitle>
              <ul className="space-y-2">
                {profile.challenges.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            {/* 추천 환경·도구 */}
            <SectionCard>
              <SectionTitle icon={Zap}>
                {language === 'ko' ? '추천 환경·도구' : 'Recommended Environment & Tools'}
              </SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.recommendations}
              </p>
            </SectionCard>

            {/* 중요 안내문 */}
            <div className="bg-blue-50 dark:bg-blue-950 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
              <p className="text-sm md:text-base text-foreground leading-relaxed font-semibold">
                {language === 'ko'
                  ? '※ 이 테스트는 지능(IQ)이나 장애 여부를 평가하는 도구가 아닙니다.\n단지 정보를 어떻게 받아들이고 처리하는지에 대한 경향을 가볍게 이해해 보기 위한 자기이해용 체크입니다.\n학습이나 일상 적응에 어려움이 크다고 느껴진다면, 전문 상담가나 심리검사 전문 기관과 상의해 보세요.'
                  : '※ This test is not a tool for evaluating IQ or disability status.\nIt is simply a self-understanding check to lightly understand how you accept and process information.\nIf you experience significant difficulty with learning or daily adaptation, please consult with a professional counselor or psychological assessment specialist.'}
              </p>
            </div>

            {/* 액션 버튼 */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button
                onClick={handleRetakeTest}
                variant="outline"
                size="lg"
                className="flex items-center gap-2"
                data-testid="button-retake"
              >
                <RotateCcw className="w-4 h-4" />
                {language === 'ko' ? '다시 시도하기' : 'Retake Test'}
              </Button>
              <Button
                onClick={handleGoHome}
                size="lg"
                className="flex items-center gap-2"
                data-testid="button-home"
              >
                <Home className="w-4 h-4" />
                {language === 'ko' ? '홈으로' : 'Go Home'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
