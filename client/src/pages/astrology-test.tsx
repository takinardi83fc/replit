import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { astrologyQuestions } from '@/data/astrology-questions';
import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function AstrologyTest() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(((currentQuestion) / astrologyQuestions.length) * 100);
  }, [currentQuestion]);

  const handleAnswer = (element: string) => {
    const newAnswers = { ...answers, [astrologyQuestions[currentQuestion].id]: element };
    setAnswers(newAnswers);

    if (currentQuestion < astrologyQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate result
      const counts: Record<string, number> = { fire: 0, earth: 0, air: 0, water: 0 };
      Object.values(newAnswers).forEach(e => counts[e]++);
      
      let topElement = 'fire';
      let maxCount = -1;
      for (const [el, count] of Object.entries(counts)) {
        if (count > maxCount) {
          maxCount = count;
          topElement = el;
        }
      }
      
      localStorage.setItem('astrology_result', topElement);
      setLocation('/astrology-result');
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const question = astrologyQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              {currentQuestion + 1} / {astrologyQuestions.length}
            </span>
            <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="border-none shadow-lg bg-card/50 backdrop-blur">
          <CardContent className="pt-8 pb-6 px-6">
            <h2 className="text-xl font-bold text-center mb-8 leading-tight min-h-[3rem]">
              {question.text}
            </h2>

            <div className="grid gap-3">
              {question.options.map((option, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto py-4 px-6 text-left justify-start hover:bg-primary/5 hover:text-primary transition-all text-wrap"
                  onClick={() => handleAnswer(option.element)}
                  data-testid={`button-option-${index}`}
                >
                  {option.text}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex justify-between">
          <Button
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="flex items-center gap-2"
            data-testid="button-prev"
          >
            <ChevronLeft className="w-4 h-4" />
            {language === 'ko' ? '이전' : 'Previous'}
          </Button>
        </div>
      </div>
    </div>
  );
}
