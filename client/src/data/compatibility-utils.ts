export interface PersonProfile {
  name: string;
  mbti: string;
  attachment: string;
  energy: string;
  emotion: string;
  trait: string;
}

export interface CompatibilityResult {
  person1: PersonProfile;
  person2: PersonProfile;
  totalScore: number;
  compatibilityType: string;
  mbtiScore: number;
  attachmentScore: number;
  emotionScore: number;
  traitScore: number;
  summary: string;
  mbtiAnalysis: string;
  attachmentAnalysis: string;
  emotionAnalysis: string;
  conflictPoints: string;
  strengths: string;
  cautions: string;
  improvementTips: string[];
}

const MBTI_COMPATIBILITY: Record<string, Record<string, number>> = {
  'ISTJ': { 'ISTJ': 40, 'ISFJ': 38, 'INFJ': 35, 'INTJ': 36, 'ISTP': 32, 'ISFP': 30, 'INFP': 25, 'INTP': 28, 'ESTP': 20, 'ESFP': 18, 'ENFP': 15, 'ENTP': 18, 'ESTJ': 36, 'ESFJ': 34, 'ENFJ': 32, 'ENTJ': 30 },
  'ISFJ': { 'ISTJ': 38, 'ISFJ': 40, 'INFJ': 36, 'INTJ': 34, 'ISTP': 28, 'ISFP': 32, 'INFP': 30, 'INTP': 25, 'ESTP': 16, 'ESFP': 22, 'ENFP': 18, 'ENTP': 15, 'ESTJ': 34, 'ESFJ': 38, 'ENFJ': 35, 'ENTJ': 28 },
  'INFJ': { 'ISTJ': 35, 'ISFJ': 36, 'INFJ': 40, 'INTJ': 38, 'ISTP': 25, 'ISFP': 28, 'INFP': 35, 'INTP': 32, 'ESTP': 15, 'ESFP': 18, 'ENFP': 32, 'ENTP': 30, 'ESTJ': 30, 'ESFJ': 35, 'ENFJ': 38, 'ENTJ': 35 },
  'INTJ': { 'ISTJ': 36, 'ISFJ': 34, 'INFJ': 38, 'INTJ': 40, 'ISTP': 35, 'ISFP': 25, 'INFP': 32, 'INTP': 38, 'ESTP': 22, 'ESFP': 15, 'ENFP': 28, 'ENTP': 35, 'ESTJ': 32, 'ESFJ': 28, 'ENFJ': 30, 'ENTJ': 32 },
  'ISTP': { 'ISTJ': 32, 'ISFJ': 28, 'INFJ': 25, 'INTJ': 35, 'ISTP': 40, 'ISFP': 35, 'INFP': 20, 'INTP': 38, 'ESTP': 36, 'ESFP': 32, 'ENFP': 18, 'ENTP': 34, 'ESTJ': 30, 'ESFJ': 22, 'ENFJ': 18, 'ENTJ': 28 },
  'ISFP': { 'ISTJ': 30, 'ISFJ': 32, 'INFJ': 28, 'INTJ': 25, 'ISTP': 35, 'ISFP': 40, 'INFP': 36, 'INTP': 28, 'ESTP': 32, 'ESFP': 38, 'ENFP': 35, 'ENTP': 25, 'ESTJ': 22, 'ESFJ': 30, 'ENFJ': 28, 'ENTJ': 20 },
  'INFP': { 'ISTJ': 25, 'ISFJ': 30, 'INFJ': 35, 'INTJ': 32, 'ISTP': 20, 'ISFP': 36, 'INFP': 40, 'INTP': 36, 'ESTP': 18, 'ESFP': 35, 'ENFP': 38, 'ENTP': 32, 'ESTJ': 20, 'ESFJ': 28, 'ENFJ': 34, 'ENTJ': 22 },
  'INTP': { 'ISTJ': 28, 'ISFJ': 25, 'INFJ': 32, 'INTJ': 38, 'ISTP': 38, 'ISFP': 28, 'INFP': 36, 'INTP': 40, 'ESTP': 34, 'ESFP': 25, 'ENFP': 30, 'ENTP': 38, 'ESTJ': 25, 'ESFJ': 20, 'ENFJ': 28, 'ENTJ': 35 },
  'ESTP': { 'ISTJ': 20, 'ISFJ': 16, 'INFJ': 15, 'INTJ': 22, 'ISTP': 36, 'ISFP': 32, 'INFP': 18, 'INTP': 34, 'ESTP': 40, 'ESFP': 38, 'ENFP': 32, 'ENTP': 36, 'ESTJ': 28, 'ESFJ': 22, 'ENFJ': 20, 'ENTJ': 30 },
  'ESFP': { 'ISTJ': 18, 'ISFJ': 22, 'INFJ': 18, 'INTJ': 15, 'ISTP': 32, 'ISFP': 38, 'INFP': 35, 'INTP': 25, 'ESTP': 38, 'ESFP': 40, 'ENFP': 40, 'ENTP': 28, 'ESTJ': 20, 'ESFJ': 34, 'ENFJ': 32, 'ENTJ': 18 },
  'ENFP': { 'ISTJ': 15, 'ISFJ': 18, 'INFJ': 32, 'INTJ': 28, 'ISTP': 18, 'ISFP': 35, 'INFP': 38, 'INTP': 30, 'ESTP': 32, 'ESFP': 40, 'ENFP': 40, 'ENTP': 36, 'ESTJ': 18, 'ESFJ': 32, 'ENFJ': 38, 'ENTJ': 25 },
  'ENTP': { 'ISTJ': 18, 'ISFJ': 15, 'INFJ': 30, 'INTJ': 35, 'ISTP': 34, 'ISFP': 25, 'INFP': 32, 'INTP': 38, 'ESTP': 36, 'ESFP': 28, 'ENFP': 36, 'ENTP': 40, 'ESTJ': 25, 'ESFJ': 20, 'ENFJ': 28, 'ENTJ': 38 },
  'ESTJ': { 'ISTJ': 36, 'ISFJ': 34, 'INFJ': 30, 'INTJ': 32, 'ISTP': 30, 'ISFP': 22, 'INFP': 20, 'INTP': 25, 'ESTP': 28, 'ESFP': 20, 'ENFP': 18, 'ENTP': 25, 'ESTJ': 40, 'ESFJ': 38, 'ENFJ': 36, 'ENTJ': 38 },
  'ESFJ': { 'ISTJ': 34, 'ISFJ': 38, 'INFJ': 35, 'INTJ': 28, 'ISTP': 22, 'ISFP': 30, 'INFP': 28, 'INTP': 20, 'ESTP': 22, 'ESFP': 34, 'ENFP': 32, 'ENTP': 20, 'ESTJ': 38, 'ESFJ': 40, 'ENFJ': 38, 'ENTJ': 32 },
  'ENFJ': { 'ISTJ': 32, 'ISFJ': 35, 'INFJ': 38, 'INTJ': 30, 'ISTP': 18, 'ISFP': 28, 'INFP': 34, 'INTP': 28, 'ESTP': 20, 'ESFP': 32, 'ENFP': 38, 'ENTP': 28, 'ESTJ': 36, 'ESFJ': 38, 'ENFJ': 40, 'ENTJ': 36 },
  'ENTJ': { 'ISTJ': 30, 'ISFJ': 28, 'INFJ': 35, 'INTJ': 32, 'ISTP': 28, 'ISFP': 20, 'INFP': 22, 'INTP': 35, 'ESTP': 30, 'ESFP': 18, 'ENFP': 25, 'ENTP': 38, 'ESTJ': 38, 'ESFJ': 32, 'ENFJ': 36, 'ENTJ': 40 },
};

function calculateMBTIScore(mbti1: string, mbti2: string): number {
  return MBTI_COMPATIBILITY[mbti1]?.[mbti2] || 20;
}

function calculateAttachmentScore(att1: string, att2: string): number {
  const scores: Record<string, Record<string, number>> = {
    '안정형': { '안정형': 30, '불안형': 24, '회피형': 18, '혼돈형': 15 },
    '불안형': { '안정형': 24, '불안형': 20, '회피형': 12, '혼돈형': 18 },
    '회피형': { '안정형': 18, '불안형': 12, '회피형': 25, '혼돈형': 14 },
    '혼돈형': { '안정형': 15, '불안형': 18, '회피형': 14, '혼돈형': 22 },
  };
  return scores[att1]?.[att2] || 15;
}

function calculateEmotionScore(emotion1: string, emotion2: string): number {
  const scores: Record<string, Record<string, number>> = {
    '감정형': { '감정형': 20, '사고형': 16 },
    '사고형': { '감정형': 16, '사고형': 18 },
  };
  return scores[emotion1]?.[emotion2] || 14;
}

function calculateTraitScore(trait1: string, trait2: string): number {
  const scores: Record<string, Record<string, number>> = {
    '논리형': { '논리형': 10, '감정형': 8, '직관형': 7, '현실형': 9 },
    '감정형': { '논리형': 8, '감정형': 10, '직관형': 9, '현실형': 7 },
    '직관형': { '논리형': 7, '감정형': 9, '직관형': 10, '현실형': 6 },
    '현실형': { '논리형': 9, '감정형': 7, '직관형': 6, '현실형': 10 },
  };
  return scores[trait1]?.[trait2] || 6;
}

export function calculateCompatibility(person1: PersonProfile, person2: PersonProfile): CompatibilityResult {
  const mbtiScore = calculateMBTIScore(person1.mbti, person2.mbti);
  const attachmentScore = calculateAttachmentScore(person1.attachment, person2.attachment);
  const emotionScore = calculateEmotionScore(person1.emotion, person2.emotion);
  const traitScore = calculateTraitScore(person1.trait, person2.trait);
  
  const totalScore = mbtiScore + attachmentScore + emotionScore + traitScore;
  
  let compatibilityType = '';
  let summary = '';
  
  if (totalScore >= 85) {
    compatibilityType = '환상적 궁합';
    summary = `${person1.name}과 ${person2.name}은 거의 모든 면에서 잘 맞는 관계입니다. 자연스럽고 편안한 상호작용이 특징이며, 함께할 때 서로를 더 좋게 만드는 에너지를 가지고 있습니다.`;
  } else if (totalScore >= 70) {
    compatibilityType = '안정적 궁합';
    summary = `${person1.name}과 ${person2.name}은 주요 가치관이 맞는 관계입니다. 약간의 노력과 이해로 더욱 튼튼한 관계를 만들 수 있으며, 함께 성장할 수 있는 좋은 파트너입니다.`;
  } else if (totalScore >= 50) {
    compatibilityType = '노력형 궁합';
    summary = `${person1.name}과 ${person2.name}은 서로 다른 점이 있지만, 이해와 배려로 극복 가능한 관계입니다. 차이를 인정하고 존중할 때 더욱 의미 있는 관계로 발전할 수 있습니다.`;
  } else {
    compatibilityType = '충돌 가능성 있음';
    summary = `${person1.name}과 ${person2.name}은 서로 다른 성향이 많은 관계입니다. 개방적인 대화와 노력이 많이 필요하지만, 차이를 이해하려는 의지가 있다면 새로운 관점을 배울 기회가 될 수 있습니다.`;
  }

  const mbtiAnalysis = generateMBTIAnalysis(person1, person2);
  const attachmentAnalysis = generateAttachmentAnalysis(person1, person2);
  const emotionAnalysis = generateEmotionAnalysis(person1, person2);
  const conflictPoints = generateConflictPoints(person1, person2);
  const strengths = generateStrengths(person1, person2);
  const cautions = generateCautions(person1, person2);
  const improvementTips = generateImprovementTips(person1, person2);

  return {
    person1,
    person2,
    totalScore,
    compatibilityType,
    mbtiScore,
    attachmentScore,
    emotionScore,
    traitScore,
    summary,
    mbtiAnalysis,
    attachmentAnalysis,
    emotionAnalysis,
    conflictPoints,
    strengths,
    cautions,
    improvementTips,
  };
}

function generateMBTIAnalysis(p1: PersonProfile, p2: PersonProfile): string {
  const sameE = (p1.energy === p2.energy);
  const sameN = (p1.mbti[1] === p2.mbti[1]);
  const sameT = (p1.emotion === p2.emotion);
  const sameJ = (p1.mbti[3] === p2.mbti[3]);

  let analysis = `${p1.name}(${p1.mbti})과 ${p2.name}(${p2.mbti})은 `;
  
  const similarities = [];
  const differences = [];
  
  if (sameE) similarities.push('에너지 방식');
  else differences.push('에너지 충전 방식');
  
  if (sameN) similarities.push('정보 처리 방식');
  else differences.push('세상을 보는 관점');
  
  if (sameT) similarities.push('의사결정 스타일');
  else differences.push('판단 기준');
  
  if (sameJ) similarities.push('생활 방식');
  else differences.push('계획 성향');

  if (similarities.length > 0) {
    analysis += `${similarities.join(', ')}에서 공통점이 있어 자연스럽게 소통합니다. `;
  }
  
  if (differences.length > 0) {
    analysis += `다만 ${differences.join(', ')}에서 차이가 있어 서로를 새롭게 이해할 수 있는 기회가 됩니다.`;
  }
  
  return analysis;
}

function generateAttachmentAnalysis(p1: PersonProfile, p2: PersonProfile): string {
  if (p1.attachment === p2.attachment) {
    return `${p1.name}과 ${p2.name} 모두 ${p1.attachment} 애착 유형입니다. 비슷한 감정 반응 패턴을 가져 서로를 쉽게 이해하고 안심할 수 있습니다.`;
  } else {
    return `${p1.name}의 ${p1.attachment} 애착과 ${p2.name}의 ${p2.attachment} 애착 유형이 만나면, 서로 다른 필요와 반응 방식을 인식하고 배려하는 것이 중요합니다.`;
  }
}

function generateEmotionAnalysis(p1: PersonProfile, p2: PersonProfile): string {
  if (p1.emotion === p2.emotion) {
    return `${p1.name}과 ${p2.name} 모두 ${p1.emotion} 중심으로 판단합니다. 같은 방식으로 감정과 가치를 공유하며 깊이 있는 대화가 가능합니다.`;
  } else {
    return `${p1.name}은 ${p1.emotion}을, ${p2.name}은 ${p2.emotion}을 중시합니다. 이 차이를 인정하면 더 균형 잡힌 결정을 내릴 수 있습니다.`;
  }
}

function generateConflictPoints(p1: PersonProfile, p2: PersonProfile): string {
  const points = [];
  
  if (p1.energy !== p2.energy) {
    points.push('에너지 충전 방식 차이로 인한 시간 사용 갈등');
  }
  if (p1.attachment !== p2.attachment) {
    points.push('필요로 하는 감정 표현과 개인 시간의 차이');
  }
  if (p1.emotion !== p2.emotion) {
    points.push('결정 과정에서의 우선순위 차이');
  }
  
  if (points.length === 0) {
    points.push('주요 충돌 포인트가 적어 대체로 화목합니다.');
  }
  
  return points.join(' / ');
}

function generateStrengths(p1: PersonProfile, p2: PersonProfile): string {
  const strengths = [];
  
  if (p1.attachment === '안정형' || p2.attachment === '안정형') {
    strengths.push('한 명이라도 안정형 애착을 가지면 관계에 안정감을 제공');
  }
  if (p1.energy !== p2.energy) {
    strengths.push('다양한 활동으로 서로의 세계를 확장할 수 있음');
  }
  if (p1.emotion !== p2.emotion) {
    strengths.push('감정과 논리의 균형으로 더 나은 결정 가능');
  }
  
  strengths.push('서로 다른 관점이 성장의 기회가 됨');
  
  return strengths.join(' / ');
}

function generateCautions(p1: PersonProfile, p2: PersonProfile): string {
  const cautions = [];
  
  if (p1.attachment === '회피형' && p2.attachment === '불안형') {
    cautions.push('불안형이 회피형을 추적하는 악순환에 주의');
  }
  if (p1.energy === 'I' && p2.energy === 'E') {
    cautions.push('활동량에 대한 기대 차이를 조율해야 함');
  }
  if (p1.emotion === 'F' && p2.emotion === 'T') {
    cautions.push('감정 표현의 차이가 오해로 이어질 수 있음');
  }
  
  if (cautions.length === 0) {
    cautions.push('큰 주의사항은 없으나 계속된 소통이 필요합니다.');
  }
  
  return cautions.join(' / ');
}

function generateImprovementTips(p1: PersonProfile, p2: PersonProfile): string[] {
  const tips: string[] = [];
  
  tips.push(`주 1회 이상 질 높은 대화 시간 가지기: ${p1.name}과 ${p2.name}의 생각과 감정을 깊이 있게 나누세요.`);
  tips.push(`작은 차이를 존중하기: 서로 다른 성향이 당신을 더 완전하게 만든다고 생각하세요.`);
  tips.push(`상대의 사랑 언어 배우기: 상대가 원하는 방식으로 관심과 사랑을 표현하려 노력하세요.`);
  tips.push(`함께 새로운 것 시도하기: 둘 다 처음인 활동을 함께 하며 새로운 추억을 만드세요.`);
  tips.push(`갈등 시 타이밍 맞추기: 화난 순간이 아닌 차분한 시간에 대화하세요.`);
  
  if (p1.attachment !== p2.attachment) {
    tips.push(`애착 유형의 차이 이해하기: 상대의 필요가 결핍이 아니라 성향임을 인정하세요.`);
  }
  
  if (p1.emotion !== p2.emotion) {
    tips.push(`양쪽 관점 모두 소중히 여기기: 감정적 직관과 논리적 분석이 모두 필요합니다.`);
  }
  
  return tips;
}
