import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { enneagramResults } from '@/data/enneagram-results';
import { Home, RotateCcw } from 'lucide-react';

export default function EnneagramResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const typeNum = parseInt(params.get('type') || '1');
  const result = enneagramResults[typeNum];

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
    setLocation('/enneagram-test');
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
              <Badge className="text-3xl md:text-4xl font-bold px-8 py-3" data-testid="badge-enneagram-type">
                유형 {result.type}
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3" data-testid="text-enneagram-name">
              {result.name}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-enneagram-description">
              {result.description}
            </p>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2" data-testid="text-characteristics-heading">
                <span className="text-2xl">✨</span>
                주요 특징
              </h2>
              <ul className="space-y-3">
                {result.characteristics.map((char, index) => (
                  <li key={index} className="flex items-start gap-3" data-testid={`text-characteristic-${index}`}>
                    <span className="text-primary mt-1">•</span>
                    <span className="text-foreground">{char}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2" data-testid="text-strengths-heading">
                  <span className="text-2xl">💪</span>
                  강점
                </h2>
                <div className="flex flex-wrap gap-2">
                  {result.strengths.map((strength, index) => (
                    <Badge key={index} variant="secondary" className="text-sm" data-testid={`badge-strength-${index}`}>
                      {strength}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2" data-testid="text-weaknesses-heading">
                  <span className="text-2xl">🔍</span>
                  개선할 점
                </h2>
                <div className="flex flex-wrap gap-2">
                  {result.weaknesses.map((weakness, index) => (
                    <Badge key={index} variant="outline" className="text-sm" data-testid={`badge-weakness-${index}`}>
                      {weakness}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2" data-testid="text-growth-heading">
                <span className="text-2xl">🌱</span>
                성장 방향
              </h2>
              <ul className="space-y-3">
                {result.growthPath.map((path, index) => (
                  <li key={index} className="flex items-start gap-3" data-testid={`text-growth-${index}`}>
                    <span className="text-primary mt-1">→</span>
                    <span className="text-foreground">{path}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={handleRetakeTest}
            size="lg"
            variant="outline"
            className="gap-2"
            data-testid="button-retake-test"
          >
            <RotateCcw className="w-4 h-4" />
            다시 테스트하기
          </Button>
          <Button
            onClick={handleGoHome}
            size="lg"
            className="gap-2"
            data-testid="button-go-home"
          >
            <Home className="w-4 h-4" />
            다른 테스트 보기
          </Button>
        </div>
      </div>
    </div>
  );
}
