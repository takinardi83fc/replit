import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useLocation } from 'wouter';
import { ArrowLeft, Calendar, RefreshCw } from 'lucide-react';
import KoreanLunarCalendar from 'korean-lunar-calendar';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Fortune2026TestPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [hour, setHour] = useState('');
  const currentYear = new Date().getFullYear();

  const [showConverter, setShowConverter] = useState(false);
  const [solarYear, setSolarYear] = useState('');
  const [solarMonth, setSolarMonth] = useState('');
  const [solarDay, setSolarDay] = useState('');
  const [lunarResult, setLunarResult] = useState<{ year: number; month: number; day: number; intercalation?: boolean } | null>(null);
  const [conversionError, setConversionError] = useState('');

  const convertToLunar = () => {
    setConversionError('');
    setLunarResult(null);
    
    if (!solarYear || !solarMonth || !solarDay) {
      setConversionError(language === 'ko' ? '양력 생년월일을 모두 입력해주세요.' : 'Please enter all dates in solar calendar.');
      return;
    }
    
    const calendar = new KoreanLunarCalendar();
    const success = calendar.setSolarDate(parseInt(solarYear), parseInt(solarMonth), parseInt(solarDay));
    
    if (!success) {
      setConversionError(language === 'ko' ? '유효하지 않은 날짜입니다. 1900~2050년 범위 내 날짜를 입력해주세요.' : 'Invalid date. Please enter a date between 1900-2050.');
      return;
    }
    
    const lunar = calendar.getLunarCalendar();
    setLunarResult(lunar);
  };

  const applyLunarDate = () => {
    if (lunarResult) {
      setYear(lunarResult.year.toString());
      setMonth(lunarResult.month.toString());
      setDay(lunarResult.day.toString());
      setShowConverter(false);
    }
  };

  const getZodiacIndex = (year: number): number => {
    return year % 12;
  };

  const handleSubmit = () => {
    if (year && month && day && hour) {
      const zodiacIndex = getZodiacIndex(parseInt(year));
      setLocation(`/fortune2026-result?year=${year}&zodiac=${zodiacIndex}&month=${month}`);
    }
  };

  const handleBack = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <div className="container mx-auto max-w-2xl">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="mb-6"
          data-testid="button-back-home"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {language === 'ko' ? '홈으로' : 'Back Home'}
        </Button>

        <Card className="shadow-xl mb-6" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2 text-center" data-testid="text-page-title">
              {language === 'ko' ? '2026년 신년운세' : '2026 New Year Fortune'}
            </h1>
            <p className="text-center text-muted-foreground">
              {language === 'ko' 
                ? '태어난 연월일시를 바탕으로 2026년 신년운세를 가볍게 살펴보는 테스트입니다.'
                : 'A fun test to explore your 2026 new year fortune based on your birth date and time.'}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xl mb-6 border-2 border-amber-200 bg-amber-50/50" style={{ borderRadius: '18px' }}>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-600" />
              </div>
              <h2 className="text-lg font-semibold text-amber-800">
                {language === 'ko' ? '음력 생년월일을 입력해주세요' : 'Please enter your lunar birth date'}
              </h2>
            </div>
            <p className="text-amber-700 text-sm mb-4">
              {language === 'ko'
                ? '신년운세는 음력 생년월일을 기준으로 분석합니다. 정확한 결과를 위해 음력 날짜를 입력해주세요.'
                : 'New year fortune is analyzed based on lunar calendar dates. Please enter your lunar date for accurate results.'}
            </p>
            <Button
              variant="outline"
              onClick={() => setShowConverter(!showConverter)}
              className="flex items-center gap-2"
              data-testid="button-convert-lunar"
            >
              <RefreshCw className="w-4 h-4" />
              {language === 'ko' ? '양력에서 음력으로 변환' : 'Convert solar to lunar'}
            </Button>

            {showConverter && (
              <div className="mt-6 p-6 bg-white dark:bg-slate-900 rounded-lg border">
                <h3 className="font-semibold mb-4">{language === 'ko' ? '양력 변환기' : 'Solar Calendar Converter'}</h3>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <Input
                    placeholder={language === 'ko' ? '년(YYYY)' : 'Year (YYYY)'}
                    value={solarYear}
                    onChange={(e) => setSolarYear(e.target.value)}
                    data-testid="input-solar-year"
                  />
                  <Input
                    placeholder={language === 'ko' ? '월(MM)' : 'Month (MM)'}
                    value={solarMonth}
                    onChange={(e) => setSolarMonth(e.target.value)}
                    data-testid="input-solar-month"
                  />
                  <Input
                    placeholder={language === 'ko' ? '일(DD)' : 'Day (DD)'}
                    value={solarDay}
                    onChange={(e) => setSolarDay(e.target.value)}
                    data-testid="input-solar-day"
                  />
                </div>
                <Button
                  onClick={convertToLunar}
                  className="w-full mb-4"
                  data-testid="button-do-convert"
                >
                  {language === 'ko' ? '변환하기' : 'Convert'}
                </Button>
                {conversionError && (
                  <p className="text-red-600 text-sm mb-4">{conversionError}</p>
                )}
                {lunarResult && (
                  <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded mb-4">
                    <p className="text-sm mb-2">
                      {language === 'ko'
                        ? `음력: ${lunarResult.year}년 ${lunarResult.month}월 ${lunarResult.day}일`
                        : `Lunar: ${lunarResult.year}/${lunarResult.month}/${lunarResult.day}`}
                    </p>
                    <Button
                      variant="default"
                      className="w-full"
                      onClick={applyLunarDate}
                      data-testid="button-apply-lunar"
                    >
                      {language === 'ko' ? '이 날짜로 적용' : 'Apply this date'}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent pb-4" style={{ borderRadius: '18px 18px 0 0' }}>
            <h2 className="text-xl font-bold text-foreground" data-testid="text-input-header">
              {language === 'ko' ? '음력 생년월일시 입력' : 'Enter lunar birth date and time'}
            </h2>
          </CardHeader>

          <CardContent className="p-8">
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {language === 'ko' ? '연도' : 'Year'}
                </label>
                <Input
                  placeholder={language === 'ko' ? '예: 1990' : 'e.g., 1990'}
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  data-testid="input-year"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {language === 'ko' ? '월' : 'Month'}
                </label>
                <Input
                  placeholder={language === 'ko' ? '1~12' : '1~12'}
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  data-testid="input-month"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {language === 'ko' ? '일' : 'Day'}
                </label>
                <Input
                  placeholder={language === 'ko' ? '1~31' : '1~31'}
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  data-testid="input-day"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {language === 'ko' ? '시간' : 'Hour'}
                </label>
                <Select value={hour} onValueChange={setHour}>
                  <SelectTrigger data-testid="select-hour">
                    <SelectValue placeholder={language === 'ko' ? '시간 선택' : 'Select hour'} />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 24 }, (_, i) => (
                      <SelectItem key={i} value={i.toString()} data-testid={`option-hour-${i}`}>
                        {i.toString().padStart(2, '0')}:00
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!year || !month || !day || !hour}
              className="w-full py-6 text-lg font-semibold"
              data-testid="button-submit"
            >
              {language === 'ko' ? '2026년 운세 보기' : 'View 2026 Fortune'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
