export default function Footer() {
  return (
    <footer className="bg-secondary/60 py-12 md:py-16 mt-16">
      <div className="container mx-auto px-6 text-center">
        <p className="text-base font-medium text-foreground mb-2" data-testid="text-footer-title">
          LET ME KNOW ME · 나를 알아보는 실험실
        </p>
        <p className="text-xs md:text-sm text-muted-foreground" data-testid="text-footer-disclaimer">
          본 서비스의 테스트 결과는 참고용이며, 중요한 결정은 전문가와 상의해주세요.
        </p>
      </div>
    </footer>
  );
}
