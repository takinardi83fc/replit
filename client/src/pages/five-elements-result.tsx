import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getFiveElementProfile, fiveElementProfiles, FiveElementType } from '@/data/five-elements-questions-new';
import { Home, RotateCcw, Star, AlertTriangle, Lightbulb, CheckCircle, Briefcase, Calendar, Palette } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import CopyLinkButton from '@/components/CopyLinkButton';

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

  const elementEmojis: Record<FiveElementType, string> = {
    wood: '🌳',
    fire: '🔥',
    earth: '⛰️',
    metal: '🪨',
    water: '💧'
  };

  const maxScore = 16;
  const scoreEntries = Object.entries(profile.scores) as [FiveElementType, number][];
  scoreEntries.sort((a, b) => b[1] - a[1]);

  // 동점 케이스 처리
  const isFullTie = profile.resultType === 'full_tie';
  const isPartialTie = profile.resultType === 'partial_tie';

  let headerBgColor: string;
  let resultTitle: string;
  let resultTitleEn: string;
  let resultSubtitle: string;
  let resultSubtitleEn: string;
  let headerEmoji: string;

  if (isFullTie) {
    // 완전 동점
    headerBgColor = 'linear-gradient(135deg, #86efac 0%, #fca5a5 25%, #fcd34d 50%, #e5e7eb 75%, #93c5fd 100%)';
    resultTitle = '균형형';
    resultTitleEn = 'Balanced';
    resultSubtitle = '모든 오행이 조화롭게 균형을 이루고 있어요.';
    resultSubtitleEn = 'All five elements are in harmonious balance.';
    headerEmoji = '⚖️';
  } else if (isPartialTie) {
    // 부분 동점
    const dominantNames = profile.dominantElements
      .map(el => language === 'ko' ? elementNames[el].ko : elementNames[el].en)
      .join(' × ');
    resultTitle = `복합형 — ${dominantNames}`;
    resultTitleEn = `Dual/Multi — ${dominantNames}`;
    resultSubtitle = `${profile.dominantElements.length}가지 기운이 함께 강하게 나타났어요. 상황에 따라 번갈아 드러날 수 있어요.`;
    resultSubtitleEn = `${profile.dominantElements.length} elemental energies are equally strong. Different aspects may emerge depending on the situation.`;
    headerEmoji = '🔄';
    // 부분 동점일 때 배경색: 지배적 오행들의 평균 색상
    const dominantColor = typeColors[profile.dominantElements[0]];
    headerBgColor = dominantColor;
  } else {
    // 단일 - 기존 방식
    headerBgColor = typeColors[profile.type as FiveElementType];
    resultTitle = language === 'ko' ? profile.nameKo : profile.nameEn;
    resultTitleEn = profile.nameEn;
    resultSubtitle = language === 'ko' ? profile.summaryKo : profile.summaryEn;
    resultSubtitleEn = profile.summaryEn;
    headerEmoji = profile.emoji;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader
            className="text-center py-12"
            style={{
              background: headerBgColor,
              borderRadius: '18px 18px 0 0'
            }}
          >
            <div className="text-6xl mb-4">{headerEmoji}</div>
            <div className="mb-4">
              <Badge className="text-2xl font-bold px-6 py-2 bg-white/80 text-foreground" data-testid="badge-element">
                {resultTitle}
              </Badge>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground mb-4" data-testid="text-summary">
              {resultSubtitle}
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            {/* 동점 케이스: 모든 오행 표시 */}
            {isFullTie && (
              <div className="grid grid-cols-5 gap-2 text-center">
                {(['wood', 'fire', 'earth', 'metal', 'water'] as FiveElementType[]).map(element => (
                  <div key={element} className="bg-muted/30 rounded-xl p-4">
                    <div className="text-4xl mb-2">{elementEmojis[element]}</div>
                    <div className="font-semibold text-sm">{elementNames[element].ko}</div>
                    <div className="text-xs text-muted-foreground">{elementNames[element].en}</div>
                    <div className="text-lg font-bold mt-2">{profile.scores[element]}</div>
                  </div>
                ))}
              </div>
            )}

            {/* 부분 동점 케이스: 지배적 오행들 강조 */}
            {isPartialTie && (
              <div className="bg-muted/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 text-center">
                  {language === 'ko' ? '당신의 오행 조합' : 'Your Elemental Combination'}
                </h3>
                <div className="flex justify-center gap-4 flex-wrap mb-6">
                  {profile.dominantElements.map((element, idx) => (
                    <div key={element} className="text-center">
                      <div className="text-5xl mb-2">{elementEmojis[element]}</div>
                      <div className="font-bold text-lg">{elementNames[element].ko}</div>
                      <div className="text-sm text-muted-foreground">{profile.scores[element]}</div>
                      {idx < profile.dominantElements.length - 1 && <div className="text-2xl">+</div>}
                    </div>
                  ))}
                </div>
                <p className="text-center text-foreground leading-relaxed">
                  {language === 'ko'
                    ? `${profile.dominantElements.map(el => elementNames[el].ko).join('과 ')}의 특성이 모두 강하게 나타나요. 당신은 상황과 사람에 따라 다양한 모습을 보여줄 수 있는 유연한 성향입니다.`
                    : `Both ${profile.dominantElements.map(el => elementNames[el].en).join(' and ')} characteristics are equally strong. You have a flexible nature that can adapt and show different sides depending on situations and people.`
                  }
                </p>
              </div>
            )}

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

            {/* 단일 또는 부분 동점일 때만 상세 정보 표시 */}
            {!isFullTie && (
              <>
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
              </>
            )}

            {/* 완전 동점일 때 특별 메시지 */}
            {isFullTie && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  {language === 'ko' ? '당신에 대해' : 'About You'}
                </h3>
                <p className="text-foreground leading-relaxed">
                  {language === 'ko'
                    ? '목·화·토·금·수 다섯 오행의 특성이 모두 균형을 이루고 있습니다. 당신은 어떤 상황에도 유연하게 적응할 수 있으며, 다양한 관점과 접근 방식을 모두 소화할 수 있는 매우 다재다능한 사람입니다. 이는 고정된 틀에 얽매이지 않고 상황과 사람에 맞춰 행동할 수 있다는 의미로, 매우 의미 있는 상태입니다.'
                    : 'All five elemental characteristics—wood, fire, earth, metal, and water—are in perfect balance within you. You are exceptionally versatile, able to adapt flexibly to any situation and integrate diverse perspectives and approaches. This means you\'re not confined by rigid patterns and can adjust your actions based on circumstances and people, which is a truly meaningful state of being.'
                  }
                </p>
              </div>
            )}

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
