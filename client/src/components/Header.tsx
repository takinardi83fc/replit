import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useViewCount } from '@/hooks/useViewCount';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Globe, Eye } from 'lucide-react';
import PwaInstallButton from '@/components/PwaInstallButton';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const viewCount = useViewCount();

  return (
    <header className="bg-gradient-to-b from-secondary/40 to-background py-16 md:py-20">
      <div className="container mx-auto px-6">
        {/* Top controls bar */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid="text-view-count">
            <Eye className="w-4 h-4" />
            <span>{t('header.views')}: {viewCount.toLocaleString()}</span>
          </div>
          
          <div className="flex gap-2">
            <PwaInstallButton />
            
            <Button
              size="sm"
              variant="outline"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="flex items-center gap-2"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
              <span className="hidden sm:inline text-xs">
                {theme === 'light' ? t('theme.dark') : t('theme.light')}
              </span>
            </Button>
            
            <Button
              size="sm"
              variant="outline"
              onClick={toggleLanguage}
              data-testid="button-language-toggle"
              className="flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline text-xs">{t('language')}</span>
            </Button>
          </div>
        </div>

        {/* Title section */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3" data-testid="text-logo">
            {t('header.title')}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground mb-2" data-testid="text-subtitle-1">
            {t('header.subtitle1')}
          </p>
          <p className="text-sm md:text-base text-muted-foreground" data-testid="text-subtitle-2">
            {t('header.subtitle2')}
          </p>
        </div>
      </div>
    </header>
  );
}
