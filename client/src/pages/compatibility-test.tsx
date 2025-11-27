import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { PersonProfile, calculateCompatibility } from '@/data/compatibility-utils';

const MBTI_OPTIONS = ['ISTJ', 'ISFJ', 'INFJ', 'INTJ', 'ISTP', 'ISFP', 'INFP', 'INTP', 'ESTP', 'ESFP', 'ENFP', 'ENTP', 'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ'];
const ATTACHMENT_OPTIONS = ['안정형', '불안형', '회피형', '혼돈형'];
const ENERGY_OPTIONS = ['내향(I)', '외향(E)'];
const EMOTION_OPTIONS = ['감정형(F)', '사고형(T)'];
const TRAIT_OPTIONS = ['논리형', '감정형', '직관형', '현실형'];

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold text-foreground mb-3">{label}</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover-elevate ${
              value === option
                ? 'bg-primary text-white'
                : 'bg-card border border-border text-foreground'
            }`}
            data-testid={`button-select-${label}-${option}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function PersonForm({ title, data, onChange }: { title: string; data: PersonProfile; onChange: (key: keyof PersonProfile, value: string) => void }) {
  return (
    <Card className="shadow-lg mb-6" style={{ borderRadius: '18px' }}>
      <CardHeader className="pb-4 border-b border-border/50" style={{ borderRadius: '18px 18px 0 0' }}>
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
      </CardHeader>
      <CardContent className="p-6">
        <div className="mb-4">
          <label className="block text-sm font-semibold text-foreground mb-3">이름</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="이름을 입력하세요"
            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground"
            data-testid={`input-name-${title}`}
          />
        </div>

        <SelectField
          label="MBTI"
          value={data.mbti}
          onChange={(v) => onChange('mbti', v)}
          options={MBTI_OPTIONS}
        />

        <SelectField
          label="연애 애착 유형"
          value={data.attachment}
          onChange={(v) => onChange('attachment', v)}
          options={ATTACHMENT_OPTIONS}
        />

        <SelectField
          label="에너지 성향"
          value={data.energy}
          onChange={(v) => onChange('energy', v)}
          options={ENERGY_OPTIONS}
        />

        <SelectField
          label="감정/사고 유형"
          value={data.emotion}
          onChange={(v) => onChange('emotion', v)}
          options={EMOTION_OPTIONS}
        />

        <SelectField
          label="성향 유형"
          value={data.trait}
          onChange={(v) => onChange('trait', v)}
          options={TRAIT_OPTIONS}
        />
      </CardContent>
    </Card>
  );
}

export default function CompatibilityTestPage() {
  const [, setLocation] = useLocation();
  
  const [person1, setPerson1] = useState<PersonProfile>({
    name: '',
    mbti: 'MBTI',
    attachment: '안정형',
    energy: '외향(E)',
    emotion: '감정형(F)',
    trait: '논리형'
  });

  const [person2, setPerson2] = useState<PersonProfile>({
    name: '',
    mbti: 'MBTI',
    attachment: '안정형',
    energy: '외향(E)',
    emotion: '감정형(F)',
    trait: '논리형'
  });

  const handlePerson1Change = (key: keyof PersonProfile, value: string) => {
    setPerson1(prev => ({ ...prev, [key]: value }));
  };

  const handlePerson2Change = (key: keyof PersonProfile, value: string) => {
    setPerson2(prev => ({ ...prev, [key]: value }));
  };

  const handleCalculate = () => {
    if (!person1.name || person1.mbti === 'MBTI' || !person2.name || person2.mbti === 'MBTI') {
      alert('모든 정보를 입력해주세요');
      return;
    }

    const result = calculateCompatibility(person1, person2);
    const params = new URLSearchParams({
      p1Name: result.person1.name,
      p1Mbti: result.person1.mbti,
      p1Attachment: result.person1.attachment,
      p1Energy: result.person1.energy,
      p1Emotion: result.person1.emotion,
      p1Trait: result.person1.trait,
      p2Name: result.person2.name,
      p2Mbti: result.person2.mbti,
      p2Attachment: result.person2.attachment,
      p2Energy: result.person2.energy,
      p2Emotion: result.person2.emotion,
      p2Trait: result.person2.trait,
      totalScore: result.totalScore.toString(),
      compatibilityType: result.compatibilityType,
      mbtiScore: result.mbtiScore.toString(),
      attachmentScore: result.attachmentScore.toString(),
      emotionScore: result.emotionScore.toString(),
      traitScore: result.traitScore.toString(),
    });

    setLocation(`/compatibility-result?${params.toString()}`);
  };

  const handleBack = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Button variant="ghost" onClick={handleBack} className="mb-6" data-testid="button-back-home">
          <ArrowLeft className="w-4 h-4 mr-2" />
          홈으로
        </Button>

        <Card className="shadow-xl mb-8" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2 text-center" data-testid="text-page-title">
              궁합 테스트
            </h1>
            <p className="text-center text-muted-foreground mb-4">
              두 사람의 정보를 입력하고 궁합을 확인해보세요
            </p>
            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-4 text-sm text-muted-foreground border border-amber-200 dark:border-amber-900/50">
              ※ 본 테스트는 성향 기반의 가벼운 궁합 분석이며 관계의 성공을 보장하지 않습니다.
            </div>
          </CardContent>
        </Card>

        <PersonForm title="사용자 A" data={person1} onChange={handlePerson1Change} />
        <PersonForm title="사용자 B" data={person2} onChange={handlePerson2Change} />

        <div className="flex gap-4 justify-center">
          <Button onClick={handleCalculate} size="lg" data-testid="button-calculate">
            궁합 계산하기
          </Button>
        </div>
      </div>
    </div>
  );
}
