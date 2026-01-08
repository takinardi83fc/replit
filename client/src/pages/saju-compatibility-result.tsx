import { useEffect, useState } from 'react';
import { useLocation, Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Heart, Copy, Check, Home, RefreshCw, Sparkles, AlertTriangle, MessageCircle, BarChart3, User } from 'lucide-react';
import type { CompatibilityResult, ElementDistribution } from '@shared/saju-compatibility';

const ELEMENT_COLORS: Record<string, string> = {
  '목': 'bg-green-500',
  '화': 'bg-red-500',
  '토': 'bg-yellow-600',
  '금': 'bg-gray-400',
  '수': 'bg-blue-500',
};

const ELEMENT_LABELS: Record<string, string> = {
  '목': '목(木)',
  '화': '화(火)',
  '토': '토(土)',
  '금': '금(金)',
  '수': '수(水)',
};

const GRADE_COLORS: Record<string, string> = {
  '최고': 'text-pink-500',
  '좋음': 'text-green-500',
  '보통': 'text-blue-500',
  '주의': 'text-orange-500',
};

const GRADE_BG_COLORS: Record<string, string> = {
  '최고': 'bg-pink-100 dark:bg-pink-900/30',
  '좋음': 'bg-green-100 dark:bg-green-900/30',
  '보통': 'bg-blue-100 dark:bg-blue-900/30',
  '주의': 'bg-orange-100 dark:bg-orange-900/30',
};

function ElementBar({ distribution, name }: { distribution: ElementDistribution; name: string }) {
  const total = Object.values(distribution).reduce((a, b) => a + b, 0);
  const elements = ['목', '화', '토', '금', '수'] as const;

  return (
    <div className="space-y-3">
      <h4 className="font-medium flex items-center gap-2">
        <User className="w-4 h-4" />
        {name}님의 오행
      </h4>
      <div className="space-y-2">
        {elements.map((el) => {
          const percentage = total > 0 ? (distribution[el] / total) * 100 : 0;
          return (
            <div key={el} className="flex items-center gap-3">
              <span className="w-12 text-sm font-medium">{ELEMENT_LABELS[el]}</span>
              <div className="flex-1 h-4 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full ${ELEMENT_COLORS[el]} transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="w-12 text-sm text-muted-foreground text-right">
                {percentage.toFixed(0)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function SajuCompatibilityResultPage() {
  const [location] = useLocation();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const resultId = searchParams.get('id');

  const { data: result, isLoading, error } = useQuery<CompatibilityResult>({
    queryKey: ['/api/compatibility/saju', resultId],
    queryFn: async () => {
      const response = await fetch(`/api/compatibility/saju/${resultId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch result');
      }
      return response.json();
    },
    enabled: !!resultId,
  });

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}/saju-compatibility-result?id=${resultId}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast({ title: '링크가 복사되었습니다!' });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ variant: 'destructive', title: '복사 실패', description: '링크를 복사할 수 없습니다.' });
    }
  };

  if (!resultId) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md mx-4">
            <CardContent className="pt-6 text-center">
              <p className="mb-4">결과 ID가 없습니다.</p>
              <Link href="/saju-compatibility-test">
                <Button>테스트 다시 하기</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Heart className="w-12 h-12 text-pink-500 animate-pulse mx-auto mb-4" />
            <p className="text-muted-foreground">궁합 결과를 불러오는 중...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md mx-4">
            <CardContent className="pt-6 text-center">
              <p className="mb-4 text-destructive">결과를 불러올 수 없습니다.</p>
              <Link href="/saju-compatibility-test">
                <Button>테스트 다시 하기</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Card className="mb-6 overflow-hidden">
            <div className={`${GRADE_BG_COLORS[result.grade]} p-6 text-center`}>
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/80 dark:bg-black/30 mb-4">
                <Heart className={`w-12 h-12 ${GRADE_COLORS[result.grade]}`} />
              </div>
              
              <h1 className="text-2xl md:text-3xl font-bold mb-2" data-testid="text-names">
                {result.personA.name} & {result.personB.name}
              </h1>
              
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="text-center">
                  <span className={`text-5xl md:text-6xl font-bold ${GRADE_COLORS[result.grade]}`} data-testid="text-score">
                    {result.score}
                  </span>
                  <span className="text-2xl text-muted-foreground">점</span>
                </div>
                <div className={`px-4 py-2 rounded-full ${GRADE_BG_COLORS[result.grade]} border-2 border-current ${GRADE_COLORS[result.grade]}`}>
                  <span className="font-bold text-lg" data-testid="text-grade">{result.grade}</span>
                </div>
              </div>
              
              <p className="text-lg" data-testid="text-summary">{result.summary}</p>
            </div>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                오행 분포
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <ElementBar distribution={result.elementDistributionA} name={result.personA.name} />
              <hr className="border-border" />
              <ElementBar distribution={result.elementDistributionB} name={result.personB.name} />
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-1 mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-600">
                  <Sparkles className="w-5 h-5" />
                  잘 맞는 점
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.goodPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span data-testid={`text-good-point-${index}`}>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600">
                  <AlertTriangle className="w-5 h-5" />
                  주의할 점
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.cautionPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span data-testid={`text-caution-point-${index}`}>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-600">
                  <MessageCircle className="w-5 h-5" />
                  커뮤니케이션 팁
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.communicationTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span data-testid={`text-communication-tip-${index}`}>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" />
                상세 분석
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {result.detailedAnalysis.map((analysis, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-2 h-2 rounded-full bg-pink-500 mt-2" />
                    <span data-testid={`text-analysis-${index}`}>{analysis}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="outline"
              onClick={handleCopyLink}
              className="gap-2"
              data-testid="button-copy-link"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? '복사됨!' : 'URL 복사'}
            </Button>
            
            <Link href="/saju-compatibility-test">
              <Button variant="outline" className="gap-2 w-full sm:w-auto" data-testid="button-retry">
                <RefreshCw className="w-4 h-4" />
                다시 하기
              </Button>
            </Link>
            
            <Link href="/">
              <Button className="gap-2 w-full sm:w-auto" data-testid="button-home">
                <Home className="w-4 h-4" />
                홈으로
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
