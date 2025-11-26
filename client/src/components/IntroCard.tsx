import { Card, CardContent } from '@/components/ui/card';

export default function IntroCard() {
  return (
    <Card className="shadow-lg" style={{ borderRadius: '18px' }}>
      <CardContent className="p-8 md:p-12">
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6 text-center" data-testid="text-intro-heading">
          오늘, 나는 어떤 사람일까?
        </h2>
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <p className="text-base md:text-lg text-foreground leading-relaxed" data-testid="text-intro-paragraph-1">
            나를 이해하는 가장 쉬운 방법은 질문을 통해 나를 바라보는 거예요.
          </p>
          <p className="text-base md:text-lg text-foreground leading-relaxed" data-testid="text-intro-paragraph-2">
            LET ME KNOW ME에서는 MBTI, 음양오행, 사주, 직업적합도, 에니어그램 테스트로 나를 여러 각도에서 살펴볼 수 있어요.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
