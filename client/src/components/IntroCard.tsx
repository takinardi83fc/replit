import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

export default function IntroCard() {
  const { t } = useLanguage();

  return (
    <Card className="shadow-lg" style={{ borderRadius: '18px' }}>
      <CardContent className="p-8 md:p-12">
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6 text-center" data-testid="text-intro-heading">
          {t('intro.heading')}
        </h2>
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <p className="text-base md:text-lg text-foreground leading-relaxed" data-testid="text-intro-paragraph-1">
            {t('intro.paragraph1')}
          </p>
          <p className="text-base md:text-lg text-foreground leading-relaxed" data-testid="text-intro-paragraph-2">
            {t('intro.paragraph2')}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
