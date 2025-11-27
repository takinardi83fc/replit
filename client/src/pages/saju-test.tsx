import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useLocation } from 'wouter';
import { ArrowLeft, Calendar, RefreshCw } from 'lucide-react';
import KoreanLunarCalendar from 'korean-lunar-calendar';

export default function SajuTestPage() {
  const [, setLocation] = useLocation();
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
      setConversionError('양력 생년월일을 모두 입력해주세요.');
      return;
    }
    
    const calendar = new KoreanLunarCalendar();
    const success = calendar.setSolarDate(parseInt(solarYear), parseInt(solarMonth), parseInt(solarDay));
    
    if (!success) {
      setConversionError('유효하지 않은 날짜입니다. 1900~2050년 범위 내 날짜를 입력해주세요.');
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
      setLocation(`/saju-result?year=${year}&zodiac=${zodiacIndex}&month=${month}`);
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
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          홈으로
        </Button>

        <Card className="shadow-xl mb-6" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2 text-center">
              사주 테스트
            </h1>
            <p className="text-center text-muted-foreground">
              태어난 연월일시를 바탕으로 나의 기본 기질과 기운을 가볍게 살펴보는 테스트입니다.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xl mb-6 border-2 border-amber-200 bg-amber-50/50" style={{ borderRadius: '18px' }}>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-600" />
              </div>
              <h2 className="text-lg font-semibold text-amber-800">음력 생년월일을 입력해주세요</h2>
            </div>
            <p className="text-amber-700 text-sm mb-4">
              사주 테스트는 음력 생년월일을 기준으로 분석합니다. 정확한 결과를 위해 음력 날짜를 입력해주세요.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowConverter(!showConverter)}
              className="border-amber-300 text-amber-700 hover:bg-amber-100"
              data-testid="button-toggle-converter"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {showConverter ? '변환기 닫기' : '양력 → 음력 변환기 열기'}
            </Button>

            {showConverter && (
              <div className="mt-4 p-4 bg-white rounded-lg border border-amber-200">
                <h3 className="font-medium text-foreground mb-3">양력 → 음력 변환기</h3>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">양력 연도</label>
                    <Input
                      type="number"
                      placeholder="예: 1990"
                      value={solarYear}
                      onChange={(e) => setSolarYear(e.target.value)}
                      min="1900"
                      max="2050"
                      className="text-sm"
                      data-testid="input-solar-year"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">양력 월</label>
                    <Input
                      type="number"
                      placeholder="월"
                      value={solarMonth}
                      onChange={(e) => setSolarMonth(e.target.value)}
                      min="1"
                      max="12"
                      className="text-sm"
                      data-testid="input-solar-month"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">양력 일</label>
                    <Input
                      type="number"
                      placeholder="일"
                      value={solarDay}
                      onChange={(e) => setSolarDay(e.target.value)}
                      min="1"
                      max="31"
                      className="text-sm"
                      data-testid="input-solar-day"
                    />
                  </div>
                </div>
                <Button
                  onClick={convertToLunar}
                  size="sm"
                  className="w-full mb-3"
                  data-testid="button-convert"
                >
                  음력으로 변환
                </Button>

                {conversionError && (
                  <p className="text-red-500 text-sm mb-2" data-testid="text-conversion-error">{conversionError}</p>
                )}

                {lunarResult && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-green-800 font-medium text-center mb-2" data-testid="text-lunar-result">
                      음력: {lunarResult.year}년 {lunarResult.month}월 {lunarResult.day}일
                      {lunarResult.intercalation && ' (윤달)'}
                    </p>
                    <Button
                      onClick={applyLunarDate}
                      size="sm"
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-100"
                      data-testid="button-apply-lunar"
                    >
                      이 날짜로 입력하기
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12 space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                출생 연도 (음력)
              </label>
              <Input
                type="number"
                placeholder="예: 1990"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                min="1900"
                max={currentYear}
                data-testid="input-year"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                출생 월 (음력)
              </label>
              <Select value={month} onValueChange={setMonth}>
                <SelectTrigger data-testid="select-month">
                  <SelectValue placeholder="월을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 12 }, (_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()}>
                      {i + 1}월
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                출생 일 (음력)
              </label>
              <Select value={day} onValueChange={setDay}>
                <SelectTrigger data-testid="select-day">
                  <SelectValue placeholder="일을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 31 }, (_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()}>
                      {i + 1}일
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                출생 시간
              </label>
              <Select value={hour} onValueChange={setHour}>
                <SelectTrigger data-testid="select-hour">
                  <SelectValue placeholder="시간을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 24 }, (_, i) => (
                    <SelectItem key={i} value={i.toString()}>
                      {String(i).padStart(2, '0')}시
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleSubmit}
              size="lg"
              className="w-full"
              disabled={!year || !month || !day || !hour}
              data-testid="button-submit"
            >
              결과 보기
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
