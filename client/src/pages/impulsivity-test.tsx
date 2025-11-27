import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { impulsivityQuestions } from '@/data/impulsivity-questions';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function ImpulsivityTestPage() {
  const [, setLocation] = useLocation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [impulsivityScore, setImpulsivityScore] = useState(0);
  const [riskSeekingScore, setRiskSeekingScore] = useState(0);

  const currentQuestion = impulsivityQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / impulsivityQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === impulsivityQuestions.length - 1;

  const handleScore = (points: number) => {
    if ([1, 3, 4, 6, 9, 13, 16].includes(currentQuestion.id)) {
      setImpulsivityScore(impulsivityScore + points);
    } else {
      setRiskSeekingScore(riskSeekingScore + points);
    }

    if (isLastQuestion) {
      navigateToResults(
        [1, 3, 4, 6, 9, 13, 16].includes(currentQuestion.id)
          ? impulsivityScore + points
          : impulsivityScore,
        [1, 3, 4, 6, 9, 13, 16].includes(currentQuestion.id)
          ? riskSeekingScore
          : riskSeekingScore + points
      );
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const navigateToResults = (finalImpulsivity: number, finalRiskSeeking: number) => {
    setLocation(`/impulsivity-result?impulsivity=${finalImpulsivity}&riskSeeking=${finalRiskSeeking}`);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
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
              충동·위험추구 성향 체크
            </h1>
            <p className="text-center text-muted-foreground mb-8">
              나는 신중형일까, 스릴을 즐기는 타입일까? 나의 충동·위험추구 성향을 알아보세요.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  질문 {currentQuestionIndex + 1} / {impulsivityQuestions.length}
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
