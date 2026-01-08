import { useEffect, useState } from 'react';
import { useLocation, Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Heart, Copy, Check, Home, RefreshCw, Sparkles, AlertTriangle, MessageCircle, BarChart3, User, Zap, Users, ShieldCheck, Briefcase } from 'lucide-react';
import { GiBigDiamondRing } from 'react-icons/gi';
import type { CompatibilityResult, ElementDistribution } from '@shared/saju-compatibility';
import CopyLinkButton from '@/components/CopyLinkButton';

const RELATIONSHIP_ICONS = {
  '연인': Heart,
  '부부': ShieldCheck,
  '동업': Briefcase,
  '친구': Users
};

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

  const searchParams = new URLSearchParams(window.location.search);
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
                궁합 세부 점수
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: '오행 상생', key: 'generating' },
                { label: '성향 충돌 관리', key: 'personality' },
                { label: '감정 소통', key: 'communication' },
                { label: '장기 관계 안정성', key: 'stability' }
              ].map((item) => (
                <div key={item.key} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{item.label}</span>
                    <span className="text-muted-foreground">{(result.scoreBreakdown as any)[item.key].score}점</span>
                  </div>
                  <Progress value={(result.scoreBreakdown as any)[item.key].score} className="h-2" />
                  <p className="text-xs text-muted-foreground">{(result.scoreBreakdown as any)[item.key].description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                오행 상호작용
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <ElementBar distribution={result.elementDistributionA} name={result.personA.name} />
              <hr className="border-border" />
              <ElementBar distribution={result.elementDistributionB} name={result.personB.name} />
              <div className="mt-6 p-4 bg-muted/50 rounded-lg text-sm leading-relaxed">
                {result.elementRelationAnalysis}
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                현실 상황별 모습
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  다툼과 갈등 상황
                </h4>
                <p className="text-sm text-muted-foreground">{result.situationExamples.conflict}</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-500" />
                  중요한 의사결정 시
                </h4>
                <p className="text-sm text-muted-foreground">{result.situationExamples.decision}</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-pink-500" />
                  감정 회복 방식
                </h4>
                <p className="text-sm text-muted-foreground">{result.situationExamples.recovery}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                추천 관계 유형
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-6">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-full border border-primary/20">
                {(() => {
                  const Icon = RELATIONSHIP_ICONS[result.bestRelationshipType] || Users;
                  return <Icon className="w-6 h-6 text-primary" />;
                })()}
                <span className="text-xl font-bold text-primary">{result.bestRelationshipType} 관계</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                두 분은 특히 <span className="font-bold text-foreground">{result.bestRelationshipType}</span>로서 함께할 때 시너지가 더욱 잘 발휘되는 경향이 있습니다.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-6 border-pink-200 dark:border-pink-900/50 overflow-hidden">
            <div className="bg-pink-50 dark:bg-pink-900/20 p-4 border-b border-pink-100 dark:border-pink-900/30">
              <CardTitle className="flex items-center gap-2 text-pink-600">
                <GiBigDiamondRing className="w-5 h-5" />
                결혼 궁합 및 생활
              </CardTitle>
            </div>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">결혼 안정도</span>
                <span className="text-lg font-bold text-pink-500">{result.marriageCompatibility.score}점</span>
              </div>
              <Progress value={result.marriageCompatibility.score} className="h-3 bg-pink-100 dark:bg-pink-900/30" />
              
              <p className="text-sm leading-relaxed p-4 bg-pink-50/50 dark:bg-pink-900/10 rounded-lg border border-pink-100/50 dark:border-pink-900/20">
                {result.marriageCompatibility.analysis}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-green-600 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    함께하면 좋은 점
                  </h4>
                  <ul className="space-y-2">
                    {result.marriageCompatibility.pros.map((pro, i) => (
                      <li key={i} className="text-xs flex items-start gap-2">
                        <Check className="w-3 h-3 text-green-500 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    주의해야 할 점
                  </h4>
                  <ul className="space-y-2">
                    {result.marriageCompatibility.cons.map((con, i) => (
                      <li key={i} className="text-xs flex items-start gap-2">
                        <AlertTriangle className="w-3 h-3 text-orange-500 mt-0.5" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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
            <CopyLinkButton />
            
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
