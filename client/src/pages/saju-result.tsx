import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Home, RotateCcw } from 'lucide-react';

const zodiacs = ['원숭이띠', '닭띠', '개띠', '돼지띠', '쥐띠', '소띠', '호랑이띠', '토끼띠', '용띠', '뱀띠', '말띠', '양띠'];
const elements = ['금', '목', '수', '화', '토'];

const zodiacDescriptions: Record<string, { characteristics: string; relationships: string; career: string }> = {
  '쥐띠': {
    characteristics: '민첩하고 지능적입니다. 사교성이 뛰어나고 변화에 잘 적응합니다.',
    relationships: '따뜻한 마음으로 주변을 챙기는 편입니다. 친구들과의 관계를 소중히 여깁니다.',
    career: '재능이 많아 여러 분야에서 성공할 수 있습니다. 전략적 사고가 강점입니다.'
  },
  '소띠': {
    characteristics: '성실하고 착실합니다. 인내심이 강하고 한번 정한 길을 끝까지 갑니다.',
    relationships: '신뢰감을 주는 사람입니다. 깊고 오래 지속되는 관계를 선호합니다.',
    career: '지속적인 노력으로 성공을 이루는 타입입니다. 안정적인 일을 선호합니다.'
  },
  '호랑이띠': {
    characteristics: '용감하고 정의감이 강합니다. 추진력이 있고 도전을 즐깁니다.',
    relationships: '따뜻하지만 카리스마가 있습니다. 리더십으로 주변을 이끕니다.',
    career: '새로운 분야 개척에 강합니다. 큰 꿈을 실현하는 능력이 있습니다.'
  },
  '토끼띠': {
    characteristics: '온화하고 섬세합니다. 예술적 감성이 풍부하고 분위기를 잘 읽습니다.',
    relationships: '다정하고 배려심이 깊습니다. 조화로운 관계를 만드는 데 능합니다.',
    career: '창의적인 일에서 능력을 발휘합니다. 섬세함이 요구되는 분야에 적합합니다.'
  },
  '용띠': {
    characteristics: '카리스마가 넘치고 야망이 있습니다. 에너지가 넘치고 자신감이 강합니다.',
    relationships: '리더십이 뛰어나 주변을 이끕니다. 강한 존재감으로 신뢰를 얻습니다.',
    career: '큰 목표를 향해 도전합니다. 성취욕이 강하며 대업을 이루는 능력이 있습니다.'
  },
  '뱀띠': {
    characteristics: '지혜롭고 신비로운 매력이 있습니다. 깊이 있는 사고를 합니다.',
    relationships: '선택적인 관계를 선호합니다. 신뢰하는 사람과는 깊은 유대를 나눕니다.',
    career: '직관력과 통찰력이 뛰어납니다. 분석적 일이나 창의적 일 모두 가능합니다.'
  },
  '말띠': {
    characteristics: '활발하고 자유로운 영혼입니다. 열정적이고 긍정적인 에너지를 발산합니다.',
    relationships: '친근하고 재미있는 사람입니다. 인간관계 폭이 넓습니다.',
    career: '변화 있는 일을 좋아합니다. 외부활동이 많은 직업에 적합합니다.'
  },
  '양띠': {
    characteristics: '온순하고 창의적입니다. 감정이 풍부하고 표현력이 좋습니다.',
    relationships: '감수성이 풍부하고 배려심이 깊습니다. 섬세한 감정을 잘 이해합니다.',
    career: '예술, 창작, 교육 등 창의성이 필요한 분야에 적합합니다.'
  },
  '원숭이띠': {
    characteristics: '똑똑하고 재치 있습니다. 유머감각이 있고 임기응변에 능합니다.',
    relationships: '밝고 친근한 사람입니다. 주변 사람들을 즐겁게 해줍니다.',
    career: '빠른 판단력과 행동력이 필요한 분야에서 활약합니다. 새로운 아이디어를 좋아합니다.'
  },
  '닭띠': {
    characteristics: '정직하고 성실합니다. 원칙을 지키고 올바른 길을 추구합니다.',
    relationships: '신뢰할 수 있는 사람입니다. 솔직한 표현이 때로는 예민해 보일 수 있습니다.',
    career: '책임감 있게 맡은 일을 완수합니다. 체계적인 업무를 잘 처리합니다.'
  },
  '개띠': {
    characteristics: '의리 있고 충성심이 강합니다. 정직하고 진심이 담긴 사람입니다.',
    relationships: '한번 맺은 관계를 소중히 합니다. 친구를 위해 헌신합니다.',
    career: '신뢰와 책임감이 중요한 업무에 적합합니다. 팀 활동을 잘합니다.'
  },
  '돼지띠': {
    characteristics: '순수하고 착한 마음을 가졌습니다. 넉넉한 마음과 포용력이 있습니다.',
    relationships: '따뜻하고 주변을 잘 챙깁니다. 모든 사람을 환영하는 따뜻함이 있습니다.',
    career: '대인관계가 중요한 분야에서 성공합니다. 조직에 긍정의 분위기를 만듭니다.'
  }
};

export default function SajuResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const year = params.get('year');
  const zodiacIndex = parseInt(params.get('zodiac') || '0');
  const month = parseInt(params.get('month') || '1');

  const zodiac = zodiacs[zodiacIndex] || '쥐띠';
  const element = elements[(zodiacIndex + (month - 1)) % 5];
  const description = zodiacDescriptions[zodiac];

  const handleRetakeTest = () => {
    setLocation('/saju-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background py-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-12 bg-gradient-to-b from-primary/10 to-transparent" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-4 space-y-2">
              <Badge className="text-2xl font-bold px-6 py-2 inline-block">{zodiac}</Badge>
              <Badge variant="secondary" className="text-lg px-4 py-1 ml-3 inline-block">{element}의 기운</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              당신은 {year}년 {zodiac}에서 태어난 {element}의 기운을 가진 사람입니다.
            </h1>
          </CardHeader>

          <CardContent className="p-8 md:p-12 space-y-8">
            {description && (
              <>
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-3">기본 성향</h2>
                  <p className="text-foreground leading-relaxed">{description.characteristics}</p>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-3">인간관계</h2>
                  <p className="text-foreground leading-relaxed">{description.relationships}</p>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-3">직업 성향</h2>
                  <p className="text-foreground leading-relaxed">{description.career}</p>
                </div>
              </>
            )}

            <div className="bg-secondary/30 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                본 테스트는 가벼운 자기이해용 테스트이며, 실제 사주 풀이가 아닙니다.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={handleRetakeTest}
            size="lg"
            variant="outline"
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            다시 테스트하기
          </Button>
          <Button
            onClick={handleGoHome}
            size="lg"
            className="gap-2"
          >
            <Home className="w-4 h-4" />
            다른 테스트 보기
          </Button>
        </div>
      </div>
    </div>
  );
}
