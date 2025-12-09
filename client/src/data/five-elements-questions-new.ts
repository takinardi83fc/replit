export interface FiveElementsQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
}

export const fiveElementsQuestions: FiveElementsQuestion[] = [
  { id: 1, questionKo: '새로운 사람이나 환경에 금방 적응하는 편이다.', questionEn: 'I adapt quickly to new people or environments.' },
  { id: 2, questionKo: '감정을 표현하는 편이며 마음이 잘 드러난다.', questionEn: 'I express emotions openly and my feelings show easily.' },
  { id: 3, questionKo: '논리적 구조나 규칙이 있을 때 마음이 편하다.', questionEn: 'I feel comfortable when there are logical structures or rules.' },
  { id: 4, questionKo: '감성이 풍부하고 혼자 생각할 시간이 필요하다.', questionEn: 'I am emotionally rich and need time to think alone.' },
  { id: 5, questionKo: '직선적이고 빠른 결정을 내리는 편이다.', questionEn: 'I tend to make direct and quick decisions.' },
  { id: 6, questionKo: '사람들과 어울릴 때 에너지가 생긴다.', questionEn: 'I gain energy when socializing with people.' },
  { id: 7, questionKo: '안정적인 루틴을 지키면 편안하다.', questionEn: 'I feel comfortable maintaining a stable routine.' },
  { id: 8, questionKo: '새로운 아이디어 떠올리기를 좋아한다.', questionEn: 'I enjoy coming up with new ideas.' },
  { id: 9, questionKo: '체계가 무너지면 스트레스를 느낀다.', questionEn: 'I feel stressed when systems break down.' },
  { id: 10, questionKo: '혼자 깊이 생각하는 시간이 필요하다.', questionEn: 'I need time for deep thinking alone.' },
  { id: 11, questionKo: '혼란스러운 상황에서도 리더십을 발휘한다.', questionEn: 'I show leadership even in chaotic situations.' },
  { id: 12, questionKo: '갈등 상황에서 중재 역할을 자주 한다.', questionEn: 'I often play a mediating role in conflict situations.' },
  { id: 13, questionKo: '규칙보다는 즉흥성을 더 따르는 편이다.', questionEn: 'I tend to follow spontaneity rather than rules.' },
  { id: 14, questionKo: '감정 변화를 민감하게 느낀다.', questionEn: 'I am sensitive to emotional changes.' },
  { id: 15, questionKo: '변화가 많은 환경에서도 중심을 잘 잡는다.', questionEn: 'I stay centered even in changing environments.' }
];

export type FiveElementType = 'wood' | 'fire' | 'earth' | 'water';

export interface FiveElementProfile {
  type: FiveElementType;
  nameKo: string;
  nameEn: string;
  emoji: string;
  scoreRange: string;
  summaryKo: string;
  summaryEn: string;
  characteristicsKo: string[];
  characteristicsEn: string[];
  strengthsKo: string[];
  strengthsEn: string[];
  weaknessesKo: string[];
  weaknessesEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export const fiveElementProfiles: Record<FiveElementType, FiveElementProfile> = {
  wood: {
    type: 'wood',
    nameKo: '목(木)',
    nameEn: 'Wood',
    emoji: '🌳',
    scoreRange: '15~29',
    summaryKo: '성장과 확장의 에너지를 가진 당신은 새로운 시작과 도전을 두려워하지 않는 진취적인 성향입니다.',
    summaryEn: 'With the energy of growth and expansion, you have a progressive nature that does not fear new beginnings and challenges.',
    characteristicsKo: [
      '새로운 것에 대한 호기심이 강함',
      '리더십과 추진력이 뛰어남',
      '창의적인 아이디어가 풍부함',
      '변화를 두려워하지 않음',
      '목표 지향적인 성향'
    ],
    characteristicsEn: [
      'Strong curiosity about new things',
      'Excellent leadership and drive',
      'Rich in creative ideas',
      'Not afraid of change',
      'Goal-oriented nature'
    ],
    strengthsKo: ['추진력', '창의성', '리더십', '적응력', '결단력'],
    strengthsEn: ['Drive', 'Creativity', 'Leadership', 'Adaptability', 'Decisiveness'],
    weaknessesKo: ['조급함', '과도한 경쟁심', '타인 배려 부족'],
    weaknessesEn: ['Impatience', 'Excessive competitiveness', 'Lack of consideration for others'],
    adviceKo: '때로는 속도를 늦추고 주변을 돌아보는 여유가 필요합니다. 협력의 가치를 기억하세요.',
    adviceEn: 'Sometimes you need to slow down and look around. Remember the value of cooperation.'
  },
  fire: {
    type: 'fire',
    nameKo: '화(火)',
    nameEn: 'Fire',
    emoji: '🔥',
    scoreRange: '30~44',
    summaryKo: '열정과 활력의 에너지를 가진 당신은 주변을 밝게 비추는 따뜻한 존재입니다.',
    summaryEn: 'With the energy of passion and vitality, you are a warm presence that brightens your surroundings.',
    characteristicsKo: [
      '감정 표현이 풍부함',
      '사교적이고 활발함',
      '열정적이고 에너지가 넘침',
      '타인에게 영감을 줌',
      '긍정적인 분위기 메이커'
    ],
    characteristicsEn: [
      'Rich emotional expression',
      'Sociable and active',
      'Passionate and energetic',
      'Inspiring to others',
      'Positive mood maker'
    ],
    strengthsKo: ['열정', '사교성', '표현력', '긍정성', '영향력'],
    strengthsEn: ['Passion', 'Sociability', 'Expressiveness', 'Positivity', 'Influence'],
    weaknessesKo: ['감정 기복', '인내심 부족', '충동적 행동'],
    weaknessesEn: ['Emotional fluctuations', 'Lack of patience', 'Impulsive behavior'],
    adviceKo: '감정의 파도를 잘 조절하는 법을 배우세요. 차분함 속에서도 열정은 빛납니다.',
    adviceEn: 'Learn to manage emotional waves. Passion shines even in calmness.'
  },
  earth: {
    type: 'earth',
    nameKo: '토(土)',
    nameEn: 'Earth',
    emoji: '🌍',
    scoreRange: '45~52',
    summaryKo: '안정과 조화의 에너지를 가진 당신은 주변 사람들에게 든든한 버팀목이 됩니다.',
    summaryEn: 'With the energy of stability and harmony, you become a solid pillar for those around you.',
    characteristicsKo: [
      '신뢰감을 주는 성격',
      '조화와 균형을 중시함',
      '인내심이 강함',
      '중재 능력이 뛰어남',
      '현실적이고 실용적임'
    ],
    characteristicsEn: [
      'Trustworthy personality',
      'Values harmony and balance',
      'Strong patience',
      'Excellent mediation skills',
      'Realistic and practical'
    ],
    strengthsKo: ['안정감', '신뢰성', '인내심', '중재력', '배려심'],
    strengthsEn: ['Stability', 'Reliability', 'Patience', 'Mediation', 'Consideration'],
    weaknessesKo: ['변화에 대한 저항', '우유부단함', '지나친 걱정'],
    weaknessesEn: ['Resistance to change', 'Indecisiveness', 'Excessive worry'],
    adviceKo: '안정만큼 변화도 삶의 일부입니다. 새로운 도전을 두려워하지 마세요.',
    adviceEn: 'Change is as much a part of life as stability. Do not fear new challenges.'
  },
  water: {
    type: 'water',
    nameKo: '수(水)',
    nameEn: 'Water',
    emoji: '💧',
    scoreRange: '53~60',
    summaryKo: '지혜와 유연함의 에너지를 가진 당신은 깊은 통찰력으로 상황을 파악합니다.',
    summaryEn: 'With the energy of wisdom and flexibility, you understand situations with deep insight.',
    characteristicsKo: [
      '직관력이 뛰어남',
      '감성이 풍부하고 섬세함',
      '깊은 사고를 즐김',
      '유연하게 적응함',
      '내면의 세계가 깊음'
    ],
    characteristicsEn: [
      'Excellent intuition',
      'Rich and delicate emotions',
      'Enjoys deep thinking',
      'Adapts flexibly',
      'Deep inner world'
    ],
    strengthsKo: ['통찰력', '유연성', '직관력', '감수성', '적응력'],
    strengthsEn: ['Insight', 'Flexibility', 'Intuition', 'Sensitivity', 'Adaptability'],
    weaknessesKo: ['우울 경향', '결단력 부족', '과도한 내향성'],
    weaknessesEn: ['Tendency toward melancholy', 'Lack of decisiveness', 'Excessive introversion'],
    adviceKo: '내면의 세계도 중요하지만, 밖으로 나와 세상과 교류하는 시간도 필요합니다.',
    adviceEn: 'Your inner world is important, but you also need time to come out and interact with the world.'
  }
};

export function getFiveElementProfile(score: number): FiveElementProfile | null {
  if (score >= 15 && score <= 29) return fiveElementProfiles.wood;
  if (score >= 30 && score <= 44) return fiveElementProfiles.fire;
  if (score >= 45 && score <= 52) return fiveElementProfiles.earth;
  if (score >= 53 && score <= 60) return fiveElementProfiles.water;
  return null;
}
