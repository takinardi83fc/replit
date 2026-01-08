import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { astrologyProfiles, AstrologyProfile } from '@/data/astrology-profiles';
import { Home, RotateCcw, Heart, Briefcase, AlertTriangle, Target, Lightbulb, Zap, Star } from 'lucide-react';
import CopyLinkButton from '@/components/CopyLinkButton';

export default function AstrologyResult() {
  const [, setLocation] = useLocation();
  const [profile, setProfile] = useState<AstrologyProfile | null>(null);

  useEffect(() => {
    const result = localStorage.getItem('astrology_result');
    if (result && astrologyProfiles[result]) {
      setProfile(astrologyProfiles[result]);
    } else {
      setLocation('/astrology-test');
    }
  }, [setLocation]);

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="overflow-hidden border-none shadow-xl mb-8">
          <div className="h-3 bg-primary" />
          <CardContent className="pt-10 pb-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary mb-6">
              <Zap className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-black mb-2 text-primary">
              {profile.title}
            </h1>
            <p className="text-xl font-bold text-muted-foreground mb-4">
              {profile.summary}
            </p>
            <div className="p-4 bg-muted/50 rounded-2xl text-foreground leading-relaxed">
              {profile.description}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <section className="bg-card rounded-3xl p-6 shadow-sm border">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-yellow-500" />
              특징
            </h2>
            <ul className="space-y-2">
              {profile.characteristics.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {c}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-pink-50/50 dark:bg-pink-950/20 rounded-3xl p-6 shadow-sm border border-pink-100">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-pink-700 dark:text-pink-300">
              <Heart className="w-5 h-5" />
              관계 스타일
            </h2>
            <p className="leading-relaxed">{profile.relationshipStyleKo}</p>
          </section>

          <section className="bg-slate-50/50 dark:bg-slate-900/20 rounded-3xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-slate-700 dark:text-slate-300">
              <Briefcase className="w-5 h-5" />
              업무 스타일
            </h2>
            <p className="leading-relaxed">{profile.workStyleKo}</p>
          </section>

          <section className="bg-orange-50/50 dark:bg-orange-950/20 rounded-3xl p-6 shadow-sm border border-orange-100">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-orange-700 dark:text-orange-300">
              <AlertTriangle className="w-5 h-5" />
              스트레스 대응
            </h2>
            <p className="leading-relaxed">{profile.stressResponseKo}</p>
          </section>

          <section className="bg-purple-50/50 dark:bg-purple-950/20 rounded-3xl p-6 shadow-sm border border-purple-100">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-purple-700 dark:text-purple-300">
              <Target className="w-5 h-5" />
              성장 영역
            </h2>
            <p className="leading-relaxed">{profile.developmentAreasKo}</p>
          </section>

          <section className="bg-yellow-50/50 dark:bg-yellow-950/20 rounded-3xl p-6 shadow-sm border border-yellow-100">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-yellow-700 dark:text-yellow-300">
              <Star className="w-5 h-5" />
              천부적 재능
            </h2>
            <p className="leading-relaxed font-medium">{profile.talentKo}</p>
          </section>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          <CopyLinkButton />
          <Button 
            className="w-full h-14 text-lg font-bold rounded-2xl"
            onClick={() => setLocation('/')}
          >
            <Home className="w-5 h-5 mr-2" />
            홈으로 이동
          </Button>
          <Button 
            variant="outline"
            className="w-full h-14 text-lg font-bold rounded-2xl"
            onClick={() => setLocation('/astrology-test')}
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            다시 테스트하기
          </Button>
        </div>
      </div>
    </div>
  );
}
