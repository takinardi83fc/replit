import { 
  zodiacs, 
  elements, 
  getZodiacData, 
  getElementData 
} from './saju-data';

export interface Fortune2026 {
  overall: string;
  overallEn: string;
  finance: string;
  financeEn: string;
  health: string;
  healthEn: string;
  love: string;
  loveEn: string;
  career: string;
  careerEn: string;
  advice: string;
  adviceEn: string;
  luckyColor: string;
  luckyNumber: string;
  luckyDirection: string;
}

export function getFortune2026(zodiacIndex: number, month: number): Fortune2026 {
  const zodiac = zodiacs[zodiacIndex];
  const element = elements[(zodiacIndex + (month - 1)) % 5];
  const zodiacInfo = getZodiacData(zodiac);
  
  // 기본 점수 계산 (십간십이지 조합)
  const zodiacScore = (zodiacIndex + 1) % 10 + 1;
  const elementScore = ((zodiacIndex + (month - 1)) % 5) + 1;
  const year2026Score = (2026 - 1900) % 12;
  
  const fortuneMap: Record<string, Fortune2026> = {
    '쥐띠': {
      overall: '2026년은 새로운 기회와 변화의 해입니다. 적극적인 태도로 앞으로 나아간다면 놀라운 성과를 이룰 수 있습니다.',
      overallEn: '2026 is a year of new opportunities and changes. With a proactive attitude, you can achieve remarkable results.',
      finance: '상반기에 작은 수입 증가가 있을 것 같습니다. 투자는 신중하게 진행하되, 충동적인 소비는 피해야 합니다.',
      financeEn: 'There may be a small increase in income in the first half. Make investments carefully, but avoid impulsive spending.',
      health: '전반적으로 건강할 것 같지만, 스트레스 관리가 중요합니다. 규칙적인 운동과 명상을 추천합니다.',
      healthEn: 'You seem to be generally healthy, but stress management is important. Regular exercise and meditation are recommended.',
      love: '싱글이라면 새로운 인연의 가능성이 높습니다. 기혼자는 파트너와의 소통이 더욱 중요한 시기입니다.',
      loveEn: 'If you\'re single, there\'s a high possibility of new romantic opportunities. Married couples should focus on communication with partners.',
      career: '직업적 성장의 기회가 많이 주어질 것입니다. 새로운 프로젝트나 전직을 고려해볼 만한 시기입니다.',
      careerEn: 'Many opportunities for career growth will come. This is a good time to consider new projects or job changes.',
      advice: '2026년은 현재의 틀에서 벗어나 새로운 도전을 시작하는 것이 길합니다. 두려움을 내려놓고 행동하세요.',
      adviceEn: '2026 is auspicious for breaking free from current patterns and starting new challenges. Let go of fear and take action.',
      luckyColor: '빨간색',
      luckyNumber: '7',
      luckyDirection: '남쪽'
    },
    '소띠': {
      overall: '2026년은 안정과 발전의 해입니다. 기초를 단단히 하면서 차근차근 나아간다면 큰 성과를 거둘 수 있습니다.',
      overallEn: '2026 is a year of stability and development. By building a solid foundation and progressing steadily, you can achieve great results.',
      finance: '재정 상황이 점진적으로 좋아질 것 같습니다. 장기적 재정 계획을 세우기에 좋은 시기입니다.',
      financeEn: 'Your financial situation seems to improve gradually. This is a good time to establish long-term financial plans.',
      health: '꾸준한 자기 관리로 건강을 유지할 수 있습니다. 특히 규칙적인 식습관이 중요합니다.',
      healthEn: 'You can maintain your health through consistent self-care. Regular eating habits are particularly important.',
      love: '현재의 관계가 더욱 깊어질 것 같습니다. 진심의 대화가 관계를 한 단계 업그레이드할 수 있습니다.',
      loveEn: 'Current relationships seem to deepen. Sincere conversations can elevate your relationships to the next level.',
      career: '현재 직책에서 더욱 큰 책임이 주어질 수 있습니다. 이를 기회로 삼아 능력을 보여주세요.',
      careerEn: 'You may receive greater responsibilities in your current position. Seize this as an opportunity to demonstrate your abilities.',
      advice: '2026년에는 서두르지 말고 한 걸음씩 나아가는 것이 중요합니다. 인내와 성실함이 가장 큰 무기입니다.',
      adviceEn: 'In 2026, it\'s important not to rush and to move forward one step at a time. Patience and sincerity are your greatest weapons.',
      luckyColor: '초록색',
      luckyNumber: '3',
      luckyDirection: '동쪽'
    },
    '호랑이띠': {
      overall: '2026년은 도전과 성취의 해입니다. 용감한 마음으로 새로운 길을 개척한다면 훌륭한 결과를 기대할 수 있습니다.',
      overallEn: '2026 is a year of challenge and achievement. With courage, blazing new trails will yield excellent results.',
      finance: '수익 창출의 기회가 여러 번 찾아올 것 같습니다. 경각심 있게 선택하고 실행하면 성공할 가능성이 높습니다.',
      financeEn: 'Multiple opportunities for income generation may come. With careful selection and execution, success is highly likely.',
      health: '활동적인 생활로 건강을 유지할 수 있습니다. 과로하지 않으면서도 충분한 활동량을 유지하세요.',
      healthEn: 'You can maintain health through an active lifestyle. Stay sufficiently active without overworking yourself.',
      love: '새로운 만남이 예상되는 시기입니다. 적극적인 자세로 행동하면 좋은 인연을 만날 수 있습니다.',
      loveEn: 'This is a period when new meetings are expected. Acting with enthusiasm can lead to good encounters.',
      career: '직업적 비약이 예상됩니다. 승진이나 독립 사업을 고려해볼 수 있는 좋은 기회의 해입니다.',
      careerEn: 'A career leap is expected. This is a good year to consider promotion or starting your own business.',
      advice: '2026년의 성공은 당신의 주도적인 태도에서 비롯됩니다. 두려움 없이 도전하고 실행하세요.',
      adviceEn: 'Success in 2026 comes from your proactive attitude. Challenge yourself and take action without fear.',
      luckyColor: '주황색',
      luckyNumber: '5',
      luckyDirection: '남동쪽'
    },
    '토끼띠': {
      overall: '2026년은 평온함과 행운의 해입니다. 차분한 마음으로 일상을 보낸다면 자연스럽게 좋은 일들이 모여들 것입니다.',
      overallEn: '2026 is a year of serenity and good fortune. With a calm heart, good things will naturally come together.',
      finance: '의외의 횡재가 있을 수 있습니다. 계획하지 않은 수입이 생길 수 있으니 이를 현명하게 활용하세요.',
      financeEn: 'Unexpected windfalls may occur. Unplanned income may arise, so use it wisely.',
      health: '전반적으로 좋은 건강 상태를 유지할 것 같습니다. 정기적인 검진으로 예방에 신경 쓰세요.',
      healthEn: 'You seem to maintain generally good health. Pay attention to prevention through regular check-ups.',
      love: '현재 관계가 매우 안정적일 것 같습니다. 결혼을 고려 중이라면 이는 좋은 시기입니다.',
      loveEn: 'Your current relationship seems very stable. If you\'re considering marriage, this is a good time.',
      career: '현재 위치에서 만족감을 느끼게 될 것 같습니다. 작은 성과들이 모여 큰 인정을 받게 됩니다.',
      careerEn: 'You seem to find satisfaction in your current position. Small achievements will accumulate into great recognition.',
      advice: '2026년은 현재를 소중히 여기는 것이 중요합니다. 급하게 변화를 추구하기보다는 지금 이 순간을 즐기세요.',
      adviceEn: '2026 emphasizes valuing the present. Rather than rushing for change, enjoy this moment.',
      luckyColor: '분홍색',
      luckyNumber: '6',
      luckyDirection: '서쪽'
    },
    '뱀띠': {
      overall: '2026년은 지혜와 성공의 해입니다. 깊은 사고와 전략적 판단으로 목표를 달성할 수 있는 좋은 시기입니다.',
      overallEn: '2026 is a year of wisdom and success. With deep thought and strategic judgment, you can achieve your goals.',
      finance: '금전 운이 좋은 편입니다. 투자나 재테크를 신중하게 계획하면 수익을 기대할 수 있습니다.',
      financeEn: 'Your financial luck is good. With careful planning of investments and financial management, you can expect profits.',
      health: '정신 건강 관리가 특히 중요합니다. 명상이나 심리 상담을 통해 마음의 평온함을 찾으세요.',
      healthEn: 'Mental health management is especially important. Find inner peace through meditation or counseling.',
      love: '깊이 있는 관계 형성이 가능합니다. 솔직한 감정 표현이 관계를 더욱 돈독하게 할 것입니다.',
      loveEn: 'Deep relationship formation is possible. Honest emotional expression will strengthen your relationships.',
      career: '당신의 능력을 제대로 평가받을 수 있는 시기입니다. 자신감 있게 자신의 역량을 표현하세요.',
      careerEn: 'This is a time when your abilities can be properly recognized. Confidently express your capabilities.',
      advice: '2026년의 성공은 당신의 선택과 집중력에 달려 있습니다. 분산된 에너지를 한 곳으로 모으세요.',
      adviceEn: '2026 success depends on your choices and focus. Concentrate your scattered energy in one direction.',
      luckyColor: '보라색',
      luckyNumber: '8',
      luckyDirection: '북쪽'
    },
    '말띠': {
      overall: '2026년은 활력과 변화의 해입니다. 자유로운 영혼으로 새로운 경험들을 추구한다면 삶이 풍요로워질 것입니다.',
      overallEn: '2026 is a year of vitality and change. Pursuing new experiences with a free spirit will enrich your life.',
      finance: '변화의 시기로 재정에도 변동이 있을 수 있습니다. 안정적인 투자로 기반을 다지세요.',
      financeEn: 'As a period of change, your finances may fluctuate. Build a foundation with stable investments.',
      health: '활동적인 라이프스타일로 건강을 유지하세요. 새로운 운동이나 스포츠를 시작하기 좋은 시기입니다.',
      healthEn: 'Maintain health through an active lifestyle. It\'s a good time to start new exercises or sports.',
      love: '새로운 만남의 기회가 많을 것 같습니다. 수줍음을 벗고 적극적으로 관계를 맺어보세요.',
      loveEn: 'There seem to be many opportunities for new meetings. Overcome shyness and actively build relationships.',
      career: '환경 변화나 이직 등의 변화가 있을 수 있습니다. 이를 긍정적으로 받아들이고 새로운 도전으로 삼으세요.',
      careerEn: 'Changes such as environmental changes or job changes may occur. Accept them positively as new challenges.',
      advice: '2026년은 변화를 두려워하지 않는 것이 중요합니다. 당신의 자유로운 정신으로 새로운 길을 개척하세요.',
      adviceEn: '2026 emphasizes not fearing change. Blaze new trails with your free spirit.',
      luckyColor: '빨간색',
      luckyNumber: '9',
      luckyDirection: '남쪽'
    },
    '양띠': {
      overall: '2026년은 온화함과 행복의 해입니다. 주변 사람들과의 관계를 소중히 한다면 함께하는 성공을 맛볼 수 있습니다.',
      overallEn: '2026 is a year of gentleness and happiness. By treasuring relationships with those around you, you can experience shared success.',
      finance: '재정 운이 좋은 편이나 낭비에 주의해야 합니다. 계획적인 소비로 안정성을 유지하세요.',
      financeEn: 'Your financial luck is good, but be careful of wasteful spending. Maintain stability through planned consumption.',
      health: '마음의 평온함을 유지하면 신체 건강도 좋을 것입니다. 휴식과 이완의 시간을 충분히 가지세요.',
      healthEn: 'Physical health will be good if you maintain peace of mind. Take sufficient time for rest and relaxation.',
      love: '현재 관계가 매우 행복한 시기입니다. 배우자나 파트너와의 신뢰를 더욱 깊게 하세요.',
      loveEn: 'Your current relationship is a very happy period. Deepen trust with your spouse or partner.',
      career: '협력과 팀워크가 중요한 시기입니다. 혼자가 아닌 함께라는 마음으로 일을 진행하세요.',
      careerEn: 'Cooperation and teamwork are important. Approach work with a spirit of togetherness rather than alone.',
      advice: '2026년은 타인을 돕고 배려하는 것이 당신의 행운을 더욱 커지게 합니다. 나눔의 기쁨을 경험하세요.',
      adviceEn: '2026, helping and considering others will increase your fortune. Experience the joy of sharing.',
      luckyColor: '흰색',
      luckyNumber: '2',
      luckyDirection: '서쪽'
    },
    '원숭이띠': {
      overall: '2026년은 재치와 기회의 해입니다. 영리한 판단으로 좋은 기회들을 잘 포착한다면 큰 성공을 이룰 수 있습니다.',
      overallEn: '2026 is a year of wit and opportunity. With clever judgment and capturing good opportunities, you can achieve great success.',
      finance: '수입과 지출이 모두 활발할 것 같습니다. 현명한 계획으로 재정 균형을 맞추세요.',
      financeEn: 'Both income and expenses seem to be active. Maintain financial balance with wise planning.',
      health: '스트레스로 인한 피로가 있을 수 있으니 정신 건강 관리를 중요시하세요. 충분한 휴식이 필요합니다.',
      healthEn: 'Fatigue from stress is possible, so prioritize mental health management. Adequate rest is needed.',
      love: '활발한 대외활동으로 새로운 만남이 많을 것입니다. 진정성 있는 태도로 관계를 맺으세요.',
      loveEn: 'Many new meetings will occur through active external activities. Form relationships with authenticity.',
      career: '업무에 있어서 새로운 기회와 제안이 많이 들어올 것입니다. 신중하게 선택하고 실행하세요.',
      careerEn: 'Many new opportunities and proposals will come your way at work. Choose and execute carefully.',
      advice: '2026년은 당신의 영리함과 기지가 빛날 수 있는 시기입니다. 하지만 과신은 피하고 겸손함을 잃지 마세요.',
      adviceEn: '2026 is a time when your wit and resourcefulness can shine. Avoid overconfidence and maintain humility.',
      luckyColor: '노란색',
      luckyNumber: '4',
      luckyDirection: '중앙'
    },
    '닭띠': {
      overall: '2026년은 정직함과 신뢰의 해입니다. 당신의 성실함과 책임감으로 사람들의 신뢰를 얻으며 성공할 수 있는 시기입니다.',
      overallEn: '2026 is a year of honesty and trust. You can succeed by gaining people\'s trust through your sincerity and responsibility.',
      finance: '정확한 재정 관리로 안정적인 수입을 유지할 수 있습니다. 무리한 투자는 피하세요.',
      financeEn: 'Maintain stable income through accurate financial management. Avoid overambitious investments.',
      health: '규칙적인 생활로 건강을 유지할 수 있습니다. 불규칙함을 줄이고 꾸준함을 유지하세요.',
      healthEn: 'You can maintain health through a regular lifestyle. Reduce irregularity and maintain consistency.',
      love: '기존의 관계가 더욱 돈독해질 것 같습니다. 작은 관심과 배려가 큰 행복을 만듭니다.',
      loveEn: 'Existing relationships seem to deepen. Small attentions and considerations create great happiness.',
      career: '당신의 신뢰성 때문에 더 큰 책임이 주어질 것입니다. 이를 잘 감당해내면 큰 인정을 받을 것입니다.',
      careerEn: 'Greater responsibilities will be given due to your reliability. Successfully handling them will earn you great recognition.',
      advice: '2026년은 당신의 성실함과 정직함이 최고의 자산입니다. 이를 바탕으로 신뢰의 관계를 맺어나가세요.',
      adviceEn: '2026, your sincerity and honesty are your greatest assets. Build relationships of trust based on these.',
      luckyColor: '빨간색',
      luckyNumber: '7',
      luckyDirection: '남동쪽'
    },
    '개띠': {
      overall: '2026년은 성실성과 헌신의 해입니다. 약속을 지키고 책임을 다한다면 주변에서 깊은 신뢰를 받게 될 것입니다.',
      overallEn: '2026 is a year of sincerity and dedication. Keeping promises and fulfilling responsibilities will earn deep trust from those around you.',
      finance: '안정적인 재정 상황이 계속될 것 같습니다. 저축과 투자의 균형을 맞추세요.',
      financeEn: 'Stable financial situation seems to continue. Balance savings and investments.',
      health: '정신 건강을 위해 마음 편한 관계를 중시하세요. 신뢰할 수 있는 사람들과의 관계가 건강을 지킵니다.',
      healthEn: 'For mental health, prioritize comfortable relationships. Relationships with trustworthy people maintain your health.',
      love: '깊은 유대감을 기반으로 한 관계가 발전할 것입니다. 충성심과 진심이 관계를 더욱 돈독하게 합니다.',
      loveEn: 'Relationships based on deep bonds will develop. Loyalty and sincerity strengthen relationships.',
      career: '당신의 헌신이 제대로 인정받을 시기입니다. 꾸준한 노력이 보상을 받게 될 것입니다.',
      careerEn: 'Your dedication will be properly recognized. Consistent effort will be rewarded.',
      advice: '2026년은 당신의 신뢰성과 충실함이 최고의 무기입니다. 이를 바탕으로 깊은 관계를 만들어가세요.',
      adviceEn: '2026, your reliability and faithfulness are your greatest weapons. Build deep relationships based on these.',
      luckyColor: '갈색',
      luckyNumber: '3',
      luckyDirection: '북동쪽'
    },
    '돼지띠': {
      overall: '2026년은 너그러움과 풍요의 해입니다. 마음 넓게 다른 사람을 배려한다면 뜻밖의 행운과 도움을 받게 될 것입니다.',
      overallEn: '2026 is a year of generosity and abundance. By thoughtfully considering others with an open heart, you\'ll receive unexpected luck and help.',
      finance: '기부나 나눔에 기꺼이 투자한다면 더 큰 복이 돌아올 것입니다. 넉넉한 마음으로 재정을 관리하세요.',
      financeEn: 'If you willingly invest in charity and sharing, greater blessings will return. Manage finances with a generous mind.',
      health: '긍정적인 마음가짐으로 건강을 유지할 수 있습니다. 스트레스 해소를 위해 취미 생활을 즐기세요.',
      healthEn: 'You can maintain health with a positive mindset. Enjoy hobbies to relieve stress.',
      love: '사랑과 감정 표현이 더욱 풍요로울 것입니다. 당신의 따뜻함이 주변을 행복하게 할 것입니다.',
      loveEn: 'Love and emotional expression will be more abundant. Your warmth will make those around you happy.',
      career: '인간관계가 좋으면 기회도 자연스럽게 따라올 것입니다. 사람을 소중히 여기세요.',
      careerEn: 'If relationships are good, opportunities will naturally follow. Value people.',
      advice: '2026년은 당신의 너그러움과 배려가 최고의 자산입니다. 마음 넓게 사람들을 대하면 더 큰 행복이 올 것입니다.',
      adviceEn: '2026, your generosity and consideration are your greatest assets. Treating people with an open heart will bring greater happiness.',
      luckyColor: '황금색',
      luckyNumber: '1',
      luckyDirection: '남쪽'
    }
  };

  return fortuneMap[zodiac] || fortuneMap['쥐띠'];
}
