import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CoupangBanner } from "@/components/coupang-banner";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import HomePage from "@/pages/home";
import Fortune2026TestPage from "@/pages/fortune2026-test";
import Fortune2026ResultPage from "@/pages/fortune2026-result";
import MBTITestPage from "@/pages/mbti-test";
import MBTIResultPage from "@/pages/mbti-result";
import EnneagramTestPage from "@/pages/enneagram-test";
import EnneagramResultPage from "@/pages/enneagram-result";
import FiveElementsTestPage from "@/pages/five-elements-test";
import FiveElementsResultPage from "@/pages/five-elements-result";
import SajuTestPage from "@/pages/saju-test";
import SajuResultPage from "@/pages/saju-result";
import JobTestPage from "@/pages/job-test";
import JobResultPage from "@/pages/job-result";
import DarkEmpathTestPage from "@/pages/dark-empath-test";
import DarkEmpathResultPage from "@/pages/dark-empath-result";
import SociopathyTestPage from "@/pages/sociopathy-test";
import SociopathyResultPage from "@/pages/sociopathy-result";
import PsychopathyTestPage from "@/pages/psychopathy-test";
import PsychopathyResultPage from "@/pages/psychopathy-result";
import TrueColorTestPage from "@/pages/truecolor-test";
import TrueColorResultPage from "@/pages/truecolor-result";
import DISCTestPage from "@/pages/disc-test";
import DISCResultPage from "@/pages/disc-result";
import IntrovertExtrovertTestPage from "@/pages/introvert-extrovert-test";
import IntrovertExtrovertResultPage from "@/pages/introvert-extrovert-result";
import EQTestPage from "@/pages/eq-test";
import EQResultPage from "@/pages/eq-result";
import DopamineTestPage from "@/pages/dopamine-test";
import DopamineResultPage from "@/pages/dopamine-result";
import AttachmentTestPage from "@/pages/attachment-test";
import AttachmentResultPage from "@/pages/attachment-result";
import LoveStyleTestPage from "@/pages/lovestyle-test";
import LoveStyleResultPage from "@/pages/lovestyle-result";
import InnerPersonaTestPage from "@/pages/innerpersona-test";
import InnerPersonaResultPage from "@/pages/innerpersona-result";
import ShadowPersonaTestPage from "@/pages/shadowpersona-test";
import ShadowPersonaResultPage from "@/pages/shadowpersona-result";
import OverloadTestPage from "@/pages/overload-test";
import OverloadResultPage from "@/pages/overload-result";
import CompetitionTestPage from "@/pages/competition-test";
import CompetitionResultPage from "@/pages/competition-result";
import CompatibilityTestPage from "@/pages/compatibility-test";
import CompatibilityResultPage from "@/pages/compatibility-result";
import ADHDTestPage from "@/pages/adhd-test";
import ADHDResultPage from "@/pages/adhd-result";
import BorderlineStyleTestPage from "@/pages/borderline-style-test";
import BorderlineStyleResultPage from "@/pages/borderline-style-result";
import AstrologyTestPage from "@/pages/astrology-test";
import AstrologyResultPage from "@/pages/astrology-result";
import SajuCompatibilityTestPage from "@/pages/saju-compatibility-test";
import SajuCompatibilityResultPage from "@/pages/saju-compatibility-result";
import ComingSoonPage from "@/pages/coming-soon";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/fortune2026-test" component={Fortune2026TestPage} />
      <Route path="/fortune2026-result" component={Fortune2026ResultPage} />
      <Route path="/mbti-test" component={MBTITestPage} />
      <Route path="/mbti-result" component={MBTIResultPage} />
      <Route path="/enneagram-test" component={EnneagramTestPage} />
      <Route path="/enneagram-result" component={EnneagramResultPage} />
      <Route path="/five-elements-test" component={FiveElementsTestPage} />
      <Route path="/five-elements-result" component={FiveElementsResultPage} />
      <Route path="/saju-test" component={SajuTestPage} />
      <Route path="/saju-result" component={SajuResultPage} />
      <Route path="/job-test" component={JobTestPage} />
      <Route path="/job-result" component={JobResultPage} />
      <Route path="/dark-empath-test" component={DarkEmpathTestPage} />
      <Route path="/dark-empath-result" component={DarkEmpathResultPage} />
      <Route path="/sociopathy-test" component={SociopathyTestPage} />
      <Route path="/sociopathy-result" component={SociopathyResultPage} />
      <Route path="/psychopathy-test" component={PsychopathyTestPage} />
      <Route path="/psychopathy-result" component={PsychopathyResultPage} />
      <Route path="/truecolor-test" component={TrueColorTestPage} />
      <Route path="/truecolor-result" component={TrueColorResultPage} />
      <Route path="/disc-test" component={DISCTestPage} />
      <Route path="/disc-result" component={DISCResultPage} />
      <Route path="/introvert-extrovert-test" component={IntrovertExtrovertTestPage} />
      <Route path="/introvert-extrovert-result" component={IntrovertExtrovertResultPage} />
      <Route path="/eq-test" component={EQTestPage} />
      <Route path="/eq-result" component={EQResultPage} />
      <Route path="/dopamine-test" component={DopamineTestPage} />
      <Route path="/dopamine-result" component={DopamineResultPage} />
      <Route path="/attachment-test" component={AttachmentTestPage} />
      <Route path="/attachment-result" component={AttachmentResultPage} />
      <Route path="/lovestyle-test" component={LoveStyleTestPage} />
      <Route path="/lovestyle-result" component={LoveStyleResultPage} />
      <Route path="/innerpersona-test" component={InnerPersonaTestPage} />
      <Route path="/innerpersona-result" component={InnerPersonaResultPage} />
      <Route path="/shadowpersona-test" component={ShadowPersonaTestPage} />
      <Route path="/shadowpersona-result" component={ShadowPersonaResultPage} />
      <Route path="/overload-test" component={OverloadTestPage} />
      <Route path="/overload-result" component={OverloadResultPage} />
      <Route path="/competition-test" component={CompetitionTestPage} />
      <Route path="/competition-result" component={CompetitionResultPage} />
      <Route path="/compatibility-test" component={CompatibilityTestPage} />
      <Route path="/compatibility-result" component={CompatibilityResultPage} />
      <Route path="/adhd-test" component={ADHDTestPage} />
      <Route path="/adhd-result" component={ADHDResultPage} />
      <Route path="/borderline-style-test" component={BorderlineStyleTestPage} />
      <Route path="/borderline-style-result" component={BorderlineStyleResultPage} />
      <Route path="/astrology-test" component={AstrologyTestPage} />
      <Route path="/astrology-result" component={AstrologyResultPage} />
      <Route path="/saju-compatibility-test" component={SajuCompatibilityTestPage} />
      <Route path="/saju-compatibility-result" component={SajuCompatibilityResultPage} />
      <Route path="/coming-soon" component={ComingSoonPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <CoupangBanner />
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
