import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { Home } from 'lucide-react';

export default function ComingSoonPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="container mx-auto max-w-2xl">
        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-12 text-center space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-3">
                준비 중입니다 🔮
              </h1>
              <p className="text-lg text-muted-foreground">
                더 많은 테스트가 곧 추가될 예정입니다.
              </p>
              <p className="text-base text-muted-foreground mt-4">
                새로운 자기이해 컨텐츠를 기대해 주세요!
              </p>
            </div>

            <Button
              onClick={() => setLocation('/')}
              size="lg"
              className="gap-2"
              data-testid="button-go-home"
            >
              <Home className="w-4 h-4" />
              메인으로 돌아가기
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
