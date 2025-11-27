import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { psychopathyQuestions } from '@/data/psychopathy-questions';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function PsychopathyTestPage() {
  const [, setLocation] = useLocation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [impulsivityScore, setImpulsivityScore] = useState(0);
  const [riskSeekingScore, setRiskSeekingScore] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const currentQuestion = psychopathyQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / psychopathyQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === psychopathyQuestions.length - 1;

  const handleScore = (points: number) => {
    const newAnswers = { ...answers, [currentQuestion.id]: points };
    setAnswers(newAnswers);

    if ([1, 3, 5, 7, 9, 11, 13, 15].includes(currentQuestion.id)) {
      setImpulsivityScore(impulsivityScore + points);
    } else {
      setRiskSeekingScore(riskSeekingScore + points);
    }

    if (isLastQuestion) {
      navigateToResults(
        [1, 3, 5, 7, 9, 11, 13, 15].includes(currentQuestion.id)
          ? impulsivityScore + points
          : impulsivityScore,
        [1, 3, 5, 7, 9, 11, 13, 15].includes(currentQuestion.id)
          ? riskSeekingScore
          : riskSeekingScore + points
      );
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const navigateToResults = (finalImpulsivity: number, finalRiskSeeking: number) => {
    setLocation(`/psychopathy-result?impulsivity=${finalImpulsivity}&riskSeeking=${finalRiskSeeking}`);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      const prevQuestion = psychopathyQuestions[currentQuestionIndex - 1];
      const prevAnswer = answers[prevQuestion.id];
      
      if (prevAnswer) {
        if ([1, 3, 5, 7, 9, 11, 13, 15].includes(prevQuestion.id)) {
          setImpulsivityScore(impulsivityScore - prevAnswer);
        } else {
          setRiskSeekingScore(riskSeekingScore - prevAnswer);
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
              사이코패스 성향 체크
            </h1>
            <p className="text-center text-muted-foreground mb-4">
              나는 신중형일까, 충동형일까? 내 위험추구 성향을 확인해보세요
            </p>
            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-4 text-sm text-muted-foreground border border-amber-200 dark:border-amber-900/50">
              ※ 이 테스트는 가벼운 자기이해용 체크이며, 정신건강 또는 성격 장애(사이코패스, 반사회적 성격장애 등)에 대한 진단이나 판정을 제공하지 않습니다.
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  질문 {currentQuestionIndex + 1} / {psychopathyQuestions.length}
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
