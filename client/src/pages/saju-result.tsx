import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Home, RotateCcw, Heart, Briefcase, Users, Star, AlertTriangle, Sparkles, Compass } from 'lucide-react';
import { 
  zodiacs, 
  elements, 
  getZodiacData, 
  getElementData, 
  getCombinationDescription,
  type ZodiacData,
  type ElementData
} from '@/data/saju-data';
import CopyLinkButton from '@/components/CopyLinkButton';

export default function SajuResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const year = params.get('year');
  const zodiacIndex = parseInt(params.get('zodiac') || '0');
  const month = parseInt(params.get('month') || '1');

  const zodiac = zodiacs[zodiacIndex] || '쥐띠';
  const element = elements[(zodiacIndex + (month - 1)) % 5];
  const zodiacInfo = getZodiacData(zodiac);
  const elementInfo = getElementData(element);
  const combinationDescription = getCombinationDescription(zodiac, element);

  const handleRetakeTest = () => {
    setLocation('/saju-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  if (!zodiacInfo || !elementInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-foreground">결과를 불러오는 중 오류가 발생했습니다.</p>
          <Button onClick={handleGoHome} className="mt-4">홈으로 돌아가기</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-4 space-x-2" data-testid="badges-container">
              <Badge className="text-2xl font-bold px-6 py-2 inline-block" data-testid="badge-zodiac">{zodiac}</Badge>
              <Badge variant="secondary" className="text-lg px-4 py-1 inline-block" data-testid="badge-element">{element}의 기운</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground" data-testid="text-main-title">
              당신은 {year}년 {zodiac}에서 태어난 '{element}({elementInfo.hanja})의 기운'을 가진 사람입니다.
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-10">
            <Section 
              title="기본 성향" 
              icon={<Star className="w-5 h-5" />}
              testId="section-characteristics"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {zodiacInfo.characteristics}
              </p>
            </Section>

            <Section 
              title="인간관계 성향" 
              icon={<Users className="w-5 h-5" />}
              testId="section-relationships"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {zodiacInfo.relationships}
              </p>
            </Section>

            <Section 
              title="일·직업 성향" 
              icon={<Briefcase className="w-5 h-5" />}
              testId="section-career"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {zodiacInfo.career}
              </p>
            </Section>

            <div className="grid md:grid-cols-2 gap-6">
              <Section 
                title="강점" 
                icon={<Star className="w-5 h-5 text-green-600" />}
                testId="section-strengths"
              >
                <ul className="space-y-2">
                  {zodiacInfo.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground">
                      <span className="text-green-600 mt-1">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section 
                title="약점" 
                icon={<AlertTriangle className="w-5 h-5 text-amber-600" />}
                testId="section-weaknesses"
              >
                <ul className="space-y-2">
                  {zodiacInfo.weaknesses.map((weakness, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground">
                      <span className="text-amber-600 mt-1">•</span>
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>

            <Section 
              title={`${zodiac} + ${element}의 기운 키워드`}
              icon={<Sparkles className="w-5 h-5" />}
              testId="section-keywords"
            >
              <div className="flex flex-wrap gap-2">
                {zodiacInfo.keywords.map((keyword, index) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1 text-sm">
                    {keyword}
                  </Badge>
                ))}
                {elementInfo.strengths.slice(0, 3).map((strength, index) => (
                  <Badge key={`element-${index}`} variant="outline" className="px-3 py-1 text-sm">
                    {strength}
                  </Badge>
                ))}
              </div>
            </Section>

            <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-0" style={{ borderRadius: '12px' }}>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2" data-testid="section-combination-title">
                  <Sparkles className="w-5 h-5" />
                  {zodiac} + {element}의 기운을 가진 사람의 종합 성향
                </h3>
                <p className="text-foreground leading-relaxed whitespace-pre-line" data-testid="text-combination-description">
                  {combinationDescription}
                </p>
              </CardContent>
            </Card>

            <Section 
              title="연애·배우자 성향" 
              icon={<Heart className="w-5 h-5 text-pink-500" />}
              testId="section-love"
            >
              <p className="text-foreground leading-relaxed whitespace-pre-line mb-6">
                {zodiacInfo.loveTraits}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">잘 맞는 성향</h4>
                  <ul className="space-y-1">
                    {zodiacInfo.goodMatchTraits.map((trait, index) => (
                      <li key={index} className="text-green-700 text-sm flex items-start gap-2">
                        <span className="mt-1">•</span>
                        <span>{trait}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg">
                  <h4 className="font-medium text-amber-800 mb-2">주의해야 할 성향</h4>
                  <ul className="space-y-1">
                    {zodiacInfo.cautionMatchTraits.map((trait, index) => (
                      <li key={index} className="text-amber-700 text-sm flex items-start gap-2">
                        <span className="mt-1">•</span>
                        <span>{trait}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>

            <Section 
              title="궁합이 좋은 띠 / 주의해야 할 띠" 
              icon={<Heart className="w-5 h-5" />}
              testId="section-compatibility"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-green-700 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    궁합이 좋은 띠
                  </h4>
                  <div className="space-y-3">
                    {zodiacInfo.compatibleZodiacs.map((item, index) => (
                      <div key={index} className="bg-green-50 p-3 rounded-lg">
                        <p className="font-medium text-green-800">{item.name}</p>
                        <p className="text-green-700 text-sm mt-1">{item.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-red-700 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    주의해야 할 띠
                  </h4>
                  <div className="space-y-3">
                    {zodiacInfo.incompatibleZodiacs.map((item, index) => (
                      <div key={index} className="bg-red-50 p-3 rounded-lg">
                        <p className="font-medium text-red-800">{item.name}</p>
                        <p className="text-red-700 text-sm mt-1">{item.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            <Section 
              title="행운의 색상·숫자·방위" 
              icon={<Compass className="w-5 h-5" />}
              testId="section-lucky"
            >
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gradient-to-b from-primary/10 to-transparent rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">행운의 색</p>
                  <div className="flex justify-center gap-2 flex-wrap">
                    {zodiacInfo.luckyColors.map((color, index) => (
                      <Badge key={index} variant="outline" className="px-3 py-1">
                        {color}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-center p-4 bg-gradient-to-b from-primary/10 to-transparent rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">행운의 숫자</p>
                  <div className="flex justify-center gap-2">
                    {zodiacInfo.luckyNumbers.map((num, index) => (
                      <Badge key={index} className="w-8 h-8 rounded-full flex items-center justify-center p-0">
                        {num}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-center p-4 bg-gradient-to-b from-primary/10 to-transparent rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">행운의 방향</p>
                  <Badge variant="secondary" className="px-4 py-2">
                    {zodiacInfo.luckyDirection}
                  </Badge>
                </div>
              </div>
            </Section>

            <Card className="bg-gradient-to-r from-secondary/30 to-secondary/10 border-0" style={{ borderRadius: '12px' }}>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  {element}({elementInfo.hanja})의 기운 - {elementInfo.color} · {elementInfo.season}
                </h3>
                <p className="text-foreground leading-relaxed mb-4">
                  {elementInfo.description}
                </p>
                <p className="text-foreground leading-relaxed">
                  {elementInfo.personality}
                </p>
              </CardContent>
            </Card>

            <div className="bg-secondary/30 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground" data-testid="text-disclaimer">
                본 테스트는 가벼운 자기이해용 테스트이며, 실제 사주 풀이가 아닙니다. 
                재미로 참고하시고, 결과에 너무 의미를 두지 마세요.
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
