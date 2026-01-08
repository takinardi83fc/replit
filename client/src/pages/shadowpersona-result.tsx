import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import CopyLinkButton from '@/components/CopyLinkButton';
import { getShadowPersonaProfile } from '@/data/shadowpersona-profiles';
import { Home, RotateCcw, AlertTriangle, Eye, Lightbulb, Zap, Heart, Briefcase, Target } from 'lucide-react';

function SectionTitle({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>, children: React.ReactNode }) {
  return (
    <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
      <Icon className="w-5 h-5 text-primary" />
      {children}
    </h3>
  );
}

function SectionCard({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-card/50 rounded-xl p-6 border border-border/50 ${className}`}>
      {children}
    </div>
  );
}

export default function ShadowPersonaResultPage() {
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const masked = parseInt(params.get('masked') || '0');
  const storm = parseInt(params.get('storm') || '0');
  const flame = parseInt(params.get('flame') || '0');
  const visionary = parseInt(params.get('visionary') || '0');
  const rebel = parseInt(params.get('rebel') || '0');
  const protector = parseInt(params.get('protector') || '0');
  const profile = getShadowPersonaProfile(masked, storm, flame, visionary, rebel, protector);

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <p className="text-foreground mb-4">결과를 찾을 수 없습니다.</p>
            <Button onClick={() => setLocation('/')} data-testid="button-go-home">홈으로</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleRetakeTest = () => {
    setLocation('/shadowpersona-test');
  };

  const handleGoHome = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-8 md:py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl mb-8 bg-slate-800 border-slate-700" style={{ borderRadius: '18px' }}>
          <CardHeader className="text-center py-10 md:py-12 bg-gradient-to-b from-slate-900/50 to-slate-800/50 border-b border-slate-700" style={{ borderRadius: '18px 18px 0 0' }}>
            <div className="mb-6">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center mx-auto text-4xl font-bold text-white shadow-lg"
                style={{ backgroundColor: profile.typeCode }}
                data-testid={`shadowpersona-badge-${profile.shadow}`}
              >
                {profile.shadow === 'masked-strategist' && '🎭'}
                {profile.shadow === 'quiet-storm' && '⛈️'}
                {profile.shadow === 'buried-flame' && '🔥'}
                {profile.shadow === 'detached-visionary' && '👁️'}
                {profile.shadow === 'hidden-rebel' && '⚡'}
                {profile.shadow === 'silent-protector' && '🛡️'}
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-3" data-testid="text-title">
              {profile.title}
            </h1>
            <p className="text-lg text-slate-300" data-testid="text-summary">
              {profile.summary}
            </p>
          </CardHeader>

          <CardContent className="p-6 md:p-10 space-y-10">
            
            <SectionCard>
              <SectionTitle icon={Eye}>당신의 섀도우</SectionTitle>
              <p className="text-slate-200 leading-relaxed whitespace-pre-line" data-testid="text-description">
                {profile.mainDescription}
              </p>
            </SectionCard>

            <SectionCard className="border-red-900/30">
              <SectionTitle icon={AlertTriangle}>어두운 면</SectionTitle>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line" data-testid="text-darkside">
                {profile.darkside}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Lightbulb}>진정한 진실</SectionTitle>
              <p className="text-slate-200 leading-relaxed whitespace-pre-line" data-testid="text-inner-truth">
                {profile.innerTruth}
              </p>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Zap}>강점</SectionTitle>
              <ul className="space-y-3" data-testid="list-strengths">
                {profile.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-200">
                    <span className="text-emerald-400 mt-1">◆</span>
                    <span className="leading-relaxed">{strength}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <div className="bg-pink-900/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-pink-300 mb-3 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                관계 스타일
              </h3>
              <p className="text-slate-200 leading-relaxed">
                {profile.relationshipStyleKo}
              </p>
            </div>

            <div className="bg-slate-700/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-300 mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                업무 스타일
              </h3>
              <p className="text-slate-200 leading-relaxed">
                {profile.workStyleKo}
              </p>
            </div>

            <div className="bg-orange-900/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-orange-300 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                스트레스 대응
              </h3>
              <p className="text-slate-200 leading-relaxed">
                {profile.stressResponseKo}
              </p>
            </div>

            <div className="bg-purple-900/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-300 mb-3 flex items-center gap-2">
                <Target className="w-5 h-5" />
                성장 영역
              </h3>
              <p className="text-slate-200 leading-relaxed">
                {profile.developmentAreasKo}
              </p>
            </div>

            <SectionCard className="border-red-900/30">
              <SectionTitle icon={AlertTriangle}>섀도우의 위험성</SectionTitle>
              <ul className="space-y-3" data-testid="list-shadows">
                {profile.shadows.map((shadow, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-300">
                    <span className="text-red-500 mt-1">✕</span>
                    <span className="leading-relaxed">{shadow}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard>
              <SectionTitle icon={Lightbulb}>마주보기</SectionTitle>
              <p className="text-slate-200 leading-relaxed whitespace-pre-line" data-testid="text-tips">
                {profile.developmentTips}
              </p>
            </SectionCard>

            <div className="bg-slate-700/30 rounded-lg p-6 border border-slate-600/50">
              <p className="text-sm text-slate-400">
                ※ 본 테스트는 자기 성향을 탐색하는 엔터테인먼트용이며 심리적 진단이 아닙니다.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <CopyLinkButton />
          <Button
            onClick={handleRetakeTest}
            size="lg"
            variant="outline"
            className="gap-2 bg-slate-800 border-slate-600 text-slate-200 hover:bg-slate-700"
            data-testid="button-retake-test"
          >
            <RotateCcw className="w-4 h-4" />
            다시 테스트하기
          </Button>
          <Button
            onClick={handleGoHome}
            size="lg"
            className="gap-2"
            data-testid="button-go-home"
          >
            <Home className="w-4 h-4" />
            다른 테스트 보기
          </Button>
        </div>
      </div>
    </div>
  );
}
