import { 
  zodiacs, 
  elements, 
  getZodiacData, 
  getElementData 
} from './saju-data';

export interface Fortune2026 {
  overall: string;
  overallEn: string;
  financeTitle: string;
  financeTitleEn: string;
  finance: string;
  financeEn: string;
  financeDetail: string;
  financeDetailEn: string;
  healthTitle: string;
  healthTitleEn: string;
  health: string;
  healthEn: string;
  healthDetail: string;
  healthDetailEn: string;
  loveTitle: string;
  loveTitleEn: string;
  love: string;
  loveEn: string;
  loveDetail: string;
  loveDetailEn: string;
  careerTitle: string;
  careerTitleEn: string;
  career: string;
  careerEn: string;
  careerDetail: string;
  careerDetailEn: string;
  advice: string;
  adviceEn: string;
  doList: string[];
  doListEn: string[];
  avoidList: string[];
  avoidListEn: string[];
  luckyColor: string;
  luckyNumber: string;
  luckyDirection: string;
  luckyFood: string;
  luckyFoodEn: string;
  luckyMonths: string;
  luckyMonthsEn: string;
}

export function getFortune2026(zodiacIndex: number, month: number): Fortune2026 {
  const zodiac = zodiacs[zodiacIndex];

  const fortuneMap: Record<string, Fortune2026> = {
    '쥐띠': {
      overall: '2026년은 새로운 기회와 변화의 해입니다. 적극적인 태도로 앞으로 나아간다면 놀라운 성과를 이룰 수 있습니다.',
      overallEn: '2026 is a year of new opportunities and changes. With a proactive attitude, you can achieve remarkable results.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '상반기에 작은 수입 증가가 있을 것입니다. 새로운 프로젝트나 투자 기회가 찾아올 가능성이 높습니다.',
      financeEn: 'Small income increases are expected in the first half. New project or investment opportunities may arise.',
      financeDetail: '예상 변화: 상반기(3-5월) 수입 증가 → 중반(6-8월) 안정화 → 하반기(9-11월) 추가 수익\n투자 전략: 신중함과 집중력을 유지하세요. 과도한 위험은 피하되, 좋은 기회는 놓치지 마세요.',
      financeDetailEn: 'Expected changes: First half (Mar-May) income increase → Mid-year (Jun-Aug) stabilization → Second half (Sep-Nov) additional profits\nInvestment strategy: Maintain caution and focus. Avoid excessive risk, but don\'t miss good opportunities.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '전반적으로 건강할 것 같지만, 스트레스 관리가 중요합니다. 규칙적인 운동과 충분한 휴식이 필요합니다.',
      healthEn: 'Generally healthy, but stress management is important. Regular exercise and adequate rest are needed.',
      healthDetail: '주의할 점: 과로로 인한 피로와 스트레스 누적\n권장 활동: 명상, 요가, 가벼운 조깅(특히 화요일과 목요일)\n검진 권고: 봄(3-4월)과 가을(9-10월)에 정기 건강검진을 받으세요.',
      healthDetailEn: 'Watch out: Fatigue from overwork and stress accumulation\nRecommended activities: Meditation, yoga, light jogging (especially Tuesday and Thursday)\nCheck-up advice: Get regular health check-ups in spring (Mar-Apr) and fall (Sep-Oct).',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '싱글이라면 새로운 인연의 가능성이 높습니다. 기혼자는 파트너와의 소통이 더욱 중요한 시기입니다.',
      loveEn: 'If single, there\'s a high possibility of new romantic connections. For married couples, communication with partners is crucial.',
      loveDetail: '싱글을 위한 조언: 봄(3-5월)에 새로운 만남이 많습니다. 사교 활동에 적극 참여하세요.\n기혼자를 위한 조언: 정기적인 데이트나 함께 시간을 보내는 것이 중요합니다. 작은 관심과 배려가 관계를 더욱 깊게 합니다.',
      loveDetailEn: 'For singles: Many new meetings in spring (Mar-May). Actively participate in social activities.\nFor married couples: Regular dates and quality time together are important. Small gestures of care deepen relationships.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '직업적 성장의 기회가 많이 주어질 것입니다. 새로운 프로젝트나 전직을 고려해볼 만한 시기입니다.',
      careerEn: 'Many opportunities for career growth. A good time to consider new projects or career changes.',
      careerDetail: '좋은 시기: 봄(3-5월)과 여름(6-8월)이 업무 성과가 가장 좋은 시기입니다.\n추천: 새로운 스킬 학습, 자격증 취득, 프로젝트 리더십 역할 도전\n주의: 너무 많은 일을 동시에 진행하지 않도록 주의하세요.',
      careerDetailEn: 'Best time: Spring (Mar-May) and summer (Jun-Aug) show the best work performance.\nRecommendation: Learn new skills, obtain certifications, take on project leadership roles\nWarning: Avoid taking on too many tasks simultaneously.',
      advice: '2026년은 현재의 틀에서 벗어나 새로운 도전을 시작하는 것이 길합니다. 두려움을 내려놓고, 주도적으로 행동하는 것이 성공의 열쇠입니다.',
      adviceEn: '2026 is auspicious for breaking free from current patterns and starting new challenges. Let go of fear and taking proactive action is the key to success.',
      doList: [
        '새로운 기회에 적극 도전하기',
        '정기적인 자기 개발과 학습',
        '주변 사람들과의 네트워크 확대',
        '건강한 라이프스타일 유지',
        '명확한 목표 설정하기'
      ],
      doListEn: [
        'Actively pursue new opportunities',
        'Regular self-improvement and learning',
        'Expand your network with others',
        'Maintain a healthy lifestyle',
        'Set clear goals'
      ],
      avoidList: [
        '충동적인 결정과 소비',
        '과도한 업무 부담',
        '중요한 결정을 너무 서두르기',
        '부정적인 생각에 빠지기',
        '약속 미루기'
      ],
      avoidListEn: [
        'Impulsive decisions and spending',
        'Excessive workload',
        'Rushing important decisions',
        'Falling into negative thoughts',
        'Postponing commitments'
      ],
      luckyColor: '빨간색 (Red)',
      luckyNumber: '7',
      luckyDirection: '남쪽 (South)',
      luckyFood: '빨간 고추, 당근, 붉은 대추',
      luckyFoodEn: 'Red chili pepper, carrot, red dates',
      luckyMonths: '3월, 5월, 7월, 11월',
      luckyMonthsEn: 'March, May, July, November'
    },
    '소띠': {
      overall: '2026년은 안정과 발전의 해입니다. 기초를 단단히 하면서 차근차근 나아간다면 큰 성과를 거둘 수 있습니다.',
      overallEn: '2026 is a year of stability and development. By building a solid foundation and progressing steadily, you can achieve great results.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '재정 상황이 점진적으로 좋아질 것 같습니다. 장기적 재정 계획을 세우기에 좋은 시기입니다.',
      financeEn: 'Financial situation seems to improve gradually. A good time to establish long-term financial plans.',
      financeDetail: '예상 변화: 꾸준한 수입 증가 추세\n저축 전략: 월 수입의 20-25%를 저축하는 것을 목표로 하세요.\n투자 조언: 장기적 관점에서 안정적인 투자(펀드, 보험, 부동산)에 집중하세요.',
      financeDetailEn: 'Expected changes: Steady income growth trend\nSavings strategy: Aim to save 20-25% of monthly income\nInvestment advice: Focus on stable long-term investments (funds, insurance, real estate).',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '꾸준한 자기 관리로 건강을 유지할 수 있습니다. 특히 규칙적인 식습관이 중요합니다.',
      healthEn: 'You can maintain health through consistent self-care. Regular eating habits are particularly important.',
      healthDetail: '권장 사항: 아침 일찍 일어나기, 규칙적인 운동(주 3-4회)\n주의할 점: 소화 관련 문제가 발생할 수 있으니 음식 관리에 신경 쓰세요.\n봄과 여름에 소화기 검진을 권고합니다.',
      healthDetailEn: 'Recommendations: Wake up early, regular exercise (3-4 times/week)\nWatch out: Digestive issues may occur, so manage your diet carefully\nSpring and summer digestive check-ups are recommended.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '현재의 관계가 더욱 깊어질 것 같습니다. 진심의 대화가 관계를 한 단계 업그레이드할 수 있습니다.',
      loveEn: 'Current relationships seem to deepen. Sincere conversations can take your relationship to the next level.',
      loveDetail: '기혼자: 배우자와의 신뢰 깊이를 더하세요. 여름(6-8월)이 결혼기념일 재조명의 좋은 시기입니다.\n싱글: 느리지만 확실한 관계 형성이 가능합니다. 성급하지 않은 만남을 추구하세요.',
      loveDetailEn: 'Married: Deepen trust with your spouse. Summer (Jun-Aug) is a good time to celebrate anniversaries.\nSingle: Slow but steady relationship formation is possible. Pursue unhurried connections.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '현재 직책에서 더욱 큰 책임이 주어질 수 있습니다. 이를 기회로 삼아 능력을 보여주세요.',
      careerEn: 'You may receive greater responsibilities in your current position. Show your abilities by seizing this opportunity.',
      careerDetail: '승진 가능성: 상반기(3-5월)에 중요한 평가 시기가 있습니다.\n준비 사항: 현재 역할에서 성과를 내고, 전문성을 높이세요.\n주의: 급격한 변화보다는 현 위치에서의 깊이 있는 성장이 더 좋습니다.',
      careerDetailEn: 'Promotion possibility: Important evaluation period in first half (Mar-May)\nPreparation: Deliver results in your current role and build expertise\nNote: Deep growth in current position is better than drastic changes.',
      advice: '2026년에는 서두르지 말고 한 걸음씩 나아가는 것이 중요합니다. 인내와 성실함이 가장 큰 무기입니다. 작은 성과들의 축적이 큰 성공을 만듭니다.',
      adviceEn: 'In 2026, it\'s important not to rush and to move forward one step at a time. Patience and sincerity are your greatest weapons. Accumulation of small achievements creates great success.',
      doList: [
        '규칙적인 생활 습관 유지',
        '저축과 재정 계획 수립',
        '현재 직무에 집중하기',
        '정기적인 건강 관리',
        '신뢰 관계 깊이 있게 하기'
      ],
      doListEn: [
        'Maintain regular daily habits',
        'Establish savings and financial plans',
        'Focus on your current job',
        'Regular health management',
        'Deepen trustworthy relationships'
      ],
      avoidList: [
        '급격한 변화 추구',
        '무리한 투자',
        '불규칙한 생활',
        '새로운 시작 성급하게 하기',
        '약점 드러내기'
      ],
      avoidListEn: [
        'Seeking drastic changes',
        'Overambitious investments',
        'Irregular lifestyle',
        'Rushing new beginnings',
        'Revealing weaknesses'
      ],
      luckyColor: '초록색 (Green)',
      luckyNumber: '3',
      luckyDirection: '동쪽 (East)',
      luckyFood: '녹차, 브로콜리, 미역',
      luckyFoodEn: 'Green tea, broccoli, seaweed',
      luckyMonths: '2월, 4월, 6월, 10월',
      luckyMonthsEn: 'February, April, June, October'
    },
    '호랑이띠': {
      overall: '2026년은 도전과 성취의 해입니다. 용감한 마음으로 새로운 길을 개척한다면 훌륭한 결과를 기대할 수 있습니다.',
      overallEn: '2026 is a year of challenge and achievement. With courage, blazing new trails will yield excellent results.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '수익 창출의 기회가 여러 번 찾아올 것 같습니다. 경각심 있게 선택하고 실행하면 성공할 가능성이 높습니다.',
      financeEn: 'Multiple opportunities for income generation may come. With careful selection and execution, success is highly likely.',
      financeDetail: '예상: 봄(3-5월)과 가을(9-11월) 두 번의 수익 기회\n전략: 신중한 검토 후 과감하게 추진하기. 조사 없는 결정은 피하세요.\n투자: 본인이 잘 알고 있는 분야에 투자하세요.',
      financeDetailEn: 'Expected: Two income opportunities in spring (Mar-May) and fall (Sep-Nov)\nStrategy: Execute boldly after careful review. Avoid decisions without research\nInvestment: Invest in areas you know well.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '활동적인 생활로 건강을 유지할 수 있습니다. 과로하지 않으면서도 충분한 활동량을 유지하세요.',
      healthEn: 'You can maintain health through an active lifestyle. Stay sufficiently active without overworking yourself.',
      healthDetail: '권장: 새로운 스포츠 도전(등산, 수영, 테니스)\n주의: 무모한 활동으로 인한 부상 주의. 준비 운동을 충분히 하세요.\n피로 관리: 월 1-2회 충분한 휴식일을 가지세요.',
      healthDetailEn: 'Recommendation: Try new sports (hiking, swimming, tennis)\nWarning: Be careful of injuries from reckless activities. Warm up adequately\nFatigue management: Take 1-2 full rest days per month.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '새로운 만남이 예상되는 시기입니다. 적극적인 자세로 행동하면 좋은 인연을 만날 수 있습니다.',
      loveEn: 'This is a period when new meetings are expected. Acting with enthusiasm can lead to good encounters.',
      loveDetail: '싱글: 봄(3-5월)과 가을(9-11월)이 가장 좋은 시기입니다. 적극적으로 활동하세요.\n기혼자: 새로운 취미나 활동을 함께 하면서 관계에 활기를 불어넣으세요.',
      loveDetailEn: 'Single: Spring (Mar-May) and fall (Sep-Nov) are the best times. Be actively engaged\nMarried: Engage in new hobbies and activities together to rejuvenate your relationship.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '직업적 비약이 예상됩니다. 승진이나 독립 사업을 고려해볼 수 있는 좋은 기회의 해입니다.',
      careerEn: 'A career leap is expected. This is a good year to consider promotion or starting your own business.',
      careerDetail: '가능성: 상반기(3-5월)에 중요한 기회나 제안이 올 것 같습니다.\n준비: 이력서와 포트폴리오를 준비하고 스킬을 업그레이드하세요.\n독립 창업 고려: 충분한 계획과 자금 확보 후 진행하세요.',
      careerDetailEn: 'Possibility: Important opportunities or proposals may come in first half (Mar-May)\nPreparation: Prepare resume and portfolio, upgrade your skills\nConsider entrepreneurship: Only after sufficient planning and capital',
      advice: '2026년의 성공은 당신의 주도적인 태도에서 비롯됩니다. 두려움 없이 도전하고 실행하세요. 다만 신중함을 잃지 마세요. 대담함과 신중함의 균형이 성공의 비결입니다.',
      adviceEn: 'Success in 2026 comes from your proactive attitude. Challenge yourself and take action without fear. Don\'t lose caution. Balance boldness with prudence is the key to success.',
      doList: [
        '새로운 기회에 적극 도전',
        '스킬과 역량 개발',
        '네트워킹 활동 확대',
        '규칙적인 운동으로 체력 관리',
        '계획적인 도전'
      ],
      doListEn: [
        'Actively pursue new opportunities',
        'Develop skills and competencies',
        'Expand networking activities',
        'Maintain fitness with regular exercise',
        'Strategic challenges'
      ],
      avoidList: [
        '무분별한 투자',
        '신중하지 못한 결정',
        '과도한 자신감',
        '무리한 신체활동',
        '약속 위반'
      ],
      avoidListEn: [
        'Indiscriminate investments',
        'Hasty decisions',
        'Overconfidence',
        'Excessive physical activity',
        'Breaking promises'
      ],
      luckyColor: '주황색 (Orange)',
      luckyNumber: '5',
      luckyDirection: '남동쪽 (Southeast)',
      luckyFood: '당근, 오렌지, 수수',
      luckyFoodEn: 'Carrot, orange, sorghum',
      luckyMonths: '3월, 5월, 9월, 11월',
      luckyMonthsEn: 'March, May, September, November'
    },
    '토끼띠': {
      overall: '2026년은 평온함과 행운의 해입니다. 차분한 마음으로 일상을 보낸다면 자연스럽게 좋은 일들이 모여들 것입니다.',
      overallEn: '2026 is a year of serenity and good fortune. With a calm heart, good things will naturally come together.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '의외의 횡재가 있을 수 있습니다. 계획하지 않은 수입이 생길 수 있으니 이를 현명하게 활용하세요.',
      financeEn: 'Unexpected windfalls may occur. Unplanned income may arise, so use it wisely.',
      financeDetail: '예상: 선물, 보너스, 또는 예상 외 이득\n조언: 갑자기 생긴 자금은 충동적으로 쓰지 말고, 중기 계획에 투자하세요.\n안정성: 평소 수입은 안정적이므로, 비상금 적립에 신경 쓰세요.',
      financeDetailEn: 'Expected: Gifts, bonuses, or unexpected gains\nAdvice: Don\'t spend sudden money impulsively; invest in medium-term plans\nStability: Regular income is stable, so focus on building emergency funds.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '전반적으로 좋은 건강 상태를 유지할 것 같습니다. 정기적인 검진으로 예방에 신경 쓰세요.',
      healthEn: 'You seem to maintain generally good health. Pay attention to prevention through regular check-ups.',
      healthDetail: '강점: 자연 치유력이 강합니다. 스트레스가 적으면 건강 유지가 쉽습니다.\n권장: 명상, 산책, 가벼운 스트레칭\n검진: 봄(3-4월)에 정기 검진을 받으세요.',
      healthDetailEn: 'Strength: Strong natural healing ability. Health maintenance is easy with low stress\nRecommendation: Meditation, walking, light stretching\nCheck-up: Get regular check-ups in spring (Mar-Apr).',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '현재 관계가 매우 안정적일 것 같습니다. 결혼을 고려 중이라면 이는 좋은 시기입니다.',
      loveEn: 'Your current relationship seems very stable. If you\'re considering marriage, this is a good time.',
      loveDetail: '기혼자: 부부 관계가 더욱 안정되고 행복해질 것입니다. 함께 여행이나 새로운 경험을 하는 것이 좋습니다.\n싱글: 천천히 만나는 사람이 있다면, 관계 진전을 고려해 볼 만한 해입니다.',
      loveDetailEn: 'Married: Your marriage will become more stable and happy. Travel or new experiences together are beneficial\nSingle: If you\'re seeing someone, it\'s a good time to consider advancing the relationship.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '현재 위치에서 만족감을 느끼게 될 것 같습니다. 작은 성과들이 모여 큰 인정을 받게 됩니다.',
      careerEn: 'You seem to find satisfaction in your current position. Small achievements will accumulate into great recognition.',
      careerDetail: '성과: 현재 업무에서 꾸준한 성과가 나타날 것입니다.\n인정: 상반기(3-5월)에 당신의 노력이 인정받을 가능성이 높습니다.\n발전: 급격한 변화보다는 현 위치에서의 전문성 강화가 좋습니다.',
      careerDetailEn: 'Performance: Steady results will appear in your current work\nRecognition: Your efforts are likely to be recognized in first half (Mar-May)\nDevelopment: Strengthening expertise in current role is better than drastic change.',
      advice: '2026년은 현재를 소중히 여기는 것이 중요합니다. 급하게 변화를 추구하기보다는 지금 이 순간을 즐기세요. 평온한 마음 속에서 큰 행복이 찾아올 것입니다.',
      adviceEn: '2026 emphasizes valuing the present. Rather than rushing for change, enjoy this moment. Great happiness will come from a peaceful heart.',
      doList: [
        '현재의 관계와 인간관계 소중히 하기',
        '정기적인 건강 점검',
        '장기 계획 세우기',
        '명상과 휴식의 시간 갖기',
        '감사의 표현'
      ],
      doListEn: [
        'Cherish current relationships and connections',
        'Regular health check-ups',
        'Make long-term plans',
        'Have meditation and rest time',
        'Express gratitude'
      ],
      avoidList: [
        '현재에 불만족하기',
        '과도한 욕심',
        '급격한 결정',
        '무리한 신체활동',
        '새로운 시작에 성급함'
      ],
      avoidListEn: [
        'Being dissatisfied with the present',
        'Excessive greed',
        'Hasty decisions',
        'Strenuous physical activity',
        'Rushing new beginnings'
      ],
      luckyColor: '분홍색 (Pink)',
      luckyNumber: '6',
      luckyDirection: '서쪽 (West)',
      luckyFood: '보리, 우유, 귀리',
      luckyFoodEn: 'Barley, milk, oatmeal',
      luckyMonths: '2월, 4월, 8월, 10월',
      luckyMonthsEn: 'February, April, August, October'
    },
    '뱀띠': {
      overall: '2026년은 지혜와 성공의 해입니다. 깊은 사고와 전략적 판단으로 목표를 달성할 수 있는 좋은 시기입니다.',
      overallEn: '2026 is a year of wisdom and success. With deep thought and strategic judgment, you can achieve your goals.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '금전 운이 좋은 편입니다. 투자나 재테크를 신중하게 계획하면 수익을 기대할 수 있습니다.',
      financeEn: 'Your financial luck is good. With careful planning of investments and financial management, you can expect profits.',
      financeDetail: '투자 기회: 하반기(9-11월)에 좋은 투자 기회가 올 것 같습니다.\n전략: 장기적 관점에서 계획하고, 충동적인 판단은 피하세요.\n재정: 현금 흐름과 자산 관리에 신경 쓰세요.',
      financeDetailEn: 'Investment opportunity: Good investment opportunities expected in second half (Sep-Nov)\nStrategy: Plan with long-term perspective, avoid impulsive decisions\nFinance: Focus on cash flow and asset management.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '정신 건강 관리가 특히 중요합니다. 명상이나 심리 상담을 통해 마음의 평온함을 찾으세요.',
      healthEn: 'Mental health management is especially important. Find inner peace through meditation or counseling.',
      healthDetail: '주의: 스트레스와 불안감이 축적될 수 있으니 적절한 해소가 필요합니다.\n권장: 명상, 타로, 심리 상담, 문화 활동\n신체: 소화기계 관리에 신경 써야 합니다.',
      healthDetailEn: 'Watch out: Stress and anxiety may accumulate, so proper management is needed\nRecommendation: Meditation, tarot, counseling, cultural activities\nBody: Focus on digestive system health.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '깊이 있는 관계 형성이 가능합니다. 솔직한 감정 표현이 관계를 더욱 돈독하게 할 것입니다.',
      loveEn: 'Deep relationship formation is possible. Honest emotional expression will strengthen your relationships.',
      loveDetail: '기혼자: 배우자와의 깊은 대화 시간을 가지세요. 겨울(12-1월)이 특히 좋은 시기입니다.\n싱글: 천천히 마음을 열어 가면서 의미 있는 관계를 추구하세요.',
      loveDetailEn: 'Married: Have deep conversations with your spouse. Winter (Dec-Jan) is particularly good\nSingle: Slowly open your heart and pursue meaningful relationships.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '당신의 능력을 제대로 평가받을 수 있는 시기입니다. 자신감 있게 자신의 역량을 표현하세요.',
      careerEn: 'This is a time when your abilities can be properly recognized. Confidently express your capabilities.',
      careerDetail: '기회: 상반기(3-5월)와 하반기(9-11월)에 역량을 표현할 기회가 있습니다.\n전략: 자신의 지식과 경험을 적극적으로 드러내세요.\n주의: 너무 보수적으로 행동하면 기회를 놓칠 수 있습니다.',
      careerDetailEn: 'Opportunity: Chances to express your abilities in first half (Mar-May) and second half (Sep-Nov)\nStrategy: Actively showcase your knowledge and experience\nWarning: Being too conservative may cause you to miss opportunities.',
      advice: '2026년의 성공은 당신의 선택과 집중력에 달려 있습니다. 분산된 에너지를 한 곳으로 모으고, 깊은 사고로 현명한 결정을 내리세요. 당신의 통찰력이 가장 큰 강점입니다.',
      adviceEn: '2026 success depends on your choices and focus. Concentrate your scattered energy in one direction and make wise decisions with deep thought. Your insight is your greatest strength.',
      doList: [
        '깊은 사고와 계획하기',
        '정신 건강 관리',
        '직감과 통찰력 신뢰하기',
        '장기적 비전 수립',
        '전문성 강화'
      ],
      doListEn: [
        'Deep thinking and planning',
        'Mental health management',
        'Trust your intuition and insight',
        'Establish long-term vision',
        'Enhance expertise'
      ],
      avoidList: [
        '과도한 고민과 우려',
        '분산된 집중력',
        '너무 신중한 태도',
        '고집 부리기',
        '속마음 감춤'
      ],
      avoidListEn: [
        'Excessive worrying and concern',
        'Scattered focus',
        'Being overly cautious',
        'Being stubborn',
        'Hiding true feelings'
      ],
      luckyColor: '보라색 (Purple)',
      luckyNumber: '8',
      luckyDirection: '북쪽 (North)',
      luckyFood: '검은콩, 자색 고구마, 가지',
      luckyFoodEn: 'Black bean, purple sweet potato, eggplant',
      luckyMonths: '1월, 5월, 8월, 11월',
      luckyMonthsEn: 'January, May, August, November'
    },
    '말띠': {
      overall: '2026년은 활력과 변화의 해입니다. 자유로운 영혼으로 새로운 경험들을 추구한다면 삶이 풍요로워질 것입니다.',
      overallEn: '2026 is a year of vitality and change. Pursuing new experiences with a free spirit will enrich your life.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '변화의 시기로 재정에도 변동이 있을 수 있습니다. 안정적인 투자로 기반을 다지세요.',
      financeEn: 'As a period of change, your finances may fluctuate. Build a foundation with stable investments.',
      financeDetail: '예상: 유동성 있는 소득과 지출이 모두 활발할 것입니다.\n조언: 변동이 큰 만큼, 여유 자금을 미리 확보하세요.\n투자: 안정적인 펀드나 보험에 중점을 두고, 위험한 투자는 최소화하세요.',
      financeDetailEn: 'Expected: Both income and expenses will be active and fluid\nAdvice: Due to fluctuations, secure excess funds in advance\nInvestment: Focus on stable funds or insurance, minimize risky investments.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '활동적인 라이프스타일로 건강을 유지하세요. 새로운 운동이나 스포츠를 시작하기 좋은 시기입니다.',
      healthEn: 'Maintain health through an active lifestyle. It\'s a good time to start new exercises or sports.',
      healthDetail: '강점: 에너지와 활력이 충분합니다.\n권장: 등산, 사이클링, 댄스, 새로운 스포츠 도전\n주의: 과활동으로 인한 피로. 충분한 휴식을 취하세요.\n봄과 가을에 정기 검진을 받으세요.',
      healthDetailEn: 'Strength: Plenty of energy and vitality\nRecommendation: Hiking, cycling, dancing, new sports\nWarning: Fatigue from overactivity. Get sufficient rest\nRegular check-ups in spring and fall.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '새로운 만남의 기회가 많을 것 같습니다. 수줍음을 벗고 적극적으로 관계를 맺어보세요.',
      loveEn: 'There seem to be many opportunities for new meetings. Overcome shyness and actively build relationships.',
      loveDetail: '싱글: 봄과 여름(3-8월)이 특히 좋은 시기입니다. 사교 활동에 적극 참여하세요.\n기혼자: 새로운 취미를 함께 하면서 신선함을 더하세요. 여행이나 모험이 관계를 강화합니다.',
      loveDetailEn: 'Single: Spring and summer (Mar-Aug) are particularly good. Actively engage in social activities\nMarried: Add freshness by trying new hobbies together. Travel and adventures strengthen relationships.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '환경 변화나 이직 등의 변화가 있을 수 있습니다. 이를 긍정적으로 받아들이고 새로운 도전으로 삼으세요.',
      careerEn: 'Changes such as environmental changes or job changes may occur. Accept them positively as new challenges.',
      careerDetail: '가능성: 회사 이직이나 직무 변경이 있을 수 있습니다.\n조언: 변화를 두려워하지 말고, 새로운 기회로 보세요.\n준비: 이직이나 창업을 고려한다면 여름(6-8월)이 좋은 시기입니다.',
      careerDetailEn: 'Possibility: Job change or role change may occur\nAdvice: Don\'t fear change; see it as a new opportunity\nPreparation: Summer (Jun-Aug) is a good time to consider job change or entrepreneurship.',
      advice: '2026년은 변화를 두려워하지 않는 것이 중요합니다. 당신의 자유로운 정신으로 새로운 길을 개척하세요. 변화 속에서 당신만의 독특한 가치를 발견할 수 있습니다.',
      adviceEn: '2026 emphasizes not fearing change. Blaze new trails with your free spirit. You can discover your unique value amid change.',
      doList: [
        '새로운 도전과 경험 추구',
        '활동적인 생활 유지',
        '자유로운 표현과 행동',
        '네트워킹과 만남 확대',
        '유연한 사고'
      ],
      doListEn: [
        'Pursue new challenges and experiences',
        'Maintain active lifestyle',
        'Free expression and action',
        'Expand networking and meetings',
        'Flexible thinking'
      ],
      avoidList: [
        '과도한 속도',
        '무모한 결정',
        '계획 없는 변화',
        '신뢰 관계 소홀히 하기',
        '안정성 완전히 무시'
      ],
      avoidListEn: [
        'Excessive speed',
        'Reckless decisions',
        'Changes without planning',
        'Neglecting trust relationships',
        'Completely ignoring stability'
      ],
      luckyColor: '빨간색 (Red)',
      luckyNumber: '9',
      luckyDirection: '남쪽 (South)',
      luckyFood: '딸기, 토마토, 홍삼',
      luckyFoodEn: 'Strawberry, tomato, red ginseng',
      luckyMonths: '3월, 6월, 9월, 12월',
      luckyMonthsEn: 'March, June, September, December'
    },
    '양띠': {
      overall: '2026년은 온화함과 행복의 해입니다. 주변 사람들과의 관계를 소중히 한다면 함께하는 성공을 맛볼 수 있습니다.',
      overallEn: '2026 is a year of gentleness and happiness. By treasuring relationships with those around you, you can experience shared success.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '재정 운이 좋은 편이나 낭비에 주의해야 합니다. 계획적인 소비로 안정성을 유지하세요.',
      financeEn: 'Your financial luck is good, but be careful of wasteful spending. Maintain stability through planned consumption.',
      financeDetail: '장점: 전반적으로 재정 상황이 좋습니다.\n주의: 주변 사람들에게 베푸는 것은 좋지만, 과도한 지출은 피하세요.\n가계: 월별 예산을 정하고 계획적으로 관리하세요.',
      financeDetailEn: 'Advantage: Overall financial situation is good\nWarning: Being generous to others is good, but avoid excessive spending\nFamily finances: Set monthly budgets and manage them strategically.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '마음의 평온함을 유지하면 신체 건강도 좋을 것입니다. 휴식과 이완의 시간을 충분히 가지세요.',
      healthEn: 'Physical health will be good if you maintain peace of mind. Take sufficient time for rest and relaxation.',
      healthDetail: '강점: 면역력이 좋고 회복력도 뛰어납니다.\n권장: 요가, 명상, 산책, 가벼운 수중운동\n스트레스: 다른 사람을 돕는 일이 스트레스 해소가 됩니다.\n정기검진: 봄과 가을에 정기 검진을 받으세요.',
      healthDetailEn: 'Strength: Good immunity and recovery ability\nRecommendation: Yoga, meditation, walking, light water exercises\nStress relief: Helping others relieves stress\nCheck-ups: Get regular check-ups in spring and fall.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '현재 관계가 매우 행복한 시기입니다. 배우자나 파트너와의 신뢰를 더욱 깊게 하세요.',
      loveEn: 'Your current relationship is a very happy period. Deepen trust with your spouse or partner.',
      loveDetail: '기혼자: 부부 관계가 매우 안정적이고 행복합니다. 여름(6-8월)에 함께 여행을 가는 것이 좋습니다.\n싱글: 새로운 만남이 가능하며, 현재의 만남을 소중히 하세요. 겨울(12-1월)이 좋은 시기입니다.',
      loveDetailEn: 'Married: Your marriage is very stable and happy. Travel together in summer (Jun-Aug)\nSingle: New meetings are possible; cherish current connections. Winter (Dec-Jan) is favorable.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '협력과 팀워크가 중요한 시기입니다. 혼자가 아닌 함께라는 마음으로 일을 진행하세요.',
      careerEn: 'Cooperation and teamwork are important. Approach work with a spirit of togetherness rather than alone.',
      careerDetail: '강점: 협력 능력과 대인관계가 탁월합니다.\n조언: 팀 프로젝트에 적극 참여하고, 동료들의 의견을 존중하세요.\n리더십: 따뜻한 리더십으로 팀을 이끄는 것이 좋습니다.',
      careerDetailEn: 'Strength: Excellent cooperation and interpersonal skills\nAdvice: Actively participate in team projects and respect colleagues\' opinions\nLeadership: Lead teams with warm leadership.',
      advice: '2026년은 타인을 돕고 배려하는 것이 당신의 행운을 더욱 커지게 합니다. 나눔의 기쁨을 경험하세요. 작은 배려와 관심이 모여 큰 행복이 됩니다.',
      adviceEn: '2026, helping and considering others will increase your fortune. Experience the joy of sharing. Small gestures of care and attention create great happiness.',
      doList: [
        '팀워크와 협력 강화',
        '타인을 돕는 활동',
        '관계와 신뢰 깊이 있게 하기',
        '함께하는 활동 추구',
        '나눔과 기부'
      ],
      doListEn: [
        'Strengthen teamwork and cooperation',
        'Help others',
        'Deepen relationships and trust',
        'Pursue shared activities',
        'Sharing and giving'
      ],
      avoidList: [
        '지나친 낭비',
        '이기심',
        '고립된 행동',
        '과도한 헌신',
        '거절 못 하기'
      ],
      avoidListEn: [
        'Excessive spending',
        'Selfishness',
        'Isolated behavior',
        'Excessive sacrifice',
        'Being unable to refuse'
      ],
      luckyColor: '흰색 (White)',
      luckyNumber: '2',
      luckyDirection: '서쪽 (West)',
      luckyFood: '우유, 두부, 쌀',
      luckyFoodEn: 'Milk, tofu, rice',
      luckyMonths: '2월, 4월, 7월, 10월',
      luckyMonthsEn: 'February, April, July, October'
    },
    '원숭이띠': {
      overall: '2026년은 재치와 기회의 해입니다. 영리한 판단으로 좋은 기회들을 잘 포착한다면 큰 성공을 이룰 수 있습니다.',
      overallEn: '2026 is a year of wit and opportunity. With clever judgment and capturing good opportunities, you can achieve great success.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '수입과 지출이 모두 활발할 것 같습니다. 현명한 계획으로 재정 균형을 맞추세요.',
      financeEn: 'Both income and expenses seem to be active. Maintain financial balance with wise planning.',
      financeDetail: '수입: 여러 경로의 수입이 있을 수 있습니다.\n지출: 정보 습득과 학습에 투자하는 것은 좋습니다.\n조언: 총수입과 지출을 정확히 파악하고, 분산 투자를 고려하세요.',
      financeDetailEn: 'Income: Multiple income sources possible\nExpenses: Investing in information and learning is good\nAdvice: Accurately track total income and expenses; consider diversified investments.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '스트레스로 인한 피로가 있을 수 있으니 정신 건강 관리를 중요시하세요. 충분한 휴식이 필요합니다.',
      healthEn: 'Fatigue from stress is possible, so prioritize mental health management. Adequate rest is needed.',
      healthDetail: '주의: 과도한 활동과 정신적 피로가 축적될 수 있습니다.\n권장: 명상, 스트레칭, 요가, 전문가 상담\n휴식: 주말마다 충분한 휴식을 취하고, 월 1-2회 완전히 쉬는 날을 가지세요.',
      healthDetailEn: 'Watch out: Excessive activity and mental fatigue may accumulate\nRecommendation: Meditation, stretching, yoga, professional counseling\nRest: Get adequate rest on weekends and take 1-2 complete rest days per month.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '활발한 대외활동으로 새로운 만남이 많을 것입니다. 진정성 있는 태도로 관계를 맺으세요.',
      loveEn: 'Many new meetings will occur through active external activities. Form relationships with authenticity.',
      loveDetail: '싱글: 봄(3-5월)과 여름(6-8월)이 가장 좋은 시기입니다. 많은 만남을 통해 진정한 사랑을 찾으세요.\n기혼자: 배우자와의 깊이 있는 대화를 통해 관계를 깊게 하세요. 함께 취미 활동을 하는 것이 좋습니다.',
      loveDetailEn: 'Single: Spring (Mar-May) and summer (Jun-Aug) are best. Find true love through many meetings\nMarried: Deepen relationships through deep conversations with spouse. Shared hobbies are beneficial.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '업무에 있어서 새로운 기회와 제안이 많이 들어올 것입니다. 신중하게 선택하고 실행하세요.',
      careerEn: 'Many new opportunities and proposals will come your way at work. Choose and execute carefully.',
      careerDetail: '기회: 새로운 프로젝트, 제안, 협력 기회가 많습니다.\n선택: 모든 기회가 좋은 것은 아닙니다. 당신의 역량과 목표에 맞는 것을 선택하세요.\n주의: 과도한 약속은 모두 실패하게 할 수 있습니다.',
      careerDetailEn: 'Opportunity: Many new projects, proposals, and collaboration opportunities\nSelection: Not all opportunities are good. Choose those that match your skills and goals\nWarning: Too many commitments can lead to failures.',
      advice: '2026년은 당신의 영리함과 기지가 빛날 수 있는 시기입니다. 하지만 과신은 피하고 겸손함을 잃지 마세요. 현명한 선택과 신중한 실행이 큰 성공을 만들어냅니다.',
      adviceEn: '2026 is a time when your wit and resourcefulness can shine. Avoid overconfidence and maintain humility. Wise choices and careful execution create great success.',
      doList: [
        '선택과 집중',
        '신중한 의사결정',
        '정신 건강 관리',
        '겸손한 태도 유지',
        '신뢰 관계 강화'
      ],
      doListEn: [
        'Selection and focus',
        'Careful decision-making',
        'Mental health management',
        'Maintain humility',
        'Strengthen trustworthy relationships'
      ],
      avoidList: [
        '무분별한 기회 수용',
        '과도한 자신감',
        '약속 과다',
        '표면적 관계',
        '스트레스 무시'
      ],
      avoidListEn: [
        'Accepting all opportunities indiscriminately',
        'Excessive confidence',
        'Over-committing',
        'Superficial relationships',
        'Ignoring stress'
      ],
      luckyColor: '노란색 (Yellow)',
      luckyNumber: '4',
      luckyDirection: '중앙 (Center)',
      luckyFood: '옥수수, 바나나, 생강',
      luckyFoodEn: 'Corn, banana, ginger',
      luckyMonths: '4월, 7월, 10월, 1월',
      luckyMonthsEn: 'April, July, October, January'
    },
    '닭띠': {
      overall: '2026년은 정직함과 신뢰의 해입니다. 당신의 성실함과 책임감으로 사람들의 신뢰를 얻으며 성공할 수 있는 시기입니다.',
      overallEn: '2026 is a year of honesty and trust. You can succeed by gaining people\'s trust through your sincerity and responsibility.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '정확한 재정 관리로 안정적인 수입을 유지할 수 있습니다. 무리한 투자는 피하세요.',
      financeEn: 'Maintain stable income through accurate financial management. Avoid overambitious investments.',
      financeDetail: '강점: 재정 관리 능력이 뛰어납니다.\n조언: 체계적으로 수입과 지출을 관리하세요. 혼란스러운 투자는 피합니다.\n저축: 꾸준한 저축으로 안정적인 재정 기반을 만드세요.',
      financeDetailEn: 'Strength: Excellent financial management ability\nAdvice: Systematically manage income and expenses. Avoid confusing investments\nSavings: Build stable financial foundation through consistent savings.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '규칙적인 생활로 건강을 유지할 수 있습니다. 불규칙함을 줄이고 꾸준함을 유지하세요.',
      healthEn: 'You can maintain health through a regular lifestyle. Reduce irregularity and maintain consistency.',
      healthDetail: '강점: 규칙적인 생활 습관으로 건강을 유지할 수 있습니다.\n권장: 정해진 시간에 식사, 운동, 수면을 취하세요.\n주의: 완벽주의로 인한 스트레스. 때론 유연함도 필요합니다.',
      healthDetailEn: 'Strength: Can maintain health through regular lifestyle habits\nRecommendation: Eat, exercise, and sleep at fixed times\nWarning: Stress from perfectionism. Sometimes flexibility is needed.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '기존의 관계가 더욱 돈독해질 것 같습니다. 작은 관심과 배려가 큰 행복을 만듭니다.',
      loveEn: 'Existing relationships seem to deepen. Small attentions and considerations create great happiness.',
      loveDetail: '기혼자: 부부 관계가 더욱 안정되고 신뢰가 깊어질 것입니다. 소소한 배려와 정성이 관계를 더욱 돈독하게 합니다.\n싱글: 새로운 만남도 가능하지만, 신중한 태도로 관계를 맺으세요.',
      loveDetailEn: 'Married: Marital trust will deepen. Small gestures of care strengthen relationships\nSingle: New meetings are possible, but be cautious in forming relationships.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '당신의 신뢰성 때문에 더 큰 책임이 주어질 것입니다. 이를 잘 감당해내면 큰 인정을 받을 것입니다.',
      careerEn: 'Greater responsibilities will be given due to your reliability. Successfully handling them will earn you great recognition.',
      careerDetail: '승진 가능성: 상반기(3-5월)에 책임 있는 역할이 주어질 수 있습니다.\n조언: 이를 잘 감당하고 성과를 내세요.\n전문성: 현재 분야의 깊이 있는 전문성을 더욱 강화하세요.',
      careerDetailEn: 'Promotion possibility: Responsible role may be given in first half (Mar-May)\nAdvice: Handle it well and deliver results\nExpertise: Further strengthen deep expertise in your field.',
      advice: '2026년은 당신의 성실함과 정직함이 최고의 자산입니다. 이를 바탕으로 신뢰의 관계를 맺어나가세요. 정직한 행동과 책임감 있는 태도가 당신의 가장 큰 힘입니다.',
      adviceEn: '2026, your sincerity and honesty are your greatest assets. Build relationships of trust based on these. Honest behavior and responsible attitude are your greatest strength.',
      doList: [
        '정직하고 책임감 있는 행동',
        '신뢰 관계 강화',
        '규칙적인 생활 유지',
        '전문성 개발',
        '소소한 배려 표현'
      ],
      doListEn: [
        'Honest and responsible behavior',
        'Strengthen trustworthy relationships',
        'Maintain regular lifestyle',
        'Develop expertise',
        'Show small gestures of care'
      ],
      avoidList: [
        '부정직한 행동',
        '책임 회피',
        '무분별한 약속',
        '완벽주의 과다',
        '경직된 태도'
      ],
      avoidListEn: [
        'Dishonest behavior',
        'Avoiding responsibility',
        'Making indiscriminate promises',
        'Excessive perfectionism',
        'Rigid attitude'
      ],
      luckyColor: '빨간색 (Red)',
      luckyNumber: '7',
      luckyDirection: '남동쪽 (Southeast)',
      luckyFood: '닭고기, 달걀, 파프리카',
      luckyFoodEn: 'Chicken, egg, paprika',
      luckyMonths: '3월, 6월, 9월, 12월',
      luckyMonthsEn: 'March, June, September, December'
    },
    '개띠': {
      overall: '2026년은 성실성과 헌신의 해입니다. 약속을 지키고 책임을 다한다면 주변에서 깊은 신뢰를 받게 될 것입니다.',
      overallEn: '2026 is a year of sincerity and dedication. Keeping promises and fulfilling responsibilities will earn deep trust from those around you.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '안정적인 재정 상황이 계속될 것 같습니다. 저축과 투자의 균형을 맞추세요.',
      financeEn: 'Stable financial situation seems to continue. Balance savings and investments.',
      financeDetail: '강점: 안정적이고 예측 가능한 수입.\n조언: 저축 30%, 투자 20%, 생활비 50% 정도의 비율을 유지하세요.\n충고: 신뢰할 수 있는 사람과만 금전 거래를 하세요.',
      financeDetailEn: 'Strength: Stable and predictable income\nAdvice: Maintain a ratio of 30% savings, 20% investment, 50% living expenses\nTip: Only do financial transactions with trustworthy people.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '정신 건강을 위해 마음 편한 관계를 중시하세요. 신뢰할 수 있는 사람들과의 관계가 건강을 지킵니다.',
      healthEn: 'For mental health, prioritize comfortable relationships. Relationships with trustworthy people maintain your health.',
      healthDetail: '강점: 신뢰 관계로 인한 정신적 안정감.\n권장: 신뢰하는 사람들과 시간을 보내기, 봉사 활동\n주의: 과도한 걱정으로 인한 스트레스. 긍정적 사고를 연습하세요.',
      healthDetailEn: 'Strength: Mental stability from trustworthy relationships\nRecommendation: Spend time with trusted people, volunteer work\nWarning: Stress from excessive worrying. Practice positive thinking.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '깊은 유대감을 기반으로 한 관계가 발전할 것입니다. 충성심과 진심이 관계를 더욱 돈독하게 합니다.',
      loveEn: 'Relationships based on deep bonds will develop. Loyalty and sincerity strengthen relationships.',
      loveDetail: '기혼자: 배우자와의 신뢰와 충성심이 관계를 매우 깊게 만들 것입니다. 함께 목표를 세우고 달성하세요.\n싱글: 진정한 만남과 관계를 추구하세요. 깊이 있는 인연이 당신을 기다리고 있습니다.',
      loveDetailEn: 'Married: Trust and loyalty with spouse will deepen relationship greatly. Set and achieve goals together\nSingle: Pursue true connections and relationships. A deep bond awaits you.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '당신의 헌신이 제대로 인정받을 시기입니다. 꾸준한 노력이 보상을 받게 될 것입니다.',
      careerEn: 'Your dedication will be properly recognized. Consistent effort will be rewarded.',
      careerDetail: '기회: 상반기(3-5월)와 가을(9-11월)에 당신의 노력이 인정받을 기회가 있습니다.\n조언: 현재 역할에서 최선을 다하세요. 보상은 반드시 따라올 것입니다.\n신뢰: 상사와 동료들의 신뢰는 당신의 가장 큰 자산입니다.',
      careerDetailEn: 'Opportunity: Your efforts will be recognized in first half (Mar-May) and fall (Sep-Nov)\nAdvice: Do your best in current role. Rewards will surely follow\nTrust: Your superiors and colleagues\' trust is your greatest asset.',
      advice: '2026년은 당신의 신뢰성과 충실함이 최고의 무기입니다. 이를 바탕으로 깊은 관계를 만들어가세요. 당신의 진심과 헌신이 주변 사람들을 움직이고, 결국 당신에게 보상으로 돌아올 것입니다.',
      adviceEn: '2026, your reliability and faithfulness are your greatest weapons. Build deep relationships based on these. Your sincerity and dedication will move those around you and return as rewards.',
      doList: [
        '약속과 책임 지키기',
        '진심 있는 관계 형성',
        '신뢰 관계 깊이 있게 하기',
        '충성심과 헌신',
        '꾸준한 노력'
      ],
      doListEn: [
        'Keep promises and fulfill responsibilities',
        'Form sincere relationships',
        'Deepen trustworthy bonds',
        'Loyalty and dedication',
        'Consistent effort'
      ],
      avoidList: [
        '약속 위반',
        '배신',
        '과도한 걱정',
        '타인 비판',
        '신뢰 훼손'
      ],
      avoidListEn: [
        'Breaking promises',
        'Betrayal',
        'Excessive worrying',
        'Criticizing others',
        'Damaging trust'
      ],
      luckyColor: '갈색 (Brown)',
      luckyNumber: '3',
      luckyDirection: '북동쪽 (Northeast)',
      luckyFood: '호두, 밤, 보리',
      luckyFoodEn: 'Walnut, chestnut, barley',
      luckyMonths: '2월, 5월, 8월, 11월',
      luckyMonthsEn: 'February, May, August, November'
    },
    '돼지띠': {
      overall: '2026년은 너그러움과 풍요의 해입니다. 마음 넓게 다른 사람을 배려한다면 뜻밖의 행운과 도움을 받게 될 것입니다.',
      overallEn: '2026 is a year of generosity and abundance. By thoughtfully considering others with an open heart, you\'ll receive unexpected luck and help.',
      financeTitle: '💰 재정 운세',
      financeTitleEn: '💰 Finance Fortune',
      finance: '기부나 나눔에 기꺼이 투자한다면 더 큰 복이 돌아올 것입니다. 넉넉한 마음으로 재정을 관리하세요.',
      financeEn: 'If you willingly invest in charity and sharing, greater blessings will return. Manage finances with a generous mind.',
      financeDetail: '특징: 나눔으로 인한 복의 순환. 다른 사람에게 베푼 만큼 돌아옵니다.\n조언: 수입의 일부를 기부나 나눔에 사용하세요.\n주의: 모두를 도우려다가 자신의 재정까지 위험하게 하지는 말기를 바랍니다.',
      financeDetailEn: 'Feature: Cycle of blessings through sharing. You receive what you give\nAdvice: Use part of your income for charity and sharing\nWarning: Don\'t endanger your own finances trying to help everyone.',
      healthTitle: '💚 건강 운세',
      healthTitleEn: '💚 Health Fortune',
      health: '긍정적인 마음가짐으로 건강을 유지할 수 있습니다. 스트레스 해소를 위해 취미 생활을 즐기세요.',
      healthEn: 'You can maintain health with a positive mindset. Enjoy hobbies to relieve stress.',
      healthDetail: '강점: 긍정적인 마음 태도가 신체 건강도 좋게 합니다.\n권장: 취미 활동, 봉사 활동, 사교 활동\n주의: 다른 사람의 문제를 과도하게 받아들이지 않도록 주의하세요.',
      healthDetailEn: 'Strength: Positive mindset keeps physical health good\nRecommendation: Hobbies, volunteer work, social activities\nWarning: Don\'t excessively absorb others\' problems.',
      loveTitle: '💕 사랑 운세',
      loveTitleEn: '💕 Love Fortune',
      love: '사랑과 감정 표현이 더욱 풍요로울 것입니다. 당신의 따뜻함이 주변을 행복하게 할 것입니다.',
      loveEn: 'Love and emotional expression will be more abundant. Your warmth will make those around you happy.',
      loveDetail: '기혼자: 배우자와의 따뜻한 관계가 더욱 깊어질 것입니다. 함께 봉사나 나눔의 활동을 하면 관계가 더욱 돈독해집니다.\n싱글: 당신의 따뜻한 성품이 좋은 인연을 끌어당길 것입니다.',
      loveDetailEn: 'Married: Warm relationship with spouse will deepen. Sharing or volunteer activities together strengthen bonds\nSingle: Your warm nature will attract good people.',
      careerTitle: '🚀 직업 운세',
      careerTitleEn: '🚀 Career Fortune',
      career: '인간관계가 좋으면 기회도 자연스럽게 따라올 것입니다. 사람을 소중히 여기세요.',
      careerEn: 'If relationships are good, opportunities will naturally follow. Value people.',
      careerDetail: '강점: 따뜻한 인간관계로 인한 신뢰와 지지.\n조언: 직장 내 따뜻한 분위기 조성, 동료 돕기\n기회: 좋은 인간관계가 자연스럽게 기회로 변환됩니다.',
      careerDetailEn: 'Strength: Trust and support from warm relationships\nAdvice: Create warm atmosphere at work, help colleagues\nOpportunity: Good relationships naturally convert to opportunities.',
      advice: '2026년은 당신의 너그러움과 배려가 최고의 자산입니다. 마음 넓게 사람들을 대하면 더 큰 행복이 올 것입니다. 당신이 주는 나눔이 결국 더 큰 복으로 돌아옵니다. 베풀 때의 즐거움을 느껴보세요.',
      adviceEn: '2026, your generosity and consideration are your greatest assets. Treating people with an open heart will bring greater happiness. The sharing you give will return as greater blessings. Enjoy the joy of giving.',
      doList: [
        '타인을 배려하고 돕기',
        '나눔과 기부',
        '따뜻한 인간관계',
        '긍정적인 마음 유지',
        '봉사 활동'
      ],
      doListEn: [
        'Consider and help others',
        'Sharing and giving',
        'Warm relationships',
        'Maintain positive mindset',
        'Volunteer work'
      ],
      avoidList: [
        '지나친 호의',
        '무분별한 나눔',
        '경계 없는 신뢰',
        '자신을 돌보지 않기',
        '이용당하기'
      ],
      avoidListEn: [
        'Excessive kindness',
        'Indiscriminate sharing',
        'Blind trust',
        'Not taking care of yourself',
        'Being taken advantage of'
      ],
      luckyColor: '황금색 (Gold)',
      luckyNumber: '1',
      luckyDirection: '남쪽 (South)',
      luckyFood: '찹쌀, 팥, 꿀',
      luckyFoodEn: 'Sticky rice, red bean, honey',
      luckyMonths: '1월, 4월, 7월, 10월',
      luckyMonthsEn: 'January, April, July, October'
    }
  };

  return fortuneMap[zodiac] || fortuneMap['쥐띠'];
}
