import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getJobProfile } from '@/data/job-aptitude-questions-new';
import { Home, RotateCcw, Briefcase, Star, Lightbulb, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import CopyLinkButton from '@/components/CopyLinkButton';

export default function JobResultPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();

  const params = new URLSearchParams(window.location.search);
  const score = parseInt(params.get('score') || '0');
  const profile = getJobProfile(score);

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
    setLocation('/job-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  const typeColors: Record<string, string> = {
    stable: '#dbeafe',
    analytical: '#e9d5ff',
    creative: '#fce7f3',
    extroverted: '#fef3c7'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12" style={{ backgroundColor: typeColors[profile.type], borderRadius: '18px 18px 0 0' }}>
            <div className="text-6xl mb-4">{profile.emoji}</div>
            <div className="mb-4">
              <div className="text-lg font-semibold text-foreground/70 mb-2">
                {language === 'ko' ? `점수: ${score}점 (${profile.scoreRange})` : `Score: ${score} points (${profile.scoreRange})`}
              </div>
              <Badge className="text-2xl font-bold px-6 py-2 bg-white/80 text-foreground" data-testid="badge-type">
                {language === 'ko' ? profile.nameKo : profile.nameEn}
              </Badge>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground mb-4" data-testid="text-summary">
              {language === 'ko' ? profile.summaryKo : profile.summaryEn}
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            {/* 추천 직업 */}
            <div className="bg-primary/5 rounded-xl p-6">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                {language === 'ko' ? '추천 직업군' : 'Recommended Careers'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(language === 'ko' ? profile.suitableJobsKo : profile.suitableJobsEn).map((job, idx) => (
                  <Badge key={idx} className="px-4 py-2 text-base" data-testid={`badge-job-${idx}`}>
                    {job}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 추천 산업 */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                {language === 'ko' ? '추천 산업' : 'Recommended Industries'}
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {(language === 'ko' ? profile.industryKo : profile.industryEn).map((industry, idx) => (
                  <div key={idx} className="bg-secondary/50 rounded-lg p-3 border border-border">
                    <p className="text-foreground text-sm">{industry}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 특징 */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                {language === 'ko' ? '주요 특징' : 'Key Characteristics'}
              </h3>
              <ul className="space-y-2">
                {(language === 'ko' ? profile.characteristicsKo : profile.characteristicsEn).map((char, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{char}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 강점 */}
            <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                {language === 'ko' ? '강점' : 'Strengths'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(language === 'ko' ? profile.strengthsKo : profile.strengthsEn).map((str, idx) => (
                  <Badge key={idx} variant="outline" className="bg-green-100 dark:bg-green-900/50 border-green-300">
                    {str}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 최적 근무 환경 */}
            <div className="border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">
                {language === 'ko' ? '최적 근무 환경' : 'Ideal Work Environment'}
              </h3>
              <ul className="space-y-2">
                {(language === 'ko' ? profile.workEnvironmentKo : profile.workEnvironmentEn).map((env, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-foreground">
                    <span className="text-primary mt-1">✓</span>
                    <span>{env}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 개발 영역 */}
            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-700 dark:text-amber-400 mb-4">
                {language === 'ko' ? '개발 영역' : 'Areas for Development'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(language === 'ko' ? profile.developmentAreasKo : profile.developmentAreasEn).map((area, idx) => (
                  <Badge key={idx} variant="outline" className="bg-amber-100 dark:bg-amber-900/50 border-amber-300">
                    {area}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 조언 */}
            <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                {language === 'ko' ? '커리어 조언' : 'Career Advice'}
              </h3>
              <p className="text-foreground leading-relaxed">
                {language === 'ko' ? profile.adviceKo : profile.adviceEn}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 액션 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <CopyLinkButton />
          <Button onClick={handleRetakeTest} variant="outline" className="flex items-center gap-2" data-testid="button-retake">
            <RotateCcw className="w-4 h-4" />
            {language === 'ko' ? '다시 하기' : 'Retake Test'}
          </Button>
          <Button onClick={handleGoHome} className="flex items-center gap-2" data-testid="button-home">
            <Home className="w-4 h-4" />
            {language === 'ko' ? '홈으로' : 'Back Home'}
          </Button>
        </div>
      </div>
    </div>
  );
}
