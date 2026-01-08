import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getIntroExtroProfile } from '@/data/introvert-extrovert-questions-new';
import { Home, RotateCcw, Star, AlertTriangle, Lightbulb, CheckCircle, Heart, Briefcase, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import CopyLinkButton from '@/components/CopyLinkButton';

export default function IntrovertExtrovertResultPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();

  const params = new URLSearchParams(window.location.search);
  const iScore = parseInt(params.get('i') || '0');
  const eScore = parseInt(params.get('e') || '0');
  const profile = getIntroExtroProfile(iScore, eScore);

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
    setLocation('/introvert-extrovert-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  const typeColors: Record<string, string> = {
    introvert: '#8b5cf6',
    extrovert: '#f59e0b',
    ambivert: '#10b981'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12" style={{ backgroundColor: typeColors[profile.type], borderRadius: '18px 18px 0 0' }}>
            <div className="text-6xl mb-4">{profile.emoji}</div>
            <div className="mb-4">
              <div className="text-lg font-semibold text-white/70 mb-2">
                {language === 'ko' ? `내향 ${iScore}점 / 외향 ${eScore}점` : `Introvert ${iScore} / Extrovert ${eScore}`}
              </div>
              <Badge className="text-2xl font-bold px-6 py-2 bg-white/80 text-foreground" data-testid="badge-type">
                {language === 'ko' ? profile.nameKo : profile.nameEn}
              </Badge>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-white mt-4" data-testid="text-summary">
              {language === 'ko' ? profile.summaryKo : profile.summaryEn}
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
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

            <div className="bg-pink-50 dark:bg-pink-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-pink-700 dark:text-pink-400 mb-3 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                {language === 'ko' ? '관계 스타일' : 'Relationship Style'}
              </h3>
              <p className="text-foreground leading-relaxed">
                {language === 'ko' ? profile.relationshipStyleKo : profile.relationshipStyleEn}
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-400 mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                {language === 'ko' ? '업무 스타일' : 'Work Style'}
              </h3>
              <p className="text-foreground leading-relaxed">
                {language === 'ko' ? profile.workStyleKo : profile.workStyleEn}
              </p>
            </div>

            <div className="bg-orange-50 dark:bg-orange-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                {language === 'ko' ? '스트레스 대응' : 'Stress Response'}
              </h3>
              <p className="text-foreground leading-relaxed">
                {language === 'ko' ? profile.stressResponseKo : profile.stressResponseEn}
              </p>
            </div>

            <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-700 dark:text-purple-400 mb-3 flex items-center gap-2">
                <Target className="w-5 h-5" />
                {language === 'ko' ? '성장 영역' : 'Development Areas'}
              </h3>
              <p className="text-foreground leading-relaxed">
                {language === 'ko' ? profile.developmentAreasKo : profile.developmentAreasEn}
              </p>
            </div>

            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                {language === 'ko' ? '주의할 점' : 'Points to Watch'}
              </h3>
              <ul className="space-y-2">
                {(language === 'ko' ? profile.weaknessesKo : profile.weaknessesEn).map((weak, idx) => (
                  <li key={idx} className="text-foreground">• {weak}</li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                {language === 'ko' ? '성장을 위한 조언' : 'Advice for Growth'}
              </h3>
              <p className="text-foreground leading-relaxed">
                {language === 'ko' ? profile.adviceKo : profile.adviceEn}
              </p>
            </div>
          </CardContent>
        </Card>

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
