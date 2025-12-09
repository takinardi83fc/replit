import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getBIFProfile } from '@/data/bif-profiles';
import { Home, RotateCcw, AlertCircle, Lightbulb, CheckCircle, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

function SectionTitle({ icon: Icon, children, isWarning = false }: { icon: React.ComponentType<{ className?: string }>, children: React.ReactNode, isWarning?: boolean }) {
  const color = isWarning ? 'text-amber-600' : 'text-primary';
  return (
    <h3 className={`text-xl font-bold text-foreground mb-4 flex items-center gap-2`}>
      <Icon className={`w-5 h-5 ${color}`} />
      {children}
    </h3>
  );
}

export default function BorderlineStyleResultPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();

  const params = new URLSearchParams(window.location.search);
  const score = parseInt(params.get('score') || '0');
  const profile = getBIFProfile(score);

  if (!profile || score < 20 || score > 80) {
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
    A: '#E8F5E9',
    B: '#E3F2FD',
    C: '#FFF3E0',
    D: '#FFEBEE'
  };

  const typeBadgeColors: Record<string, string> = {
    A: '#4CAF50',
    B: '#2196F3',
    C: '#FF9800',
    D: '#F44336'
  };

  const scoreRanges: Record<string, { min: number, max: number }> = {
    A: { min: 20, max: 39 },
    B: { min: 40, max: 54 },
    C: { min: 55, max: 67 },
    D: { min: 68, max: 80 }
  };

  // 점수 범위 바 계산
  const getScorePercentage = () => {
    return ((score - 20) / 60) * 100;
  };

  const typeKey = profile.type === '높은 처리 능력형' ? 'A' : 
                  profile.type === '평균적 안정형' ? 'B' : 
                  profile.type === '구조화 필요형' ? 'C' : 'D';

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* 헤더 카드 */}
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12" style={{ backgroundColor: typeColors[typeKey], borderRadius: '18px 18px 0 0' }}>
            <div className="mb-4">
              <div className="text-lg font-semibold text-muted-foreground mb-2" data-testid="text-score-range">
                {language === 'ko' ? `점수: ${score}점` : `Score: ${score} points`}
              </div>
              <Badge
                className="text-2xl font-bold px-8 py-3"
                data-testid="badge-type"
                style={{ backgroundColor: typeBadgeColors[typeKey], color: 'white' }}
              >
                {language === 'ko' ? `🅰️ ${profile.type}` : `🅰️ ${profile.typeEng}`}
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-result-title">
              {language === 'ko' ? profile.summaryKo : profile.summaryEn}
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12">
            {/* 점수 바 */}
            <div className="mb-8">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>20</span>
                <span>39</span>
                <span>54</span>
                <span>67</span>
                <span>80</span>
              </div>
              <div className="h-3 bg-gradient-to-r from-green-500 via-blue-500 to-red-500 rounded-full overflow-hidden">
                <div
                  className="h-full bg-black/30 rounded-full transition-all duration-300"
                  style={{ width: `${getScorePercentage()}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>{language === 'ko' ? '높은 능력' : 'High Ability'}</span>
                <span>{language === 'ko' ? '평균 안정' : 'Average'}</span>
                <span>{language === 'ko' ? '지원 필요' : 'Support Needed'}</span>
              </div>
            </div>

            {/* 상세 설명 */}
            <div className="bg-card/50 rounded-xl p-6 border border-border/50 mb-8">
              <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-description">
                {language === 'ko' ? profile.descriptionKo : profile.descriptionEn}
              </p>
            </div>

            {/* 특징 섹션 */}
            <div className="mb-8">
              <SectionTitle icon={CheckCircle}>
                {language === 'ko' ? '주요 특징' : 'Key Characteristics'}
              </SectionTitle>
              <ul className="space-y-3">
                {(language === 'ko' ? profile.characteristicsKo : profile.characteristicsEn).map((char, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-foreground">
                    <span className="text-primary mt-1">✓</span>
                    <span>{char}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 추천사항 */}
            <div className="mb-8">
              <SectionTitle icon={Lightbulb} isWarning={typeKey === 'D'}>
                {language === 'ko' ? '학습 추천사항' : 'Learning Recommendations'}
              </SectionTitle>
              <div className="space-y-3">
                {(language === 'ko' ? profile.recommendationsKo : profile.recommendationsEn).map((rec, idx) => (
                  <div key={idx} className="bg-card/50 rounded-lg p-4 border border-border/50">
                    <p className="text-foreground">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 주의 사항 (D 유형만) */}
            {typeKey === 'D' && (
              <div className="mb-8 bg-amber-50 dark:bg-amber-950/20 rounded-xl p-6 border border-amber-200 dark:border-amber-800">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-amber-900 dark:text-amber-100 mb-2">
                      {language === 'ko' ? '중요한 안내' : 'Important Notice'}
                    </p>
                    <p className="text-amber-800 dark:text-amber-200 text-sm leading-relaxed">
                      {language === 'ko' 
                        ? '이 테스트는 자기이해를 위한 참고용이며, 정식 진단이 아닙니다. 필요한 경우 교육심리 전문가나 의료 전문가와 상담하시기 바랍니다.'
                        : 'This test is for self-reference only and is not a formal diagnosis. Please consult with an educational psychologist or healthcare professional if needed.'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 액션 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={handleRetakeTest}
            variant="outline"
            className="flex items-center gap-2"
            data-testid="button-retake-test"
          >
            <RotateCcw className="w-4 h-4" />
            {language === 'ko' ? '다시 하기' : 'Retake Test'}
          </Button>
          <Button
            onClick={handleGoHome}
            className="flex items-center gap-2"
            data-testid="button-go-home"
          >
            <Home className="w-4 h-4" />
            {language === 'ko' ? '홈으로' : 'Back Home'}
          </Button>
        </div>
      </div>
    </div>
  );
}
