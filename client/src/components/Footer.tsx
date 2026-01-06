import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary/60 py-12 md:py-16 mt-16 pb-[130px] sm:pb-12 md:pb-16">
      <div className="container mx-auto px-6 text-center">
        <p className="text-base font-medium text-foreground mb-2" data-testid="text-footer-title">
          LET ME KNOW ME
        </p>
        <p className="text-xs md:text-sm text-muted-foreground" data-testid="text-footer-disclaimer">
          {t('footer.disclaimer')}
        </p>
      </div>
    </footer>
  );
}
