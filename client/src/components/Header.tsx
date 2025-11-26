export default function Header() {
  return (
    <header className="bg-gradient-to-b from-secondary/40 to-background py-12 md:py-16">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3" data-testid="text-logo">
          LET ME KNOW ME
        </h1>
        <p className="text-base md:text-lg text-muted-foreground mb-2" data-testid="text-subtitle-1">
          나를 알아보는 테스트 실험실
        </p>
        <p className="text-sm md:text-base text-muted-foreground" data-testid="text-subtitle-2">
          MBTI · 음양오행 · 사주 · 직업 · 성향 테스트까지 한 곳에
        </p>
      </div>
    </header>
  );
}
