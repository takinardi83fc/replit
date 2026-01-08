import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getMbtiProfile } from '@/data/mbtiProfiles';
import { Home, RotateCcw, Heart, Briefcase, Users, Star, AlertTriangle, Sparkles, Brain, Lightbulb, Zap } from 'lucide-react';
import CopyLinkButton from '@/components/CopyLinkButton';

export default function MBTIResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const mbtiType = params.get('type') || 'ISTJ';
  const profile = getMbtiProfile(mbtiType);

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <p className="text-foreground mb-4">결과를 찾을 수 없습니다.</p>
            <Button onClick={() => setLocation('/')}>홈으로</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleRetakeTest = () => {
    setLocation('/mbti-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-6">
              <Badge className="text-3xl md:text-4xl font-bold px-8 py-3" data-testid="badge-mbti-type">
                {profile.type}
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-mbti-name">
              {profile.name}
            </h1>
            <p className="text-base md:text-lg text-foreground max-w-2xl mx-auto leading-relaxed whitespace-pre-line" data-testid="text-summary">
              {profile.summary}
            </p>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-10">
            {/* 핵심 성향 */}
            <Section 
              title="핵심 성향 요약" 
              icon={<Brain className="w-5 h-5" />}
              testId="section-core-traits"
            >
              <ul className="space-y-2">
                {profile.coreTraits.map((trait, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </Section>

            {/* 기본 성격 */}
            <Section 
              title="기본 성격" 
              icon={<Star className="w-5 h-5" />}
              testId="section-personality"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.personality}
              </p>
            </Section>

            {/* 인간관계 성향 */}
            <Section 
              title="인간관계 성향" 
              icon={<Users className="w-5 h-5" />}
              testId="section-relationships"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.relationships}
              </p>
            </Section>

            {/* 업무·직업 성향 */}
            <Section 
              title="업무·직업 성향" 
              icon={<Briefcase className="w-5 h-5" />}
              testId="section-work"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.workStyle}
              </p>
            </Section>

            {/* 강점과 약점 */}
            <div className="grid md:grid-cols-2 gap-6">
              <Section 
                title="강점" 
                icon={<Star className="w-5 h-5 text-green-600" />}
                testId="section-strengths"
              >
                <ul className="space-y-2">
                  {profile.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground">
                      <span className="text-green-600 mt-1">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section 
                title="약점·주의점" 
                icon={<AlertTriangle className="w-5 h-5 text-amber-600" />}
                testId="section-weaknesses"
              >
                <ul className="space-y-2">
                  {profile.weaknesses.map((weakness, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground">
                      <span className="text-amber-600 mt-1">•</span>
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>

            {/* 스트레스 상황 & 회복 방법 */}
            <Section 
              title="스트레스 상황 & 회복 방법" 
              icon={<Zap className="w-5 h-5" />}
              testId="section-stress"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.stress}
              </p>
            </Section>

            {/* 연애·배우자 성향 */}
            <Section 
              title="연애·배우자 성향" 
              icon={<Heart className="w-5 h-5" />}
              testId="section-love"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {profile.loveStyle}
              </p>
            </Section>

            {/* 궁합 정보 */}
            <Section 
              title="잘 맞는 유형 / 궁합 좋은 유형" 
              icon={<Sparkles className="w-5 h-5" />}
              testId="section-compatibility"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-green-700 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    잘 맞는 유형
                  </h4>
                  <div className="space-y-3">
                    {profile.goodMatches.map((item, index) => (
                      <div key={index} className="bg-green-50 p-3 rounded-lg">
                        <p className="font-medium text-green-800">{item.type}</p>
                        <p className="text-green-700 text-sm mt-1">{item.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-amber-700 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    충돌 가능성 있는 유형
                  </h4>
                  <div className="space-y-3">
                    {profile.badMatches.map((item, index) => (
                      <div key={index} className="bg-amber-50 p-3 rounded-lg">
                        <p className="font-medium text-amber-800">{item.type}</p>
                        <p className="text-amber-700 text-sm mt-1">{item.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* 성장·조언 */}
            <Card className="bg-gradient-to-r from-primary/10 to-secondary/5 border-0" style={{ borderRadius: '12px' }}>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2" data-testid="section-growth-title">
                  <Lightbulb className="w-5 h-5" />
                  성장·개발 조언
                </h3>
                <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-growth">
                  {profile.growth}
                </p>
              </CardContent>
            </Card>

            {/* 추천 직업군 */}
            <Section 
              title="추천 직업군" 
              icon={<Briefcase className="w-5 h-5" />}
              testId="section-jobs"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {profile.jobRecommendations.map((job, index) => (
                  <Badge key={index} variant="secondary" className="justify-start px-3 py-2 text-sm">
                    {job}
                  </Badge>
                ))}
              </div>
            </Section>

            {/* 라이프스타일 키워드 */}
            <div className="border-t pt-8" data-testid="section-keywords">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                라이프스타일 키워드
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.lifestyleKeywords.map((keyword, index) => (
                  <Badge key={index} className="px-4 py-2 text-sm">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 안내문 */}
            <div className="bg-secondary/30 p-4 rounded-lg" data-testid="text-disclaimer">
              <p className="text-sm text-muted-foreground">
                본 테스트는 가벼운 자기이해용 MBTI 성향 테스트입니다. 
                공식 MBTI 검사가 아니므로, 재미로 참고하시고 결과에 절대적 의미를 두지 마세요.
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
            data-testid="button-retake"
          >
            <RotateCcw className="w-4 h-4" />
            다시 테스트하기
          </Button>
          <Button
            onClick={handleGoHome}
            size="lg"
            className="gap-2"
            data-testid="button-home"
          >
            <Home className="w-4 h-4" />
            다른 테스트 보기
          </Button>
        </div>
      </div>
    </div>
  );
}

function Section({ 
  title, 
  icon, 
  children, 
  testId 
}: { 
  title: string; 
  icon?: React.ReactNode; 
  children: React.ReactNode;
  testId?: string;
}) {
  return (
    <div data-testid={testId}>
      <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        {icon}
        {title}
      </h2>
      {children}
    </div>
  );
}
