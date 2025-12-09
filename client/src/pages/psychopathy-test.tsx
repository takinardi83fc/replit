import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { psychopathyQuestions } from '@/data/psychopathy-questions-new';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function PsychopathyTestPage() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);

  const currentQuestion = psychopathyQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / psychopathyQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === psychopathyQuestions.length - 1;

  const handleScore = (points: number) => {
    const newScore = totalScore + points;
    setTotalScore(newScore);

    if (isLastQuestion) {
      setLocation(`/psychopathy-result?score=${newScore}`);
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
              {language === 'ko' ? '사이코패스 성향 체크' : 'Psychopathy Tendency Check'}
            </h1>
            <p className="text-center text-muted-foreground mb-4">
              {language === 'ko' ? '나는 신중형일까, 충동형일까? 내 위험추구 성향을 확인해보세요' : 'Am I cautious or impulsive? Check your risk-seeking tendency'}
            </p>
            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-4 text-sm text-muted-foreground border border-amber-200 dark:border-amber-900/50">
              {language === 'ko' 
                ? '※ 이 테스트는 가벼운 자기이해용 체크이며, 정신건강 진단을 제공하지 않습니다.'
                : '※ This test is for light self-understanding and does not provide mental health diagnosis.'}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  {language === 'ko' ? `질문 ${currentQuestionIndex + 1} / ${psychopathyQuestions.length}` : `Question ${currentQuestionIndex + 1} / ${psychopathyQuestions.length}`}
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
