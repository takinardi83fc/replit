import TestCard from '../TestCard';

export default function TestCardExample() {
  return (
    <div className="p-8 bg-background grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl">
      <TestCard
        emoji="🧠"
        iconBgColor="#E9D5FF"
        title="MBTI 테스트"
        description="16가지 성격유형으로 나를 분석해보는 기본 심리테스트"
        href="/mbti.html"
      />
      <TestCard
        emoji="☯️"
        iconBgColor="#DBEAFE"
        title="음양오행 테스트"
        description="나의 오행 밸런스를 알아보고 성향을 체크해보세요"
        href="/yin-yang-five-elements.html"
      />
      <TestCard
        emoji="🌙"
        iconBgColor="#FCE7F3"
        title="사주 테스트"
        description="태어난 날로 보는 나의 기질과 기본 운"
        href="/saju.html"
        isComingSoon
      />
    </div>
  );
}
