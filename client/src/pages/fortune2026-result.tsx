import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Home, RotateCcw, Star, TrendingUp, Heart, Briefcase, Lightbulb, Sparkles, Check, AlertCircle, Utensils, Calendar } from 'lucide-react';
import { zodiacs } from '@/data/saju-data';
import { getFortune2026 } from '@/data/fortune2026-data';
import { useLanguage } from '@/contexts/LanguageContext';
import CopyLinkButton from '@/components/CopyLinkButton';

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
      <div className="container mx-auto max-w-5xl">
        {/* 헤더 섹션 */}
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
              <p className="text-foreground leading-relaxed text-lg">
                {language === 'ko' ? fortune.overall : fortune.overallEn}
              </p>
            </div>

            {/* 4가지 분야 운세 - 확대 버전 */}
            <div className="space-y-6">
              {/* 재정 운 */}
              <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-6 border border-green-200 dark:border-green-900">
                <h3 className="text-xl font-bold text-green-700 dark:text-green-400 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  {language === 'ko' ? fortune.financeTitle : fortune.financeTitleEn}
                </h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {language === 'ko' ? '📊 운세 요약' : '📊 Fortune Summary'}
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      {language === 'ko' ? fortune.finance : fortune.financeEn}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {language === 'ko' ? '💡 상세 가이드' : '💡 Detailed Guide'}
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed whitespace-pre-line">
                      {language === 'ko' ? fortune.financeDetail : fortune.financeDetailEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* 건강 운 */}
              <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-6 border border-blue-200 dark:border-blue-900">
                <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400 mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  {language === 'ko' ? fortune.healthTitle : fortune.healthTitleEn}
                </h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {language === 'ko' ? '📊 운세 요약' : '📊 Fortune Summary'}
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      {language === 'ko' ? fortune.health : fortune.healthEn}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {language === 'ko' ? '💡 상세 가이드' : '💡 Detailed Guide'}
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed whitespace-pre-line">
                      {language === 'ko' ? fortune.healthDetail : fortune.healthDetailEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* 사랑 운 */}
              <div className="bg-pink-50 dark:bg-pink-950/30 rounded-xl p-6 border border-pink-200 dark:border-pink-900">
                <h3 className="text-xl font-bold text-pink-700 dark:text-pink-400 mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  {language === 'ko' ? fortune.loveTitle : fortune.loveTitleEn}
                </h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {language === 'ko' ? '📊 운세 요약' : '📊 Fortune Summary'}
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      {language === 'ko' ? fortune.love : fortune.loveEn}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {language === 'ko' ? '💡 상세 가이드' : '💡 Detailed Guide'}
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed whitespace-pre-line">
                      {language === 'ko' ? fortune.loveDetail : fortune.loveDetailEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* 직업 운 */}
              <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-6 border border-purple-200 dark:border-purple-900">
                <h3 className="text-xl font-bold text-purple-700 dark:text-purple-400 mb-4 flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  {language === 'ko' ? fortune.careerTitle : fortune.careerTitleEn}
                </h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {language === 'ko' ? '📊 운세 요약' : '📊 Fortune Summary'}
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      {language === 'ko' ? fortune.career : fortune.careerEn}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {language === 'ko' ? '💡 상세 가이드' : '💡 Detailed Guide'}
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed whitespace-pre-line">
                      {language === 'ko' ? fortune.careerDetail : fortune.careerDetailEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 조언 섹션 */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400 mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                {language === 'ko' ? '2026년 핵심 조언' : '2026 Key Advice'}
              </h3>
              <p className="text-foreground leading-relaxed text-lg whitespace-pre-line">
                {language === 'ko' ? fortune.advice : fortune.adviceEn}
              </p>
            </div>

            {/* 해야 할 일 & 피해야 할 일 */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-xl p-6 border border-emerald-200 dark:border-emerald-900">
                <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  {language === 'ko' ? '✨ 2026년에 꼭 하세요' : '✨ DO in 2026'}
                </h3>
                <ul className="space-y-2">
                  {(language === 'ko' ? fortune.doList : fortune.doListEn).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-6 border border-red-200 dark:border-red-900">
                <h3 className="text-lg font-bold text-red-700 dark:text-red-400 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  {language === 'ko' ? '⚠️ 2026년에 피하세요' : '⚠️ AVOID in 2026'}
                </h3>
                <ul className="space-y-2">
                  {(language === 'ko' ? fortune.avoidList : fortune.avoidListEn).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-red-600 dark:text-red-400 font-bold">✕</span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 길한 조건들 */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-700 dark:text-amber-400 mb-6 flex items-center gap-2">
                <Star className="w-5 h-5" />
                {language === 'ko' ? '🌟 2026년 행운의 조건' : '🌟 2026 Lucky Elements'}
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white dark:bg-black/20 rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground mb-1">
                    {language === 'ko' ? '길한 색' : 'Lucky Color'}
                  </div>
                  <div className="text-xl font-bold text-foreground">{fortune.luckyColor}</div>
                </div>
                <div className="bg-white dark:bg-black/20 rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground mb-1">
                    {language === 'ko' ? '길한 숫자' : 'Lucky Number'}
                  </div>
                  <div className="text-xl font-bold text-foreground">{fortune.luckyNumber}</div>
                </div>
                <div className="bg-white dark:bg-black/20 rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground mb-1">
                    {language === 'ko' ? '길한 방향' : 'Lucky Direction'}
                  </div>
                  <div className="text-xl font-bold text-foreground">{fortune.luckyDirection}</div>
                </div>
                <div className="bg-white dark:bg-black/20 rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground mb-1">
                    {language === 'ko' ? '길한 달' : 'Lucky Months'}
                  </div>
                  <div className="text-lg font-bold text-foreground">{fortune.luckyMonths}</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-black/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Utensils className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <div className="font-semibold text-foreground">
                      {language === 'ko' ? '길한 음식' : 'Lucky Food'}
                    </div>
                  </div>
                  <p className="text-sm text-foreground">{language === 'ko' ? fortune.luckyFood : fortune.luckyFoodEn}</p>
                </div>
                <div className="bg-white dark:bg-black/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <div className="font-semibold text-foreground">
                      {language === 'ko' ? '가장 좋은 달' : 'Best Months'}
                    </div>
                  </div>
                  <p className="text-sm text-foreground">{language === 'ko' ? fortune.luckyMonthsEn : fortune.luckyMonths}</p>
                </div>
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
          <CopyLinkButton />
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
