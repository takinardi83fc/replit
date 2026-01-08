import { useState } from 'react';
import { useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Heart, User, Calendar, Clock, ArrowRight, Loader2 } from 'lucide-react';
import type { CompatibilityResult } from '@shared/saju-compatibility';

interface PersonFormData {
  name: string;
  gender: 'male' | 'female';
  birthYear: string;
  birthMonth: string;
  birthDay: string;
  birthHour: string;
  calendarType: 'solar' | 'lunar';
}

const initialPersonData: PersonFormData = {
  name: '',
  gender: 'male',
  birthYear: '',
  birthMonth: '',
  birthDay: '',
  birthHour: '',
  calendarType: 'solar',
};

const years = Array.from({ length: 100 }, (_, i) => (new Date().getFullYear() - i).toString());
const months = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString().padStart(2, '0'));
const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));

export default function SajuCompatibilityTestPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [personA, setPersonA] = useState<PersonFormData>(initialPersonData);
  const [personB, setPersonB] = useState<PersonFormData>(initialPersonData);

  const compatibilityMutation = useMutation({
    mutationFn: async (data: { personA: any; personB: any }) => {
      const response = await apiRequest('POST', '/api/compatibility/saju', data);
      return response.json() as Promise<CompatibilityResult>;
    },
    onSuccess: (result) => {
      setLocation(`/saju-compatibility-result?id=${result.id}`);
    },
    onError: (error: any) => {
      toast({
        variant: 'destructive',
        title: '오류',
        description: error.message || '궁합 계산 중 오류가 발생했습니다.',
      });
    },
  });

  const validateForm = (): boolean => {
    if (!personA.name.trim() || !personB.name.trim()) {
      toast({ variant: 'destructive', title: '오류', description: '이름을 입력해주세요.' });
      return false;
    }
    if (!personA.birthYear || !personA.birthMonth || !personA.birthDay) {
      toast({ variant: 'destructive', title: '오류', description: '첫 번째 분의 생년월일을 입력해주세요.' });
      return false;
    }
    if (!personB.birthYear || !personB.birthMonth || !personB.birthDay) {
      toast({ variant: 'destructive', title: '오류', description: '두 번째 분의 생년월일을 입력해주세요.' });
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const parseHour = (hour: string): number | undefined => {
      if (!hour || hour === 'unknown') return undefined;
      const parsed = parseInt(hour);
      return isNaN(parsed) ? undefined : parsed;
    };

    const data = {
      personA: {
        name: personA.name.trim(),
        gender: personA.gender,
        birthYear: parseInt(personA.birthYear),
        birthMonth: parseInt(personA.birthMonth),
        birthDay: parseInt(personA.birthDay),
        birthHour: parseHour(personA.birthHour),
        calendarType: personA.calendarType,
      },
      personB: {
        name: personB.name.trim(),
        gender: personB.gender,
        birthYear: parseInt(personB.birthYear),
        birthMonth: parseInt(personB.birthMonth),
        birthDay: parseInt(personB.birthDay),
        birthHour: parseHour(personB.birthHour),
        calendarType: personB.calendarType,
      },
    };

    compatibilityMutation.mutate(data);
  };

  const renderPersonForm = (
    person: PersonFormData,
    setPerson: React.Dispatch<React.SetStateAction<PersonFormData>>,
    label: string,
    testIdPrefix: string
  ) => (
    <Card className="flex-1 min-w-[280px]">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <User className="w-5 h-5" />
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor={`${testIdPrefix}-name`}>이름</Label>
          <Input
            id={`${testIdPrefix}-name`}
            placeholder="이름을 입력하세요"
            value={person.name}
            onChange={(e) => setPerson({ ...person, name: e.target.value })}
            maxLength={20}
            data-testid={`input-${testIdPrefix}-name`}
          />
        </div>

        <div className="space-y-2">
          <Label>성별</Label>
          <RadioGroup
            value={person.gender}
            onValueChange={(value) => setPerson({ ...person, gender: value as 'male' | 'female' })}
            className="flex gap-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="male" id={`${testIdPrefix}-male`} data-testid={`radio-${testIdPrefix}-male`} />
              <Label htmlFor={`${testIdPrefix}-male`} className="cursor-pointer">남성</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="female" id={`${testIdPrefix}-female`} data-testid={`radio-${testIdPrefix}-female`} />
              <Label htmlFor={`${testIdPrefix}-female`} className="cursor-pointer">여성</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            생년월일
          </Label>
          <div className="grid grid-cols-3 gap-2">
            <Select
              value={person.birthYear}
              onValueChange={(value) => setPerson({ ...person, birthYear: value })}
            >
              <SelectTrigger data-testid={`select-${testIdPrefix}-year`}>
                <SelectValue placeholder="년도" />
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year}>{year}년</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={person.birthMonth}
              onValueChange={(value) => setPerson({ ...person, birthMonth: value })}
            >
              <SelectTrigger data-testid={`select-${testIdPrefix}-month`}>
                <SelectValue placeholder="월" />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month} value={month}>{parseInt(month)}월</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={person.birthDay}
              onValueChange={(value) => setPerson({ ...person, birthDay: value })}
            >
              <SelectTrigger data-testid={`select-${testIdPrefix}-day`}>
                <SelectValue placeholder="일" />
              </SelectTrigger>
              <SelectContent>
                {days.map((day) => (
                  <SelectItem key={day} value={day}>{parseInt(day)}일</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            출생시간 (선택)
          </Label>
          <Select
            value={person.birthHour}
            onValueChange={(value) => setPerson({ ...person, birthHour: value })}
          >
            <SelectTrigger data-testid={`select-${testIdPrefix}-hour`}>
              <SelectValue placeholder="모르면 비워두세요" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unknown">모름</SelectItem>
              {hours.map((hour) => (
                <SelectItem key={hour} value={hour}>{hour}시</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>양력/음력</Label>
          <RadioGroup
            value={person.calendarType}
            onValueChange={(value) => setPerson({ ...person, calendarType: value as 'solar' | 'lunar' })}
            className="flex gap-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="solar" id={`${testIdPrefix}-solar`} data-testid={`radio-${testIdPrefix}-solar`} />
              <Label htmlFor={`${testIdPrefix}-solar`} className="cursor-pointer">양력</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="lunar" id={`${testIdPrefix}-lunar`} data-testid={`radio-${testIdPrefix}-lunar`} />
              <Label htmlFor={`${testIdPrefix}-lunar`} className="cursor-pointer">음력</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pink-100 dark:bg-pink-900/30 mb-4">
              <Heart className="w-10 h-10 text-pink-500" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2" data-testid="text-title">
              사주 궁합 테스트
            </h1>
            <p className="text-muted-foreground" data-testid="text-description">
              두 사람의 사주 오행으로 궁합을 알아보세요
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-8">
            {renderPersonForm(personA, setPersonA, '첫 번째 분', 'personA')}
            
            <div className="flex items-center justify-center py-4 md:py-0">
              <div className="w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                <Heart className="w-6 h-6 text-pink-500" />
              </div>
            </div>
            
            {renderPersonForm(personB, setPersonB, '두 번째 분', 'personB')}
          </div>

          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={compatibilityMutation.isPending}
              className="min-w-[200px] h-14 text-lg gap-2"
              data-testid="button-submit"
            >
              {compatibilityMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  계산 중...
                </>
              ) : (
                <>
                  궁합 보기
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            * 출생시간을 입력하면 더 정확한 궁합을 볼 수 있습니다.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
