import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getADHDProfile } from '@/data/adhd-profiles';
import { Home, RotateCcw, AlertTriangle, Lightbulb, Zap, Heart, Target, Briefcase, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import CopyLinkButton from '@/components/CopyLinkButton';

export default function ADHDResultPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  
  const params = new URLSearchParams(window.location.search);
  const score = parseInt(params.get('score') || '48');
  const profile = getADHDProfile(score);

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
          <CardHeader className="text-center py-12" style={{ backgroundColor: typeColors[profile.type], borderRadius: '18px 18px 0 0' }}>
            <div className="text-6xl mb-4">{profile.emoji}</div>
            <Badge className="text-2xl font-bold px-6 py-2 bg-white/80 text-foreground" data-testid="badge-type">
              {language === 'ko' ? profile.nameKo : profile.nameEn}
            </Badge>
            <p className="text-lg font-medium text-foreground/70 mt-4" data-testid="text-score">
              {language === 'ko' ? `점수: ${score}점` : `Score: ${score} points`}
            </p>
            <h1 className="text-xl md:text-2xl font-bold text-foreground mt-4" data-testid="text-summary">
              {language === 'ko' ? profile.summaryKo : profile.summaryEn}
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            <div className="bg-muted/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                {language === 'ko' ? '상세 설명' : 'Detailed Description'}
              </h3>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {language === 'ko' ? profile.descriptionKo : profile.descriptionEn}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                {language === 'ko' ? '업무 패턴' : 'Work Pattern'}
              </h3>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {language === 'ko' ? profile.workPatternKo : profile.workPatternEn}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                {language === 'ko' ? '대인관계' : 'Relationships'}
              </h3>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {language === 'ko' ? profile.relationshipsKo : profile.relationshipsEn}
              </p>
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

            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                {language === 'ko' ? '주의할 점' : 'Points to Watch'}
              </h3>
              <ul className="space-y-2">
                {(language === 'ko' ? profile.cautionsKo : profile.cautionsEn).map((caution, idx) => (
                  <li key={idx} className="text-foreground">• {caution}</li>
                ))}
              </ul>
            </div>

            <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-700 dark:text-purple-400 mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                {language === 'ko' ? '대처 전략' : 'Coping Strategies'}
              </h3>
              <ul className="space-y-2">
                {(language === 'ko' ? profile.copingStrategiesKo : profile.copingStrategiesEn).map((strategy, idx) => (
                  <li key={idx} className="text-foreground">• {strategy}</li>
                ))}
              </ul>
            </div>

            <div className="bg-cyan-50 dark:bg-cyan-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-cyan-700 dark:text-cyan-400 mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                {language === 'ko' ? '추천 직업군' : 'Career Suggestions'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(language === 'ko' ? profile.careerSuggestionsKo : profile.careerSuggestionsEn).map((career, idx) => (
                  <Badge key={idx} variant="outline" className="bg-cyan-100 dark:bg-cyan-900/50 border-cyan-300">
                    {career}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="bg-indigo-50 dark:bg-indigo-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-indigo-700 dark:text-indigo-400 mb-3 flex items-center gap-2">
                <Target className="w-5 h-5" />
                {language === 'ko' ? '일상 생활 팁' : 'Daily Life Tips'}
              </h3>
              <ul className="space-y-2">
                {(language === 'ko' ? profile.dailyTipsKo : profile.dailyTipsEn).map((tip, idx) => (
                  <li key={idx} className="text-foreground">• {tip}</li>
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
