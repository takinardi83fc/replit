export interface FiveElementsQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
  element: FiveElementType;
}

export type FiveElementType = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export const fiveElementsQuestions: FiveElementsQuestion[] = [
  // 목(木) - 나무: 성장, 창의, 진취적
  { id: 1, questionKo: '실패를 두려워하지 않고 새로운 도전에 뛰어드는 편이다.', questionEn: 'I jump into new challenges without fearing failure.', element: 'wood' },
  { id: 2, questionKo: '어떤 일이든 먼저 시작하고 리더 역할을 맡는 경우가 많다.', questionEn: 'I often take the lead and start things first.', element: 'wood' },
  { id: 3, questionKo: '새로운 아이디어가 떠오르면 바로 행동에 옮기는 편이다.', questionEn: 'When a new idea comes to mind, I act on it right away.', element: 'wood' },
  { id: 4, questionKo: '실패해도 금방 회복하고 다시 일어서는 편이다.', questionEn: 'Even after failure, I recover quickly and get back up.', element: 'wood' },

  // 화(火) - 불: 열정, 사교성, 감정 표현
  { id: 5, questionKo: '분위기를 밝게 만드는 것을 좋아하고 사람들과 어울리면 에너지가 생긴다.', questionEn: 'I like to brighten the mood and gain energy from socializing.', element: 'fire' },
  { id: 6, questionKo: '감정을 숨기기 어렵고 표정에 금방 드러나는 편이다.', questionEn: 'I find it hard to hide my emotions; they show on my face quickly.', element: 'fire' },
  { id: 7, questionKo: '열정적으로 몰입하면 시간 가는 줄 모르고 빠져든다.', questionEn: 'When I get passionate about something, I lose track of time.', element: 'fire' },
  { id: 8, questionKo: '거짓말을 잘 못하고 공평함을 중요하게 여긴다.', questionEn: 'I am bad at lying and value fairness highly.', element: 'fire' },

  // 토(土) - 흙: 안정, 포용, 중재
  { id: 9, questionKo: '갈등 상황에서 중간에서 조율하거나 중재 역할을 자주 한다.', questionEn: 'In conflicts, I often mediate or help find middle ground.', element: 'earth' },
  { id: 10, questionKo: '다른 사람을 돌보고 챙기는 것이 자연스럽게 느껴진다.', questionEn: 'Taking care of others feels natural to me.', element: 'earth' },
  { id: 11, questionKo: '안정적인 환경과 예측 가능한 일상을 선호한다.', questionEn: 'I prefer stable environments and predictable routines.', element: 'earth' },
  { id: 12, questionKo: '실용적이고 현실적인 해결책을 찾는 편이다.', questionEn: 'I tend to find practical and realistic solutions.', element: 'earth' },

  // 금(金) - 금속: 결단력, 원칙, 완벽주의
  { id: 13, questionKo: '맺고 끊음이 분명하고 결단력 있게 행동한다.', questionEn: 'I am decisive and clear about starting and ending things.', element: 'metal' },
  { id: 14, questionKo: '불의를 보면 참지 못하고 원칙을 중시한다.', questionEn: 'I cannot tolerate injustice and value principles highly.', element: 'metal' },
  { id: 15, questionKo: '일을 시작하면 끝까지 완벽하게 마무리해야 직성이 풀린다.', questionEn: 'Once I start something, I must finish it perfectly to feel satisfied.', element: 'metal' },
  { id: 16, questionKo: '체계적으로 계획을 세우고 효율적으로 실행하는 것을 좋아한다.', questionEn: 'I like to plan systematically and execute efficiently.', element: 'metal' },

  // 수(水) - 물: 지혜, 직관, 내면
  { id: 17, questionKo: '속마음을 쉽게 드러내지 않고 깊이 생각하는 편이다.', questionEn: 'I do not easily reveal my inner thoughts and tend to think deeply.', element: 'water' },
  { id: 18, questionKo: '직관이 뛰어나고 눈치가 빠르다는 말을 자주 듣는다.', questionEn: 'I am often told I have great intuition and am quick to read situations.', element: 'water' },
  { id: 19, questionKo: '혼자만의 시간에 에너지를 충전하고 사색을 즐긴다.', questionEn: 'I recharge my energy through alone time and enjoy contemplation.', element: 'water' },
  { id: 20, questionKo: '위기 상황에서 차분하게 대처하고 유연하게 적응한다.', questionEn: 'In crisis situations, I respond calmly and adapt flexibly.', element: 'water' }
];

export interface FiveElementProfile {
  type: FiveElementType;
  nameKo: string;
  nameEn: string;
  emoji: string;
  season: string;
  color: string;
  organ: string;
  summaryKo: string;
  summaryEn: string;
  characteristicsKo: string[];
  characteristicsEn: string[];
  strengthsKo: string[];
  strengthsEn: string[];
  weaknessesKo: string[];
  weaknessesEn: string[];
  careerKo: string[];
  careerEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export const fiveElementProfiles: Record<FiveElementType, FiveElementProfile> = {
  wood: {
    type: 'wood',
    nameKo: '목(木) - 나무',
    nameEn: 'Wood Element',
    emoji: '🌳',
    season: '봄 (Spring)',
    color: '초록색 (Green)',
    organ: '간(肝) Liver',
    summaryKo: '성장과 확장의 에너지! 생명력이 넘치고 새로운 시작을 두려워하지 않는 진취적인 성향입니다.',
    summaryEn: 'Energy of growth and expansion! Full of vitality with a progressive nature that doesn\'t fear new beginnings.',
    characteristicsKo: [
      '생명력과 창조성이 강하고 밝고 순수한 성격',
      '실패를 두려워하지 않고 빨리 회복하는 회복력',
      '새로운 아이디어와 도전을 즐기는 진취적 성향',
      '성장 지향적이며 리더십이 뛰어남',
      '웃는 것을 좋아하고 긍정적인 에너지 발산'
    ],
    characteristicsEn: [
      'Strong vitality and creativity with a bright, pure personality',
      'Resilience that doesn\'t fear failure and recovers quickly',
      'Progressive nature that enjoys new ideas and challenges',
      'Growth-oriented with excellent leadership',
      'Loves to smile and radiates positive energy'
    ],
    strengthsKo: ['추진력', '창의성', '리더십', '회복력', '낙관성', '결단력'],
    strengthsEn: ['Drive', 'Creativity', 'Leadership', 'Resilience', 'Optimism', 'Decisiveness'],
    weaknessesKo: ['칭찬에 쉽게 들뜸', '타인 상황 이해 부족', '우쭐하기 쉬움', '조급함'],
    weaknessesEn: ['Easily flattered by praise', 'Lack of understanding others', 'Tendency to be conceited', 'Impatience'],
    careerKo: ['교육자', '창업가', '영업/마케팅', '운동선수', '기획자'],
    careerEn: ['Educator', 'Entrepreneur', 'Sales/Marketing', 'Athlete', 'Planner'],
    adviceKo: '때로는 속도를 늦추고 주변을 돌아보세요. 협력의 가치와 타인의 입장을 이해하는 것이 진정한 성장입니다.',
    adviceEn: 'Sometimes slow down and look around. Understanding the value of cooperation and others\' perspectives is true growth.'
  },
  fire: {
    type: 'fire',
    nameKo: '화(火) - 불',
    nameEn: 'Fire Element',
    emoji: '🔥',
    season: '여름 (Summer)',
    color: '빨간색 (Red)',
    organ: '심(心) Heart',
    summaryKo: '열정과 활력의 에너지! 화끈하고 불같은 성격으로 주변을 밝게 비추는 따뜻한 존재입니다.',
    summaryEn: 'Energy of passion and vitality! A warm presence with a fiery personality that brightens surroundings.',
    characteristicsKo: [
      '정열적이고 열정적이며 화끈한 성격',
      '밝고 활발한 분위기 메이커',
      '매력적이고 사교적이며 친구가 많음',
      '공평하고 거짓말을 잘 못함',
      '자신의 감정을 솔직하게 표현함'
    ],
    characteristicsEn: [
      'Passionate, enthusiastic, and fiery personality',
      'Bright and active mood maker',
      'Charming, sociable with many friends',
      'Fair-minded and bad at lying',
      'Honestly expresses emotions'
    ],
    strengthsKo: ['열정', '사교성', '표현력', '긍정성', '영향력', '친화력'],
    strengthsEn: ['Passion', 'Sociability', 'Expressiveness', 'Positivity', 'Influence', 'Affability'],
    weaknessesKo: ['다혈질', '빨리 흥분했다 빨리 식음', '인내심 부족', '충동적'],
    weaknessesEn: ['Hot-tempered', 'Quick to excite and cool down', 'Lack of patience', 'Impulsive'],
    careerKo: ['연예인', '영업직', '이벤트 기획', '홍보/PR', '서비스업'],
    careerEn: ['Entertainer', 'Sales', 'Event Planning', 'PR/Marketing', 'Service Industry'],
    adviceKo: '감정의 파도를 잘 조절하세요. 깊은 관계를 위해서는 일관된 모습과 진정성이 필요합니다.',
    adviceEn: 'Learn to manage emotional waves. Deep relationships require consistency and authenticity.'
  },
  earth: {
    type: 'earth',
    nameKo: '토(土) - 흙',
    nameEn: 'Earth Element',
    emoji: '⛰️',
    season: '환절기 (Transition)',
    color: '노란색 (Yellow)',
    organ: '비(脾) Spleen',
    summaryKo: '안정과 조화의 에너지! 포용력이 넓고 주변 사람들에게 든든한 버팀목이 되는 존재입니다.',
    summaryEn: 'Energy of stability and harmony! A broad embrace that becomes a solid pillar for those around.',
    characteristicsKo: [
      '포용력이 넓고 따뜻한 성격',
      '중재와 조율 능력이 탁월함',
      '안정적이고 신뢰감을 줌',
      '협상력이 뛰어나고 생활력이 강함',
      '주도권을 잘 잡고 돈복이 있음'
    ],
    characteristicsEn: [
      'Warm personality with broad embrace',
      'Excellent mediation and coordination skills',
      'Stable and trustworthy presence',
      'Great negotiation skills and strong life force',
      'Good at taking initiative with financial luck'
    ],
    strengthsKo: ['안정감', '신뢰성', '인내심', '중재력', '포용력', '현실감각'],
    strengthsEn: ['Stability', 'Reliability', 'Patience', 'Mediation', 'Embracing', 'Practical sense'],
    weaknessesKo: ['융통성 부족', '변화 저항', '친해지기 어려움', '4차원적 면모'],
    weaknessesEn: ['Lack of flexibility', 'Resistance to change', 'Hard to get close to', 'Quirky aspects'],
    careerKo: ['상담사', '인사/HR', '요리사', '부동산', '중재자'],
    careerEn: ['Counselor', 'HR', 'Chef', 'Real Estate', 'Mediator'],
    adviceKo: '안정만큼 변화도 삶의 일부입니다. 새로운 경험에 마음을 열어보세요.',
    adviceEn: 'Change is as much a part of life as stability. Open your heart to new experiences.'
  },
  metal: {
    type: 'metal',
    nameKo: '금(金) - 금속',
    nameEn: 'Metal Element',
    emoji: '🪨',
    season: '가을 (Autumn)',
    color: '흰색 (White)',
    organ: '폐(肺) Lung',
    summaryKo: '결단과 원칙의 에너지! 맺고 끊음이 분명하고 시작한 일은 반드시 완수하는 완벽주의자입니다.',
    summaryEn: 'Energy of decisiveness and principles! A perfectionist who is clear about beginnings and endings.',
    characteristicsKo: [
      '결단력 있고 과감한 성격',
      '시작한 일은 신속하게 마무리함',
      '맺고 끊음이 분명함',
      '의협심 강하고 불의를 참지 못함',
      '완벽주의자이며 독창적임'
    ],
    characteristicsEn: [
      'Decisive and bold personality',
      'Completes started tasks quickly',
      'Clear about beginnings and endings',
      'Strong sense of justice, cannot tolerate unfairness',
      'Perfectionist with originality'
    ],
    strengthsKo: ['결단력', '원칙성', '완벽주의', '의리', '효율성', '봉사정신'],
    strengthsEn: ['Decisiveness', 'Principled', 'Perfectionism', 'Loyalty', 'Efficiency', 'Service spirit'],
    weaknessesKo: ['완고함', '날카로움', '신경질적', '고집불통', '간섭 심함'],
    weaknessesEn: ['Stubbornness', 'Sharp edges', 'Irritability', 'Inflexible', 'Interfering'],
    careerKo: ['법조인', '군인/경찰', '회계사', '품질관리', '외과의사'],
    careerEn: ['Legal profession', 'Military/Police', 'Accountant', 'Quality Control', 'Surgeon'],
    adviceKo: '완벽함을 추구하되 유연함도 필요합니다. 타인의 불완전함을 받아들이는 연습을 해보세요.',
    adviceEn: 'Pursue perfection but also embrace flexibility. Practice accepting others\' imperfections.'
  },
  water: {
    type: 'water',
    nameKo: '수(水) - 물',
    nameEn: 'Water Element',
    emoji: '💧',
    season: '겨울 (Winter)',
    color: '검은색 (Black)',
    organ: '신(腎) Kidney',
    summaryKo: '지혜와 유연함의 에너지! 속이 깊고 직관력이 뛰어나며 상황을 꿰뚫어 보는 통찰력을 가졌습니다.',
    summaryEn: 'Energy of wisdom and flexibility! Deep, intuitive, with insight that sees through situations.',
    characteristicsKo: [
      '지혜롭고 영리한 성격',
      '속이 깊고 사람들이 많이 따름',
      '유머감각과 재치가 뛰어남',
      '머리가 좋고 눈치가 빠름',
      '얌전하지만 중요할 때 민첩함'
    ],
    characteristicsEn: [
      'Wise and clever personality',
      'Deep nature with many followers',
      'Excellent humor and wit',
      'Smart and quick to read situations',
      'Quiet but agile when it matters'
    ],
    strengthsKo: ['통찰력', '유연성', '직관력', '지혜', '적응력', '심려깊음'],
    strengthsEn: ['Insight', 'Flexibility', 'Intuition', 'Wisdom', 'Adaptability', 'Thoughtfulness'],
    weaknessesKo: ['속마음 감춤', '음흉하다는 오해', '담력 부족', '공포심'],
    weaknessesEn: ['Hiding true feelings', 'Misunderstood as scheming', 'Lack of courage', 'Fearfulness'],
    careerKo: ['연구원', '작가', '심리상담사', '전략기획', '예술가'],
    careerEn: ['Researcher', 'Writer', 'Psychologist', 'Strategic Planning', 'Artist'],
    adviceKo: '내면의 세계도 중요하지만, 마음을 열고 진심을 나누는 연습도 필요합니다.',
    adviceEn: 'Your inner world matters, but practice opening up and sharing your true feelings.'
  }
};

export interface ElementScores {
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
}

export type ResultType = 'single' | 'partial_tie' | 'full_tie';

export interface ElementResult {
  type: ResultType;
  dominantElements: FiveElementType[];
  scores: ElementScores;
}

export function calculateElementScores(answers: Record<number, number>): ElementScores {
  const scores: ElementScores = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  
  fiveElementsQuestions.forEach(question => {
    const answer = answers[question.id] || 0;
    scores[question.element] += answer;
  });
  
  return scores;
}

export function getElementResult(scores: ElementScores): ElementResult {
  const entries = Object.entries(scores) as [FiveElementType, number][];
  entries.sort((a, b) => b[1] - a[1]);
  
  const maxScore = entries[0][1];
  const allElementsEqual = entries.every(([, score]) => score === entries[0][1]);
  const dominantElements = entries.filter(([, score]) => score === maxScore).map(([element]) => element);
  
  if (allElementsEqual) {
    // 완전 동점: 모든 오행이 같은 점수
    return {
      type: 'full_tie',
      dominantElements: (['wood', 'fire', 'earth', 'metal', 'water'] as FiveElementType[]),
      scores
    };
  } else if (dominantElements.length > 1) {
    // 부분 동점: 최고점 오행이 2개 이상
    return {
      type: 'partial_tie',
      dominantElements,
      scores
    };
  } else {
    // 단일: 명확한 최고점 오행 1개
    return {
      type: 'single',
      dominantElements,
      scores
    };
  }
}

export function getFiveElementProfile(answers: Record<number, number>): FiveElementProfile & { scores: ElementScores; resultType: ResultType; dominantElements: FiveElementType[] } {
  const scores = calculateElementScores(answers);
  const result = getElementResult(scores);
  const dominant = result.dominantElements[0];
  
  return {
    ...fiveElementProfiles[dominant],
    scores,
    resultType: result.type,
    dominantElements: result.dominantElements
  };
}
