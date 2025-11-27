import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getJobProfile } from '@/data/jobProfiles';
import { jobTypeDescriptions } from '@/data/job-aptitude-questions';
import { 
  Home, 
  RotateCcw, 
  Briefcase, 
  TrendingUp, 
  AlertTriangle, 
  Building2, 
  XCircle, 
  Users, 
  Lightbulb,
  Target,
  Sparkles,
  User,
  BookOpen
} from 'lucide-react';

const typeNames: Record<string, string> = {
  analytical: '분석/논리형',
  people: '사람/서비스형',
  creative: '창의/콘텐츠형',
  stability: '안정/운영형'
};

const typeKeys: Record<string, string> = {
  analytical: 'analytical',
  people: 'people',
  creative: 'creative',
  stability: 'stability'
};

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

export default function JobResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const primary = params.get('primary') as keyof typeof jobTypeDescriptions;
  const secondary = params.get('secondary') as keyof typeof jobTypeDescriptions;

  const primaryInfo = primary ? jobTypeDescriptions[primary] : null;
  const profile = primary && secondary ? getJobProfile(typeKeys[primary], typeKeys[secondary]) : null;

  if (!primaryInfo) {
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
    setLocation('/job-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-primary/5 py-8 md:py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        
        {/* (1) 상단 배지 영역 */}
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-10 md:py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-6 space-y-4">
              <div>
                <Badge className="text-xl md:text-2xl font-bold px-6 py-2" data-testid="badge-main-type">
                  {typeNames[primary]}
                </Badge>
              </div>
              {secondary && (
                <p className="text-muted-foreground">
                  보조 유형: <Badge variant="secondary" data-testid="badge-sub-type">{typeNames[secondary]}</Badge>
                </p>
              )}
            </div>
            {profile ? (
              <>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-profile-title">
                  {profile.title}
                </h1>
                <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto text-sm md:text-base" data-testid="text-summary">
                  {profile.summary}
                </p>
              </>
            ) : (
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                당신의 추천 직업 유형
              </h1>
            )}
          </CardHeader>

          <CardContent className="p-6 md:p-10 space-y-10">
            
            {profile ? (
              <>
                {/* (2) 나의 일 스타일 한눈에 보기 */}
                <SectionCard>
                  <SectionTitle icon={User}>나의 일 스타일 한눈에 보기</SectionTitle>
                  <ul className="space-y-3" data-testid="list-work-style">
                    {profile.workStyleSummary.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </SectionCard>

                {/* (3) 주 유형 상세 해석 */}
                <SectionCard>
                  <SectionTitle icon={Target}>주 유형 상세 해석: {profile.mainType}</SectionTitle>
                  <div className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-main-description">
                    {profile.mainDescription}
                  </div>
                </SectionCard>

                {/* (4) 보조 유형 상세 해석 */}
                <SectionCard>
                  <SectionTitle icon={Sparkles}>보조 유형 상세 해석: {profile.subType}</SectionTitle>
                  <div className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-sub-description">
                    {profile.subDescription}
                  </div>
                </SectionCard>

                {/* (5) 강점 */}
                <SectionCard>
                  <SectionTitle icon={TrendingUp}>강점</SectionTitle>
                  <ul className="space-y-3" data-testid="list-strengths">
                    {profile.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-3 text-foreground">
                        <span className="text-green-500 mt-1">✓</span>
                        <span className="leading-relaxed">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </SectionCard>

                {/* (6) 주의할 점 / 약점 */}
                <SectionCard>
                  <SectionTitle icon={AlertTriangle}>주의할 점</SectionTitle>
                  <ul className="space-y-3" data-testid="list-weaknesses">
                    {profile.weaknesses.map((weakness, index) => (
                      <li key={index} className="flex items-start gap-3 text-foreground">
                        <span className="text-amber-500 mt-1">!</span>
                        <span className="leading-relaxed">{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </SectionCard>

                {/* (7) 잘 맞는 업무 환경 */}
                <SectionCard>
                  <SectionTitle icon={Building2}>잘 맞는 업무 환경</SectionTitle>
                  <p className="text-foreground leading-relaxed" data-testid="text-good-environment">
                    {profile.goodEnvironment}
                  </p>
                </SectionCard>

                {/* (8) 피하는 것이 좋은 환경 */}
                <SectionCard>
                  <SectionTitle icon={XCircle}>피하는 것이 좋은 환경</SectionTitle>
                  <p className="text-foreground leading-relaxed" data-testid="text-bad-environment">
                    {profile.badEnvironment}
                  </p>
                </SectionCard>

                {/* (9) 추천 직업군 */}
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

                {/* (10) 잘 맞는 업무 역할/포지션 */}
                <SectionCard>
                  <SectionTitle icon={Users}>잘 맞는 업무 역할</SectionTitle>
                  <div className="space-y-4" data-testid="list-good-roles">
                    {profile.goodRoles.map((role, index) => (
                      <div key={index} className="bg-background/50 rounded-lg p-4">
                        <h4 className="font-semibold text-foreground mb-1">{role.name}</h4>
                        <p className="text-muted-foreground text-sm">{role.description}</p>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                {/* (11) 성장/커리어 개발 조언 */}
                <SectionCard>
                  <SectionTitle icon={BookOpen}>성장 및 커리어 개발 조언</SectionTitle>
                  <div className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-growth-advice">
                    {profile.growthAdvice}
                  </div>
                </SectionCard>

                {/* (12) 추천 역량·스킬 태그 */}
                <SectionCard>
                  <SectionTitle icon={Lightbulb}>키우면 좋은 역량</SectionTitle>
                  <div className="flex flex-wrap gap-2" data-testid="list-skill-tags">
                    {profile.skillTags.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-sm py-1.5 px-3">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </SectionCard>

                {/* (13) 마무리 요약 문단 */}
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-xl p-6 md:p-8 border border-primary/20">
                  <h3 className="text-xl font-bold text-foreground mb-4 text-center">종합 정리</h3>
                  <p className="text-foreground leading-relaxed text-center" data-testid="text-final-summary">
                    {profile.finalSummary}
                  </p>
                </div>
              </>
            ) : (
              /* Fallback: 프로필이 없을 경우 기본 표시 */
              <>
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">주 유형: {typeNames[primary]}</h2>
                  <p className="text-foreground leading-relaxed mb-6">{primaryInfo.description}</p>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">추천 직업</h3>
                    <div className="flex flex-wrap gap-2">
                      {primaryInfo.jobs.map((job, index) => (
                        <Badge key={index} variant="secondary">{job}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {secondary && jobTypeDescriptions[secondary] && (
                  <div className="border-t pt-8">
                    <h2 className="text-2xl font-semibold text-foreground mb-4">보조 유형: {typeNames[secondary]}</h2>
                    <p className="text-foreground leading-relaxed mb-6">{jobTypeDescriptions[secondary].description}</p>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">추천 직업</h3>
                      <div className="flex flex-wrap gap-2">
                        {jobTypeDescriptions[secondary].jobs.map((job, index) => (
                          <Badge key={index} variant="outline">{job}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* (14) 하단 버튼 */}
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
