import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { mbtiQuestions, type MBTIQuestion } from '@/data/mbti-questions';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { mbtiQuestionsKo, mbtiQuestionsEn } from '@/lib/translations';

export default function MBTITestPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B'>>({});

  const currentQuestion = mbtiQuestions[currentQuestionIndex];
  const currentQuestionData = language === 'ko' ? mbtiQuestionsKo[currentQuestionIndex] : mbtiQuestionsEn[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / mbtiQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === mbtiQuestions.length - 1;

  const handleAnswer = (choice: 'A' | 'B') => {
    const newAnswers = { ...answers, [currentQuestion.id]: choice };
    setAnswers(newAnswers);

    if (isLastQuestion) {
      calculateAndNavigateToResults(newAnswers);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const calculateAndNavigateToResults = (finalAnswers: Record<number, 'A' | 'B'>) => {
    const scores = {
      E: 0, I: 0,
      S: 0, N: 0,
      T: 0, F: 0,
      J: 0, P: 0
    };

    mbtiQuestions.forEach((question) => {
      const answer = finalAnswers[question.id];
      if (answer === 'A') {
        scores[question.optionA.type]++;
      } else if (answer === 'B') {
        scores[question.optionB.type]++;
      }
    });

    const mbtiType = 
      (scores.E >= scores.I ? 'E' : 'I') +
      (scores.S >= scores.N ? 'S' : 'N') +
      (scores.T >= scores.F ? 'T' : 'F') +
      (scores.J >= scores.P ? 'J' : 'P');

    setLocation(`/mbti-result?type=${mbtiType}`);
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

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  {language === 'ko' ? `질문 ${currentQuestionIndex + 1} / ${mbtiQuestions.length}` : `Question ${currentQuestionIndex + 1} / ${mbtiQuestions.length}`}
                </h2>
                <span className="text-sm text-muted-foreground" data-testid="text-progress-percentage">
                  {Math.round(progress)}%
                </span>
              </div>
              <Progress value={progress} className="h-2" data-testid="progress-test" />
            </div>

            <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-12 text-center leading-relaxed" data-testid="text-question">
              {currentQuestionData.question}
            </h3>

            <div className="space-y-4">
              <Button
                onClick={() => handleAnswer('A')}
                className="w-full h-auto py-6 px-6 text-base md:text-lg hover-elevate transition-all"
                variant="outline"
                data-testid="button-answer-a"
              >
                <span className="text-left w-full">{currentQuestionData.optionA}</span>
              </Button>
              <Button
                onClick={() => handleAnswer('B')}
                className="w-full h-auto py-6 px-6 text-base md:text-lg hover-elevate transition-all"
                variant="outline"
                data-testid="button-answer-b"
              >
                <span className="text-left w-full">{currentQuestionData.optionB}</span>
              </Button>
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
