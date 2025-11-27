import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { shadowpersonaQuestions } from '@/data/shadowpersona-questions';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function ShadowPersonaTestPage() {
  const [, setLocation] = useLocation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [maskedScore, setMaskedScore] = useState(0);
  const [stormScore, setStormScore] = useState(0);
  const [flameScore, setFlameScore] = useState(0);
  const [visionaryScore, setVisionaryScore] = useState(0);
  const [rebelScore, setRebelScore] = useState(0);
  const [protectorScore, setProtectorScore] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const currentQuestion = shadowpersonaQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / shadowpersonaQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === shadowpersonaQuestions.length - 1;

  const handleScore = (points: number) => {
    const newAnswers = { ...answers, [currentQuestion.id]: points };
    setAnswers(newAnswers);

    let newMasked = maskedScore;
    let newStorm = stormScore;
    let newFlame = flameScore;
    let newVisionary = visionaryScore;
    let newRebel = rebelScore;
    let newProtector = protectorScore;

    if (currentQuestion.shadow === 'masked-strategist') {
      newMasked += points;
    } else if (currentQuestion.shadow === 'quiet-storm') {
      newStorm += points;
    } else if (currentQuestion.shadow === 'buried-flame') {
      newFlame += points;
    } else if (currentQuestion.shadow === 'detached-visionary') {
      newVisionary += points;
    } else if (currentQuestion.shadow === 'hidden-rebel') {
      newRebel += points;
    } else if (currentQuestion.shadow === 'silent-protector') {
      newProtector += points;
    }

    if (isLastQuestion) {
      navigateToResults(newMasked, newStorm, newFlame, newVisionary, newRebel, newProtector);
    } else {
      setMaskedScore(newMasked);
      setStormScore(newStorm);
      setFlameScore(newFlame);
      setVisionaryScore(newVisionary);
      setRebelScore(newRebel);
      setProtectorScore(newProtector);
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const navigateToResults = (masked: number, storm: number, flame: number, visionary: number, rebel: number, protector: number) => {
    setLocation(`/shadowpersona-result?masked=${masked}&storm=${storm}&flame=${flame}&visionary=${visionary}&rebel=${rebel}&protector=${protector}`);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      const prevQuestion = shadowpersonaQuestions[currentQuestionIndex - 1];
      const prevAnswer = answers[prevQuestion.id];
      
      if (prevAnswer) {
        if (prevQuestion.shadow === 'masked-strategist') {
          setMaskedScore(maskedScore - prevAnswer);
        } else if (prevQuestion.shadow === 'quiet-storm') {
          setStormScore(stormScore - prevAnswer);
        } else if (prevQuestion.shadow === 'buried-flame') {
          setFlameScore(flameScore - prevAnswer);
        } else if (prevQuestion.shadow === 'detached-visionary') {
          setVisionaryScore(visionaryScore - prevAnswer);
        } else if (prevQuestion.shadow === 'hidden-rebel') {
          setRebelScore(rebelScore - prevAnswer);
        } else if (prevQuestion.shadow === 'silent-protector') {
          setProtectorScore(protectorScore - prevAnswer);
        }
      }
      
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleBack = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <div className="container mx-auto max-w-3xl">
        <Button variant="ghost" onClick={handleBack} className="mb-6" data-testid="button-back-home">
          <ArrowLeft className="w-4 h-4 mr-2" />
          홈으로
        </Button>

        <Card className="shadow-xl mb-6" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2 text-center" data-testid="text-page-title">
              섀도우 페르소나 테스트
            </h1>
            <p className="text-center text-muted-foreground mb-4">
              당신의 숨겨진 면을 발견해보세요
            </p>
            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-4 text-sm text-muted-foreground border border-amber-200 dark:border-amber-900/50">
              ※ 본 테스트는 자기 성향을 탐색하는 엔터테인먼트용이며 심리적 진단이 아닙니다.
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  질문 {currentQuestionIndex + 1} / {shadowpersonaQuestions.length}
                </h2>
                <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-10 text-center">
              {currentQuestion.question}
            </h3>

            <div className="grid gap-3">
              {[
                { label: '전혀 그렇지 않다', value: 1 },
                { label: '그렇지 않은 편이다', value: 2 },
                { label: '보통이다', value: 3 },
                { label: '그런 편이다', value: 4 },
                { label: '매우 그렇다', value: 5 }
              ].map((option) => (
                <Button
                  key={option.value}
                  onClick={() => handleScore(option.value)}
                  className="w-full h-auto py-4 px-6 text-base hover-elevate"
                  variant="outline"
                  data-testid={`button-score-${option.value}`}
                >
                  {option.label}
                </Button>
              ))}
            </div>

            {currentQuestionIndex > 0 && (
              <div className="mt-8 flex justify-center">
                <Button variant="ghost" onClick={handlePrevious} data-testid="button-previous">
                  이전 질문
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
