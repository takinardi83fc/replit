import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { fiveElementsQuestions } from '@/data/five-elements-questions';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { fiveElementsQuestionsKo, fiveElementsQuestionsEn } from '@/lib/translations';

export default function FiveElementsTestPage() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    wood: 0, fire: 0, earth: 0, metal: 0, water: 0
  });

  const currentQuestion = fiveElementsQuestions[currentQuestionIndex];
  const currentQuestionText = language === 'ko' ? fiveElementsQuestionsKo[currentQuestionIndex] : fiveElementsQuestionsEn[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / fiveElementsQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === fiveElementsQuestions.length - 1;

  const handleScore = (points: number) => {
    const newScores = { ...scores, [currentQuestion.element]: scores[currentQuestion.element] + points };
    setScores(newScores);

    if (isLastQuestion) {
      navigateToResults(newScores);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const navigateToResults = (finalScores: Record<string, number>) => {
    const scores_array = Object.entries(finalScores);
    
    // 최고 점수 찾기
    const maxScore = Math.max(...scores_array.map(([_, score]) => score));
    
    // 최고 점수를 가진 모든 오행 찾기
    const topElements = scores_array.filter(([_, score]) => score === maxScore).map(([element]) => element);
    
    // 동점인 경우 순서: wood > fire > earth > metal > water
    const elementPriority: Record<string, number> = {
      'wood': 0,
      'fire': 1,
      'earth': 2,
      'metal': 3,
      'water': 4
    };
    
    const topElement = topElements.sort((a, b) => elementPriority[a] - elementPriority[b])[0];
    
    // 개발용 로그: 점수 분포 출력
    if (process.env.NODE_ENV === 'development') {
      console.log('=== 음양오행 테스트 결과 ===');
      console.log('오행별 점수:', finalScores);
      console.log('최고 점수:', maxScore);
      console.log('최고 오행:', topElements.join(' / '));
      console.log('최종 결과:', topElement);
    }
    
    setLocation(`/five-elements-result?element=${topElement}`);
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
          {t('tests.fiveElements.backHome')}
        </Button>

        <Card className="shadow-xl mb-6" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2 text-center" data-testid="text-page-title">
              {t('tests.fiveElements.pageTitle')}
            </h1>
            <p className="text-center text-muted-foreground mb-8">
              {t('tests.fiveElements.pageDescription')}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xl" style={{ borderRadius: '18px' }}>
          <CardContent className="p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-question-count">
                  {language === 'ko' ? `질문 ${currentQuestionIndex + 1} / ${fiveElementsQuestions.length}` : `Question ${currentQuestionIndex + 1} / ${fiveElementsQuestions.length}`}
                </h2>
                <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-10 text-center">
              {currentQuestionText}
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
                  {t('tests.fiveElements.previousQuestion')}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
