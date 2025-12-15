import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getFiveElementProfile, FiveElementType } from '@/data/five-elements-questions-new';
import { Home, RotateCcw, Star, AlertTriangle, Lightbulb, CheckCircle, Briefcase, Calendar, Palette } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function FiveElementsResultPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();

  const params = new URLSearchParams(window.location.search);
  const answersParam = params.get('answers');
  
  let answers: Record<number, number> = {};
  try {
    answers = answersParam ? JSON.parse(decodeURIComponent(answersParam)) : {};
  } catch {
    answers = {};
  }

  const profile = Object.keys(answers).length > 0 ? getFiveElementProfile(answers) : null;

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
    setLocation('/five-elements-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  const typeColors: Record<FiveElementType, string> = {
    wood: '#86efac',
    fire: '#fca5a5',
    earth: '#fcd34d',
    metal: '#e5e7eb',
    water: '#93c5fd'
  };

  const elementNames: Record<FiveElementType, { ko: string; en: string }> = {
    wood: { ko: '목', en: 'Wood' },
    fire: { ko: '화', en: 'Fire' },
    earth: { ko: '토', en: 'Earth' },
    metal: { ko: '금', en: 'Metal' },
    water: { ko: '수', en: 'Water' }
  };

  const maxScore = 16;
  const scoreEntries = Object.entries(profile.scores) as [FiveElementType, number][];
  scoreEntries.sort((a, b) => b[1] - a[1]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12" style={{ backgroundColor: typeColors[profile.type], borderRadius: '18px 18px 0 0' }}>
            <div className="text-6xl mb-4">{profile.emoji}</div>
            <div className="mb-4">
              <Badge className="text-2xl font-bold px-6 py-2 bg-white/80 text-foreground" data-testid="badge-element">
                {language === 'ko' ? profile.nameKo : profile.nameEn}
              </Badge>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground mb-4" data-testid="text-summary">
              {language === 'ko' ? profile.summaryKo : profile.summaryEn}
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            {/* 오행 점수 분포 */}
            <div className="bg-muted/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Palette className="w-5 h-5 text-primary" />
                {language === 'ko' ? '나의 오행 점수 분포' : 'My Five Elements Score Distribution'}
              </h3>
              <div className="space-y-3">
                {scoreEntries.map(([element, score]) => (
                  <div key={element} className="flex items-center gap-3">
                    <span className="w-16 text-sm font-medium">
                      {language === 'ko' ? elementNames[element].ko : elementNames[element].en}
                    </span>
                    <div className="flex-1 h-6 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(score / maxScore) * 100}%`,
                          backgroundColor: typeColors[element]
                        }}
                      />
                    </div>
                    <span className="w-12 text-sm text-right">{score}/{maxScore}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 계절/색상/오장 정보 */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-muted/30 rounded-xl p-4">
                <Calendar className="w-5 h-5 mx-auto mb-2 text-primary" />
                <div className="text-sm text-muted-foreground">{language === 'ko' ? '계절' : 'Season'}</div>
                <div className="font-semibold">{profile.season}</div>
              </div>
              <div className="bg-muted/30 rounded-xl p-4">
                <Palette className="w-5 h-5 mx-auto mb-2 text-primary" />
                <div className="text-sm text-muted-foreground">{language === 'ko' ? '색상' : 'Color'}</div>
                <div className="font-semibold">{profile.color}</div>
              </div>
              <div className="bg-muted/30 rounded-xl p-4">
                <Star className="w-5 h-5 mx-auto mb-2 text-primary" />
                <div className="text-sm text-muted-foreground">{language === 'ko' ? '오장' : 'Organ'}</div>
                <div className="font-semibold">{profile.organ}</div>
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

            {/* 강점과 약점 */}
            <div className="grid md:grid-cols-2 gap-6">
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
              <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  {language === 'ko' ? '약점' : 'Weaknesses'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(language === 'ko' ? profile.weaknessesKo : profile.weaknessesEn).map((weak, idx) => (
                    <Badge key={idx} variant="outline" className="bg-amber-100 dark:bg-amber-900/50 border-amber-300">
                      {weak}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* 추천 직업 */}
            <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-700 dark:text-purple-400 mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                {language === 'ko' ? '추천 직업' : 'Recommended Careers'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(language === 'ko' ? profile.careerKo : profile.careerEn).map((career, idx) => (
                  <Badge key={idx} variant="outline" className="bg-purple-100 dark:bg-purple-900/50 border-purple-300">
                    {career}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 조언 */}
            <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                {language === 'ko' ? '성장을 위한 조언' : 'Advice for Growth'}
              </h3>
              <p className="text-foreground leading-relaxed">
                {language === 'ko' ? profile.adviceKo : profile.adviceEn}
              </p>
            </div>

            {/* 면책조항 */}
            <div className="text-center text-sm text-muted-foreground pt-4 border-t">
              {language === 'ko' 
                ? '이 테스트는 재미를 위한 것이며, 전문적인 성격 분석을 대체하지 않습니다.' 
                : 'This test is for entertainment purposes and does not replace professional personality analysis.'}
            </div>
          </CardContent>
        </Card>

        {/* 액션 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
