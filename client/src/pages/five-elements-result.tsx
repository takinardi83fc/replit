import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { elementDescriptions, fiveElementsQuestions } from '@/data/five-elements-questions';
import { Home, RotateCcw } from 'lucide-react';

export default function FiveElementsResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const element = params.get('element') as 'wood' | 'fire' | 'earth' | 'metal' | 'water';
  const result = element ? elementDescriptions[element] : null;

  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <p className="text-foreground mb-4">결과를 찾을 수 없습니다.</p>
            <Button onClick={() => setLocation('/')}>홈으로</Button>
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-4">
              <Badge className="text-4xl font-bold px-8 py-3">{result.name}</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              당신은 '{result.name}' 기운이 강한 사람입니다
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {result.description}
            </p>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">주요 특성</h2>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((keyword, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">오행 해석</h2>
              <p className="text-foreground leading-relaxed">
                {element === 'wood' && '목 기운은 봄의 신선한 에너지를 상징합니다. 새로운 것을 시작하고 성장하는 것을 좋아하는 당신은 주변 사람들에게 긍정적인 영향을 미칩니다. 도전을 두려워하지 않는 진취성이 당신의 가장 큰 장점입니다.'}
                {element === 'fire' && '화 기운은 여름의 뜨거운 에너지를 상징합니다. 표현력이 풍부하고 활동적인 당신은 항상 긍정의 에너지를 발산합니다. 주변을 밝고 따뜻하게 만드는 능력이 당신의 매력입니다.'}
                {element === 'earth' && '토 기운은 중심을 잡아주는 안정적인 에너지를 상징합니다. 신뢰할 수 있고 현실적인 당신은 다른 사람들의 의지가 됩니다. 배려심과 안정감이 당신의 가장 큰 강점입니다.'}
                {element === 'metal' && '금 기운은 가을의 명확하고 결단력 있는 에너지를 상징합니다. 논리적이고 체계적인 당신은 어떤 상황에서도 올바른 판단을 내립니다. 정확함과 효율성이 당신의 특징입니다.'}
                {element === 'water' && '수 기운은 겨울의 깊고 신비로운 에너지를 상징합니다. 창의적이고 직관력이 뛰어난 당신은 다른 사람이 보지 못하는 것을 봅니다. 깊이 있는 사고와 감성이 당신의 강점입니다.'}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={handleRetakeTest}
            size="lg"
            variant="outline"
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            다시 테스트하기
          </Button>
          <Button
            onClick={handleGoHome}
            size="lg"
            className="gap-2"
          >
            <Home className="w-4 h-4" />
            다른 테스트 보기
          </Button>
        </div>
      </div>
    </div>
  );
}
