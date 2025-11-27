import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { enneagramQuestions } from '@/data/enneagram-questions';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { enneagramQuestionsKo, enneagramQuestionsEn, enneagramOptionsKo, enneagramOptionsEn } from '@/lib/translations';

export default function EnneagramTestPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const currentQuestion = enneagramQuestions[currentQuestionIndex];
  const questionText = language === 'ko' ? enneagramQuestionsKo[currentQuestionIndex + 1] : enneagramQuestionsEn[currentQuestionIndex + 1];
  const optionsText = language === 'ko' ? enneagramOptionsKo[Math.min(currentQuestionIndex, 1)] : enneagramOptionsEn[Math.min(currentQuestionIndex, 1)];
  const progress = ((currentQuestionIndex + 1) / enneagramQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === enneagramQuestions.length - 1;

  const handleAnswer = (type: number) => {
    const newAnswers = { ...answers, [currentQuestion.id]: type };
    setAnswers(newAnswers);

    if (isLastQuestion) {
      calculateAndNavigateToResults(newAnswers);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const calculateAndNavigateToResults = (finalAnswers: Record<number, number>) => {
    const scores: Record<number, number> = {
      1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0
    };

    Object.values(finalAnswers).forEach((type) => {
      scores[type]++;
    });

    let maxScore = 0;
    let enneagramType = 1;

    Object.entries(scores).forEach(([type, score]) => {
      if (score > maxScore) {
        maxScore = score;
        enneagramType = parseInt(type);
      }
    });

    setLocation(`/enneagram-result?type=${enneagramType}`);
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
      <div className="container mx-auto max-w-4xl">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="mb-6"
          data-testid="button-back-home"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {language === 'ko' ? '홈으로' : 'Back Home'}
        </Button>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  {language === 'ko' ? `질문 ${currentQuestionIndex + 1} / ${enneagramQuestions.length}` : `Question ${currentQuestionIndex + 1} / ${enneagramQuestions.length}`}
                </h2>
                <span className="text-sm text-muted-foreground" data-testid="text-progress-percentage">
                  {Math.round(progress)}%
                </span>
              </div>
              <Progress value={progress} className="h-2" data-testid="progress-test" />
            </div>

            <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-8 text-center leading-relaxed" data-testid="text-question">
              {questionText}
            </h3>

            <div className="grid gap-3">
              {optionsText.map((optionText, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(index + 1)}
                  className="w-full h-auto py-4 px-6 text-sm md:text-base hover-elevate transition-all text-left justify-start"
                  variant="outline"
                  data-testid={`button-answer-${index}`}
                >
                  <span className="flex-1">{optionText}</span>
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
