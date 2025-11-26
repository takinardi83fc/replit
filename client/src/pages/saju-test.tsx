import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function SajuTestPage() {
  const [, setLocation] = useLocation();
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [hour, setHour] = useState('');
  const currentYear = new Date().getFullYear();

  const handleSubmit = () => {
    if (year && month && day && hour) {
      const zodiacIndex = (parseInt(year) - 1900) % 12;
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

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12 space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                출생 연도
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
                출생 월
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
                출생 일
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
