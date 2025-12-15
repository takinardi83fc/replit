import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Home, RotateCcw, Star, TrendingUp, Heart, Briefcase, Lightbulb, Sparkles } from 'lucide-react';
import { zodiacs } from '@/data/saju-data';
import { getFortune2026 } from '@/data/fortune2026-data';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Fortune2026ResultPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();

  const params = new URLSearchParams(window.location.search);
  const year = params.get('year');
  const zodiacIndex = parseInt(params.get('zodiac') || '0');
  const month = parseInt(params.get('month') || '1');

  const zodiac = zodiacs[zodiacIndex] || '쥐띠';
  const fortune = getFortune2026(zodiacIndex, month);

  const handleRetakeTest = () => {
    setLocation('/fortune2026-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  const zodiacEmojis: Record<string, string> = {
    '쥐띠': '🐭',
    '소띠': '🐂',
    '호랑이띠': '🐯',
    '토끼띠': '🐰',
    '뱀띠': '🐍',
    '말띠': '🐴',
    '양띠': '🐑',
    '원숭이띠': '🐵',
    '닭띠': '🐔',
    '개띠': '🐕',
    '돼지띠': '🐷'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader
            className="text-center py-12 bg-gradient-to-b from-yellow-100 to-transparent"
            style={{ borderRadius: '18px 18px 0 0' }}
          >
            <div className="text-6xl mb-4">{zodiacEmojis[zodiac] || '✨'}</div>
            <div className="mb-4">
              <Badge className="text-2xl font-bold px-6 py-2 bg-white/80 text-foreground" data-testid="badge-zodiac">
                {zodiac}
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-1 ml-2" data-testid="badge-year">
                2026년
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-main-title">
              {language === 'ko'
                ? `${year}년생 ${zodiac}의 2026년 신년운세`
                : `2026 Fortune for ${zodiac} (born ${year})`}
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            {/* 전체 운세 */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 rounded-xl p-6">
              <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-600" />
                {language === 'ko' ? '2026년 전체 운세' : '2026 Overall Fortune'}
              </h3>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {language === 'ko' ? fortune.overall : fortune.overallEn}
              </p>
            </div>

            {/* 4가지 분야 운세 */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* 재정 운 */}
              <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  {language === 'ko' ? '재정 운' : 'Finance'}
                </h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {language === 'ko' ? fortune.finance : fortune.financeEn}
                </p>
              </div>

              {/* 건강 운 */}
              <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  {language === 'ko' ? '건강 운' : 'Health'}
                </h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {language === 'ko' ? fortune.health : fortune.healthEn}
                </p>
              </div>

              {/* 사랑 운 */}
              <div className="bg-pink-50 dark:bg-pink-950/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-pink-700 dark:text-pink-400 mb-3 flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  {language === 'ko' ? '사랑 운' : 'Love'}
                </h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {language === 'ko' ? fortune.love : fortune.loveEn}
                </p>
              </div>

              {/* 직업 운 */}
              <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-purple-700 dark:text-purple-400 mb-3 flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  {language === 'ko' ? '직업 운' : 'Career'}
                </h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {language === 'ko' ? fortune.career : fortune.careerEn}
                </p>
              </div>
            </div>

            {/* 조언 */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                {language === 'ko' ? '2026년 조언' : '2026 Advice'}
              </h3>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {language === 'ko' ? fortune.advice : fortune.adviceEn}
              </p>
            </div>

            {/* 길한 조건들 */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4">
                <div className="text-sm text-muted-foreground mb-1">
                  {language === 'ko' ? '길한 색' : 'Lucky Color'}
                </div>
                <div className="text-2xl font-bold">{fortune.luckyColor}</div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-950/30 rounded-xl p-4">
                <div className="text-sm text-muted-foreground mb-1">
                  {language === 'ko' ? '길한 숫자' : 'Lucky Number'}
                </div>
                <div className="text-2xl font-bold">{fortune.luckyNumber}</div>
              </div>
              <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-4">
                <div className="text-sm text-muted-foreground mb-1">
                  {language === 'ko' ? '길한 방향' : 'Lucky Direction'}
                </div>
                <div className="text-2xl font-bold">{fortune.luckyDirection}</div>
              </div>
            </div>

            {/* 면책조항 */}
            <div className="text-center text-sm text-muted-foreground pt-4 border-t">
              {language === 'ko'
                ? '이 신년운세는 재미를 위한 것이며, 전문적인 운세 분석을 대체하지 않습니다.'
                : 'This fortune is for entertainment and does not replace professional fortune telling.'}
            </div>
          </CardContent>
        </Card>

        {/* 액션 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={handleRetakeTest} variant="outline" className="flex items-center gap-2" data-testid="button-retake">
            <RotateCcw className="w-4 h-4" />
            {language === 'ko' ? '다시 보기' : 'Retake'}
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
