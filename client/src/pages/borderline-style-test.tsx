import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { borderlineStyleQuestions } from '@/data/borderline-style-questions';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function BorderlineStyleTestPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    processingSpeed: 0,
    infoStyle: 0,
    planningStyle: 0,
    taskStyle: 0
  });

  const currentQuestion = borderlineStyleQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / borderlineStyleQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === borderlineStyleQuestions.length - 1;

  const handleScore = (points: number) => {
    let axisScore = points;
    // reverse 방향은 역점수로 (5점 -> 1점, 1점 -> 5점)
    if (currentQuestion.direction === 'reverse') {
      axisScore = 6 - points;
    }

    const newScores = {
      ...scores,
      [currentQuestion.axis]: scores[currentQuestion.axis] + axisScore
    };
    setScores(newScores);

    if (isLastQuestion) {
      navigateToResults(newScores);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const navigateToResults = (finalScores: Record<string, number>) => {
    const params = new URLSearchParams({
      processingSpeed: finalScores.processingSpeed.toString(),
      infoStyle: finalScores.infoStyle.toString(),
      planningStyle: finalScores.planningStyle.toString(),
      taskStyle: finalScores.taskStyle.toString()
    });
    setLocation(`/borderline-style-result?${params.toString()}`);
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
              {language === 'ko' ? '경계성 지능성향 체크' : 'Borderline Intelligence Style Check'}
            </h1>
            <p className="text-center text-muted-foreground mb-8">
              {language === 'ko'
                ? '나는 어떤 방식으로 생각하고 배우는 사람인지 가볍게 확인해보세요'
                : 'Lightly check how you think and learn'}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  {language === 'ko'
                    ? `질문 ${currentQuestionIndex + 1} / ${borderlineStyleQuestions.length}`
                    : `Question ${currentQuestionIndex + 1} / ${borderlineStyleQuestions.length}`}
                </h2>
                <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-10 text-center leading-relaxed">
              {currentQuestion.question}
            </h3>

            <div className="grid gap-3">
              {[
                { label: language === 'ko' ? '전혀 아니다' : 'Strongly Disagree', value: 1 },
                { label: language === 'ko' ? '별로 아니다' : 'Disagree', value: 2 },
                { label: language === 'ko' ? '보통이다' : 'Neutral', value: 3 },
                { label: language === 'ko' ? '어느 정도 그렇다' : 'Agree', value: 4 },
                { label: language === 'ko' ? '매우 그렇다' : 'Strongly Agree', value: 5 }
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

            <div className="mt-8 flex justify-center gap-4">
              {currentQuestionIndex > 0 && (
                <Button
                  variant="ghost"
                  onClick={handlePrevious}
                  data-testid="button-previous"
                >
                  {language === 'ko' ? '이전 질문' : 'Previous'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
