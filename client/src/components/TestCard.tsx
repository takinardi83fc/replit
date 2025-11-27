import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface TestCardProps {
  emoji: string;
  iconBgColor: string;
  title: string;
  description: string;
  href: string;
  isComingSoon?: boolean;
}

export default function TestCard({ 
  emoji, 
  iconBgColor, 
  title, 
  description, 
  href, 
  isComingSoon = false 
}: TestCardProps) {
  const { t } = useLanguage();
  const handleClick = () => {
    if (isComingSoon) {
      console.log('Coming soon test card clicked');
    } else {
      console.log(`Navigating to ${href}`);
      window.location.href = href;
    }
  };

  return (
    <Card 
      className="hover-elevate transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer h-full flex flex-col"
      style={{ borderRadius: '18px' }}
      onClick={handleClick}
      data-testid={`card-test-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardHeader className="pb-4">
        <div 
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto text-4xl"
          style={{ backgroundColor: iconBgColor }}
          data-testid={`icon-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {emoji}
        </div>
      </CardHeader>
      <CardContent className="flex-1 px-6 pb-4 text-center">
        <h3 className="text-lg md:text-xl font-semibold text-foreground mb-3" data-testid={`text-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-line" data-testid={`text-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
      </CardContent>
      <CardFooter className="px-6 pb-6 pt-2">
        <Button 
          className="w-full transition-colors duration-300"
          disabled={isComingSoon}
          variant={isComingSoon ? "secondary" : "default"}
          data-testid={`button-start-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {isComingSoon ? t('testCard.comingSoon') : t('testCard.startButton')}
        </Button>
      </CardFooter>
    </Card>
  );
}
