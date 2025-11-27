import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { adhdQuestions } from '@/data/adhd-questions';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ADHDTestPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    focus: 0,
    distraction: 0,
    impulsivity: 0
  });

  const currentQuestion = adhdQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / adhdQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === adhdQuestions.length - 1;

  const handleScore = (points: number) => {
    const newScores = { 
      ...scores, 
      [currentQuestion.category]: scores[currentQuestion.category] + points 
    };
    setScores(newScores);

    if (isLastQuestion) {
      navigateToResults(newScores);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const navigateToResults = (finalScores: Record<string, number>) => {
    const focusScore = finalScores.focus;
    const distractionScore = finalScores.distraction;
    const impulsivityScore = finalScores.impulsivity;
    
    setLocation(`/adhd-result?focus=${focusScore}&distraction=${distractionScore}&impulsivity=${impulsivityScore}`);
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
              {language === 'ko' ? 'ADHD 성향 체크' : 'ADHD Trait Check'}
            </h1>
            <p className="text-center text-muted-foreground mb-8">
              {language === 'ko' 
                ? '집중·산만·충동 성향을 가볍게 점검해보세요' 
                : 'Lightly assess your focus, attention, and impulsivity traits'}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  {language === 'ko' 
                    ? `질문 ${currentQuestionIndex + 1} / ${adhdQuestions.length}`
                    : `Question ${currentQuestionIndex + 1} / ${adhdQuestions.length}`}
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
                { label: language === 'ko' ? '그렇지 않은 편이다' : 'Disagree', value: 2 },
                { label: language === 'ko' ? '보통이다' : 'Neutral', value: 3 },
                { label: language === 'ko' ? '그런 편이다' : 'Agree', value: 4 },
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

            {currentQuestionIndex > 0 && (
              <div className="mt-8 flex justify-center">
                <Button
                  variant="ghost"
                  onClick={handlePrevious}
                  data-testid="button-previous"
                >
                  {language === 'ko' ? '이전 질문' : 'Previous Question'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
