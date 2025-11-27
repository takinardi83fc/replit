import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getImpulsivityProfile } from '@/data/impulsivity-profiles';
import { Home, RotateCcw, Zap, AlertTriangle, TrendingUp, Lightbulb, Activity } from 'lucide-react';

export default function ImpulsivityResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const impulsivityScore = parseInt(params.get('impulsivity') || '20');
  const riskSeekingScore = parseInt(params.get('riskSeeking') || '20');
  const profile = getImpulsivityProfile(impulsivityScore, riskSeekingScore);

  if (!profile) {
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-8 md:py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-10 md:py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-6">
              <Badge className="text-2xl md:text-3xl font-bold px-6 py-2">
                {profile.name}
              </Badge>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {profile.summary}
            </p>
          </CardHeader>

          <CardContent className="p-6 md:p-10 space-y-8">
            <div className="bg-card/50 rounded-xl p-6 border border-border/50">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                나의 결정 스타일
              </h3>
              <p className="text-foreground leading-relaxed whitespace-pre-line text-sm">{profile.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card/50 rounded-xl p-6 border border-border/50">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  장점으로 작용하는 부분
                </h3>
                <ul className="space-y-2">
                  {profile.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground text-sm">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card/50 rounded-xl p-6 border border-border/50">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  문제로 이어질 수 있는 부분
                </h3>
                <ul className="space-y-2">
                  {profile.considerations.map((consideration, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground text-sm">
                      <span className="text-amber-600 mt-1">!</span>
                      <span>{consideration}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-card/50 rounded-xl p-6 border border-border/50">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                일·대인관계에서 주의할 점
              </h3>
              <p className="text-foreground leading-relaxed whitespace-pre-line text-sm">{profile.workAdvice}</p>
            </div>

            <div className="bg-card/50 rounded-xl p-6 border border-border/50">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                건강하게 에너지를 쓰는 방법
              </h3>
              <p className="text-foreground leading-relaxed whitespace-pre-line text-sm">{profile.healthyEnergy}</p>
            </div>

            <div className="bg-red-50 dark:bg-red-950 p-6 rounded-xl border border-red-200 dark:border-red-800">
              <p className="text-sm text-red-900 dark:text-red-100 font-semibold leading-relaxed">
                ※ 이 테스트는 가벼운 자기이해용 체크이며,<br />
                정신건강 또는 성격 장애(사이코패스, 반사회적 성격장애 등)에 대한<br />
                진단이나 판정을 제공하지 않습니다.<br />
                위험 행동이나 충동조절이 어렵다고 느껴진다면,<br />
                전문 상담가나 정신건강의학과 전문의와 상의해 보세요.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => setLocation('/impulsivity-test')}
            size="lg"
            variant="outline"
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            다시 테스트하기
          </Button>
          <Button
            onClick={() => setLocation('/')}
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
