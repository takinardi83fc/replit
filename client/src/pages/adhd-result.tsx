import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getADHDProfile } from '@/data/adhd-profiles';
import { Home, RotateCcw, AlertTriangle, Lightbulb, Zap, Heart, Target } from 'lucide-react';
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

export default function ADHDResultPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  
  const params = new URLSearchParams(window.location.search);
  const focusScore = parseInt(params.get('focus') || '0');
  const distractionScore = parseInt(params.get('distraction') || '0');
  const impulsivityScore = parseInt(params.get('impulsivity') || '0');
  
  const profile = getADHDProfile(focusScore, distractionScore, impulsivityScore);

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
    setLocation('/adhd-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  const typeColors: Record<string, string> = {
    stable: '#E9D5FF',
    distractible: '#D1FAE5',
    hyperfocus: '#FCE7F3',
    impulsive: '#FCD34D'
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
              {language === 'ko' ? '당신의 ADHD 성향 체크 결과' : 'Your ADHD Trait Check Result'}
            </h1>
            <p className="text-base md:text-lg text-foreground max-w-2xl mx-auto leading-relaxed whitespace-pre-line" data-testid="text-summary">
              {profile.summary}
            </p>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-10">
            {/* 스펙트럼 바 */}
            <SectionCard>
              <SpectrumBar
                title={language === 'ko' ? '당신의 성향 스펙트럼' : 'Your Trait Spectrum'}
                leftLabel={language === 'ko' ? '집중' : 'Focus'}
                rightLabel={language === 'ko' ? 'ADHD 성향' : 'ADHD Tendency'}
                value={(distractionScore + impulsivityScore) / (focusScore + distractionScore + impulsivityScore) * 100}
                leftColor="#E9D5FF"
                rightColor="#FCD34D"
              />
            </SectionCard>

            {/* 성향 설명 */}
            <SectionCard>
              <SectionTitle icon={Zap}>
                {language === 'ko' ? '당신의 성향 설명' : 'Your Trait Description'}
              </SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.description}
              </p>
            </SectionCard>

            {/* 일/학업 패턴 */}
            <SectionCard>
              <SectionTitle icon={Target}>
                {language === 'ko' ? '일/학업에서 나타나는 패턴' : 'Work/Study Patterns'}
              </SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.workPattern}
              </p>
            </SectionCard>

            {/* 대인관계 특징 */}
            <SectionCard>
              <SectionTitle icon={Heart}>
                {language === 'ko' ? '대인관계에서 보이는 특징' : 'Relationship Characteristics'}
              </SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.relationships}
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

            {/* 주의할 점 */}
            <SectionCard>
              <SectionTitle icon={AlertTriangle}>
                {language === 'ko' ? '주의할 점' : 'Cautions'}
              </SectionTitle>
              <ul className="space-y-2">
                {profile.cautions.map((caution, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{caution}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            {/* 일상 팁 */}
            <SectionCard>
              <SectionTitle icon={Lightbulb}>
                {language === 'ko' ? '일상을 더 편하게 만드는 팁' : 'Tips for Daily Life'}
              </SectionTitle>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.tips}
              </p>
            </SectionCard>

            {/* 중요 안내문 */}
            <div className="bg-red-50 dark:bg-red-950 rounded-xl p-6 border border-red-200 dark:border-red-800">
              <p className="text-sm md:text-base text-foreground leading-relaxed font-semibold">
                {language === 'ko'
                  ? '※ 이 테스트는 가벼운 자기이해용 체크이며, ADHD(주의력결핍과다활동장애)에 대한 진단을 제공하지 않습니다. 일상에서 집중·주의 문제가 심하다고 느껴진다면, 전문 상담가 또는 정신건강의학과 전문의와 상담해 보세요.'
                  : '※ This test is a light self-understanding check and does not provide diagnosis of ADHD (Attention-Deficit/Hyperactivity Disorder). If you experience significant focus or attention issues in daily life, please consult with a professional counselor or psychiatrist.'}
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
