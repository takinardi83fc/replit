import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { attachmentQuestions } from '@/data/attachment-questions-new';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function AttachmentTestPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState({ anxious: 0, avoidant: 0, secure: 0 });

  const currentQuestion = attachmentQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / attachmentQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === attachmentQuestions.length - 1;

  const handleScore = (points: number) => {
    const newScores = { ...scores, [currentQuestion.type]: scores[currentQuestion.type as keyof typeof scores] + points };
    setScores(newScores);

    if (isLastQuestion) {
      setLocation(`/attachment-result?anxious=${newScores.anxious}&avoidant=${newScores.avoidant}&secure=${newScores.secure}`);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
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
          {language === 'ko' ? '홈으로' : 'Back Home'}
        </Button>

        <Card className="shadow-xl mb-6" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2 text-center" data-testid="text-page-title">
              {language === 'ko' ? '연애 애착 유형 테스트' : 'Love Attachment Type Test'}
            </h1>
            <p className="text-center text-muted-foreground mb-4">
              {language === 'ko' ? '나의 연애 애착 스타일을 확인해보세요' : 'Check your romantic attachment style'}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  {language === 'ko' ? `질문 ${currentQuestionIndex + 1} / ${attachmentQuestions.length}` : `Question ${currentQuestionIndex + 1} / ${attachmentQuestions.length}`}
                </h2>
                <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-10 text-center leading-relaxed">
              {language === 'ko' ? currentQuestion.questionKo : currentQuestion.questionEn}
            </h3>

            <div className="grid gap-3">
              {[
                { label: language === 'ko' ? '전혀 아니다' : 'Strongly Disagree', value: 1 },
                { label: language === 'ko' ? '아니다' : 'Disagree', value: 2 },
                { label: language === 'ko' ? '그렇다' : 'Agree', value: 3 },
                { label: language === 'ko' ? '매우 그렇다' : 'Strongly Agree', value: 4 }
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
