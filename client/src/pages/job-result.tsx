import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { jobTypeDescriptions } from '@/data/job-aptitude-questions';
import { Home, RotateCcw } from 'lucide-react';

const typeNames: Record<string, string> = {
  analytical: '분석/논리형',
  people: '사람/서비스형',
  creative: '창의/콘텐츠형',
  stability: '안정/운영형'
};

export default function JobResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const primary = params.get('primary') as keyof typeof jobTypeDescriptions;
  const secondary = params.get('secondary') as keyof typeof jobTypeDescriptions;

  const primaryInfo = primary ? jobTypeDescriptions[primary] : null;
  const secondaryInfo = secondary ? jobTypeDescriptions[secondary] : null;

  if (!primaryInfo) {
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
    setLocation('/job-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-4 space-y-3">
              <div>
                <Badge className="text-2xl font-bold px-6 py-2">{typeNames[primary]}</Badge>
              </div>
              {secondaryInfo && (
                <p className="text-muted-foreground">
                  보조 유형: <Badge variant="secondary">{typeNames[secondary]}</Badge>
                </p>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              당신의 추천 직업 유형
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">주 유형: {typeNames[primary]}</h2>
              <p className="text-foreground leading-relaxed mb-6">{primaryInfo.description}</p>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">추천 직업</h3>
                <div className="flex flex-wrap gap-2">
                  {primaryInfo.jobs.map((job, index) => (
                    <Badge key={index} variant="secondary">{job}</Badge>
                  ))}
                </div>
              </div>
            </div>

            {secondaryInfo && (
              <div className="border-t pt-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">보조 유형: {typeNames[secondary]}</h2>
                <p className="text-foreground leading-relaxed mb-6">{secondaryInfo.description}</p>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">추천 직업</h3>
                  <div className="flex flex-wrap gap-2">
                    {secondaryInfo.jobs.map((job, index) => (
                      <Badge key={index} variant="outline">{job}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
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
