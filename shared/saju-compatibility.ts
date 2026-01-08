import { z } from "zod";

export type Element = '목' | '화' | '토' | '금' | '수';
export type Gender = 'male' | 'female';

export const genderSchema = z.enum(['male', 'female']);
export const calendarTypeSchema = z.enum(['solar', 'lunar']);

export const personInputSchema = z.object({
  name: z.string().min(1).max(20),
  gender: genderSchema,
  birthYear: z.number().int().min(1900).max(2100),
  birthMonth: z.number().int().min(1).max(12),
  birthDay: z.number().int().min(1).max(31),
  birthHour: z.number().int().min(0).max(23).optional(),
  calendarType: calendarTypeSchema.default('solar'),
});

export const compatibilityInputSchema = z.object({
  personA: personInputSchema,
  personB: personInputSchema,
});

export type PersonInput = z.infer<typeof personInputSchema>;
export type CompatibilityInput = z.infer<typeof compatibilityInputSchema>;

export interface ElementDistribution {
  목: number;
  화: number;
  토: number;
  금: number;
  수: number;
}

export interface CompatibilityResult {
  id: string;
  personA: PersonInput;
  personB: PersonInput;
  score: number;
  grade: '최고' | '좋음' | '보통' | '주의';
  summary: string;
  scoreBreakdown: {
    generating: { score: number; description: string };
    personality: { score: number; description: string };
    communication: { score: number; description: string };
    stability: { score: number; description: string };
  };
  elementRelationAnalysis: string;
  situationExamples: {
    conflict: string;
    decision: string;
    recovery: string;
  };
  bestRelationshipType: '연인' | '부부' | '동업' | '친구';
  elementDistributionA: ElementDistribution;
  elementDistributionB: ElementDistribution;
  goodPoints: string[];
  cautionPoints: string[];
  communicationTips: string[];
  detailedAnalysis: string[];
  createdAt: string;
}

const HEAVENLY_STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const EARTHLY_BRANCHES = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

const STEM_ELEMENTS: Record<string, Element> = {
  '갑': '목', '을': '목',
  '병': '화', '정': '화',
  '무': '토', '기': '토',
  '경': '금', '신': '금',
  '임': '수', '계': '수',
};

const BRANCH_ELEMENTS: Record<string, Element> = {
  '자': '수', '축': '토', '인': '목', '묘': '목',
  '진': '토', '사': '화', '오': '화', '미': '토',
  '신': '금', '유': '금', '술': '토', '해': '수',
};

const MONTH_BRANCHES = ['축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해', '자'];
const HOUR_BRANCHES = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

function getYearPillar(year: number): { stem: string; branch: string } {
  const stemIndex = (year - 4) % 10;
  const branchIndex = (year - 4) % 12;
  return {
    stem: HEAVENLY_STEMS[stemIndex >= 0 ? stemIndex : stemIndex + 10],
    branch: EARTHLY_BRANCHES[branchIndex >= 0 ? branchIndex : branchIndex + 12],
  };
}

function getMonthBranch(month: number): string {
  return MONTH_BRANCHES[(month - 1) % 12];
}

function getDayPillar(year: number, month: number, day: number): { stem: string; branch: string } {
  const baseDate = new Date(1900, 0, 31);
  const targetDate = new Date(year, month - 1, day);
  const daysDiff = Math.floor((targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));
  const stemIndex = daysDiff % 10;
  const branchIndex = daysDiff % 12;
  return {
    stem: HEAVENLY_STEMS[stemIndex >= 0 ? stemIndex : stemIndex + 10],
    branch: EARTHLY_BRANCHES[branchIndex >= 0 ? branchIndex : branchIndex + 12],
  };
}

function getHourBranch(hour: number): string {
  const branchIndex = Math.floor((hour + 1) / 2) % 12;
  return HOUR_BRANCHES[branchIndex];
}

export function calculateElementDistribution(person: PersonInput): ElementDistribution {
  const distribution: ElementDistribution = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  
  // MVP Implementation Note:
  // Currently treats all dates as solar calendar for simplicity.
  // Phase 2 will add proper lunar-to-solar conversion using korean-lunar-calendar package
  // and 절기-based month branch calculations for authentic 사주 analysis.
  
  const yearPillar = getYearPillar(person.birthYear);
  distribution[STEM_ELEMENTS[yearPillar.stem]] += 2;
  distribution[BRANCH_ELEMENTS[yearPillar.branch]] += 2;
  
  const monthBranch = getMonthBranch(person.birthMonth);
  distribution[BRANCH_ELEMENTS[monthBranch]] += 1.5;
  
  const dayPillar = getDayPillar(person.birthYear, person.birthMonth, person.birthDay);
  distribution[STEM_ELEMENTS[dayPillar.stem]] += 2;
  distribution[BRANCH_ELEMENTS[dayPillar.branch]] += 2;
  
  if (person.birthHour !== undefined) {
    const hourBranch = getHourBranch(person.birthHour);
    distribution[BRANCH_ELEMENTS[hourBranch]] += 1.5;
  }
  
  return distribution;
}

function getDominantElement(dist: ElementDistribution): Element {
  const elements: Element[] = ['목', '화', '토', '금', '수'];
  return elements.reduce((max, el) => dist[el] > dist[max] ? el : max, '목');
}

const ELEMENT_GENERATING: Record<Element, Element> = {
  '목': '화', '화': '토', '토': '금', '금': '수', '수': '목'
};

const ELEMENT_CONTROLLING: Record<Element, Element> = {
  '목': '토', '화': '금', '토': '수', '금': '목', '수': '화'
};

function isGenerating(a: Element, b: Element): boolean {
  return ELEMENT_GENERATING[a] === b || ELEMENT_GENERATING[b] === a;
}

function isControlling(a: Element, b: Element): boolean {
  return ELEMENT_CONTROLLING[a] === b || ELEMENT_CONTROLLING[b] === a;
}

export function calculateCompatibilityScore(
  distA: ElementDistribution, 
  distB: ElementDistribution
): number {
  let score = 50;
  const elements: Element[] = ['목', '화', '토', '금', '수'];
  
  const dominantA = getDominantElement(distA);
  const dominantB = getDominantElement(distB);
  
  if (dominantA === dominantB) {
    score += 15;
  } else if (isGenerating(dominantA, dominantB)) {
    score += 25;
  } else if (isControlling(dominantA, dominantB)) {
    score -= 10;
  }
  
  for (const el of elements) {
    const diff = Math.abs(distA[el] - distB[el]);
    if (diff <= 2) {
      score += 3;
    } else if (diff >= 5) {
      score -= 2;
    }
  }
  
  const totalA = Object.values(distA).reduce((a, b) => a + b, 0);
  const totalB = Object.values(distB).reduce((a, b) => a + b, 0);
  
  for (const el of elements) {
    const ratioA = distA[el] / totalA;
    const ratioB = distB[el] / totalB;
    
    if (ratioA > 0.3 && ratioB > 0.3) {
      if (isGenerating(el, getDominantElement(distB))) {
        score += 5;
      }
    }
  }
  
  return Math.max(0, Math.min(100, Math.round(score)));
}

function getGrade(score: number): '최고' | '좋음' | '보통' | '주의' {
  if (score >= 85) return '최고';
  if (score >= 70) return '좋음';
  if (score >= 50) return '보통';
  return '주의';
}

const ELEMENT_NAMES: Record<Element, string> = {
  '목': '나무(목)', '화': '불(화)', '토': '흙(토)', '금': '쇠(금)', '수': '물(수)'
};

const ELEMENT_TRAITS: Record<Element, { positive: string[]; challenge: string[] }> = {
  '목': {
    positive: ['성장과 발전을 함께 추구', '창의적인 아이디어 교류', '서로의 꿈을 응원'],
    challenge: ['고집이 강해 충돌 가능', '변화에 대한 의견 차이', '독립성으로 인한 거리감']
  },
  '화': {
    positive: ['열정적인 관계', '활발한 소통', '서로에게 에너지를 줌'],
    challenge: ['감정 기복이 클 수 있음', '성급한 결정', '냉정함이 부족할 수 있음']
  },
  '토': {
    positive: ['안정적이고 신뢰있는 관계', '현실적인 계획 수립', '서로를 든든히 지지'],
    challenge: ['변화를 두려워할 수 있음', '고정관념에 빠지기 쉬움', '모험심 부족']
  },
  '금': {
    positive: ['원칙과 약속을 중시', '명확한 의사소통', '서로의 가치관 존중'],
    challenge: ['융통성 부족', '비판적일 수 있음', '감정 표현이 서툴 수 있음']
  },
  '수': {
    positive: ['지혜로운 조언 교환', '깊은 정서적 교감', '직관적인 이해'],
    challenge: ['우유부단할 수 있음', '걱정이 많음', '현실 도피 경향']
  }
};

function generateGoodPoints(distA: ElementDistribution, distB: ElementDistribution, personA: PersonInput, personB: PersonInput): string[] {
  const points: string[] = [];
  const dominantA = getDominantElement(distA);
  const dominantB = getDominantElement(distB);
  
  if (isGenerating(dominantA, dominantB)) {
    points.push(`${personA.name}님의 ${ELEMENT_NAMES[dominantA]} 기운이 ${personB.name}님의 ${ELEMENT_NAMES[dominantB]} 기운과 상생 관계로, 서로에게 긍정적인 에너지를 줍니다.`);
  }
  
  if (dominantA === dominantB) {
    points.push(`두 분 모두 ${ELEMENT_NAMES[dominantA]} 기운이 강해 서로를 깊이 이해할 수 있습니다.`);
  }
  
  const traitA = ELEMENT_TRAITS[dominantA].positive[0];
  const traitB = ELEMENT_TRAITS[dominantB].positive[1];
  points.push(`${personA.name}님은 ${traitA}하고, ${personB.name}님은 ${traitB}하는 조합입니다.`);
  
  if (points.length < 3) {
    points.push('서로 다른 관점을 통해 균형 잡힌 결정을 내릴 수 있습니다.');
  }
  
  return points.slice(0, 3);
}

function generateCautionPoints(distA: ElementDistribution, distB: ElementDistribution, personA: PersonInput, personB: PersonInput): string[] {
  const points: string[] = [];
  const dominantA = getDominantElement(distA);
  const dominantB = getDominantElement(distB);
  
  if (isControlling(dominantA, dominantB)) {
    points.push(`${ELEMENT_NAMES[dominantA]}와 ${ELEMENT_NAMES[dominantB]}는 상극 관계로, 의견 충돌 시 감정 조절이 필요합니다.`);
  }
  
  const challengeA = ELEMENT_TRAITS[dominantA].challenge[0];
  const challengeB = ELEMENT_TRAITS[dominantB].challenge[0];
  
  points.push(`${personA.name}님은 ${challengeA}는 경향이 있으니 주의가 필요합니다.`);
  points.push(`${personB.name}님은 ${challengeB}는 경향이 있으니 이해가 필요합니다.`);
  
  return points.slice(0, 3);
}

function generateCommunicationTips(distA: ElementDistribution, distB: ElementDistribution): string[] {
  const dominantA = getDominantElement(distA);
  const dominantB = getDominantElement(distB);
  
  const tips: string[] = [];
  
  const elementTips: Record<Element, string> = {
    '목': '성장과 미래에 대한 이야기로 공감대를 형성하세요.',
    '화': '감정을 솔직하게 표현하되, 상대방의 감정도 존중하세요.',
    '토': '구체적인 계획과 실용적인 제안으로 대화하세요.',
    '금': '논리적이고 명확한 의사소통을 하되, 융통성을 가지세요.',
    '수': '깊은 대화와 경청으로 서로를 이해하세요.'
  };
  
  tips.push(elementTips[dominantA]);
  tips.push(elementTips[dominantB]);
  
  if (isControlling(dominantA, dominantB)) {
    tips.push('의견 충돌 시 잠시 시간을 두고 대화를 재개하세요.');
  } else if (isGenerating(dominantA, dominantB)) {
    tips.push('서로의 장점을 칭찬하고 격려하는 습관을 가지세요.');
  } else {
    tips.push('정기적으로 서로의 생각과 감정을 나누는 시간을 가지세요.');
  }
  
  return tips.slice(0, 3);
}

function generateSummary(score: number, grade: string, dominantA: Element, dominantB: Element, personA: PersonInput, personB: PersonInput): string {
  const gradeMessages: Record<string, string> = {
    '최고': `${personA.name}님과 ${personB.name}님은 천생연분! ${ELEMENT_NAMES[dominantA]}와 ${ELEMENT_NAMES[dominantB]}의 조화가 빛나는 최고의 궁합입니다.`,
    '좋음': `${personA.name}님과 ${personB.name}님은 서로를 성장시키는 좋은 인연입니다. ${ELEMENT_NAMES[dominantA]}와 ${ELEMENT_NAMES[dominantB]}가 조화를 이룹니다.`,
    '보통': `${personA.name}님과 ${personB.name}님은 서로 노력하면 좋은 관계를 만들 수 있는 인연입니다.`,
    '주의': `${personA.name}님과 ${personB.name}님은 서로 이해하고 배려하는 노력이 특히 필요한 인연입니다.`
  };
  
  return gradeMessages[grade];
}

function generateDetailedAnalysis(distA: ElementDistribution, distB: ElementDistribution, personA: PersonInput, personB: PersonInput): string[] {
  const analysis: string[] = [];
  const dominantA = getDominantElement(distA);
  const dominantB = getDominantElement(distB);
  
  analysis.push(`${personA.name}님은 ${ELEMENT_NAMES[dominantA]} 기운이 가장 강하며, ${ELEMENT_TRAITS[dominantA].positive[0]}하는 성향을 가지고 있습니다.`);
  analysis.push(`${personB.name}님은 ${ELEMENT_NAMES[dominantB]} 기운이 가장 강하며, ${ELEMENT_TRAITS[dominantB].positive[0]}하는 성향을 가지고 있습니다.`);
  
  if (isGenerating(dominantA, dominantB)) {
    analysis.push(`두 분의 오행은 상생 관계로, 한 사람의 기운이 다른 사람의 기운을 북돋아주는 관계입니다.`);
  } else if (isControlling(dominantA, dominantB)) {
    analysis.push(`두 분의 오행은 상극 관계로, 서로의 기운이 부딪힐 수 있으니 이해와 양보가 필요합니다.`);
  } else if (dominantA === dominantB) {
    analysis.push(`두 분은 같은 오행 기운을 가져 서로를 깊이 이해하지만, 비슷한 단점도 공유할 수 있습니다.`);
  } else {
    analysis.push(`두 분의 오행은 직접적인 상생/상극 관계는 아니지만, 서로 다른 관점으로 균형을 이룰 수 있습니다.`);
  }
  
  return analysis;
}

function generateElementRelationAnalysis(distA: ElementDistribution, distB: ElementDistribution): string {
  const dominantA = getDominantElement(distA);
  const dominantB = getDominantElement(distB);
  
  if (dominantA === dominantB) {
    return `${ELEMENT_NAMES[dominantA]} 기운이 강한 두 사람은 서로의 가치관을 깊이 이해하는 경향이 있지만, 주도권을 두고 미묘한 신경전이 발생할 가능성이 있습니다.`;
  }
  
  if (isGenerating(dominantA, dominantB)) {
    return `${ELEMENT_NAMES[dominantA]}와 ${ELEMENT_NAMES[dominantB]}는 서로를 북돋아주는 상생의 관계에 있습니다. 한 사람의 추진력이 다른 사람의 창의성을 일깨워주며 함께 성장해 나가는 모습이 나타나기 쉽습니다.`;
  }
  
  if (isControlling(dominantA, dominantB)) {
    return `${ELEMENT_NAMES[dominantA]}와 ${ELEMENT_NAMES[dominantB]}는 서로를 견제하며 긴장감을 유지하는 관계가 될 수 있습니다. 적절한 자극은 발전의 계기가 되지만, 일방적인 구속으로 느껴지지 않도록 배려가 필요할 것으로 보입니다.`;
  }
  
  return `두 사람의 오행은 서로 다른 개성을 가지고 있어 상호 보완적인 관계를 형성할 가능성이 큽니다. 서로의 다름을 인정할 때 더욱 견고한 신뢰가 쌓이는 경향이 있습니다.`;
}

function generateSituationExamples(score: number, dominantA: Element, dominantB: Element): { conflict: string; decision: string; recovery: string } {
  const isHigh = score >= 80;
  
  return {
    conflict: isHigh 
      ? "다툼이 생겨도 근본적인 신뢰를 바탕으로 대화를 통해 해결책을 찾으려는 경향이 있습니다."
      : "의견 차이가 생길 때 각자의 고집을 꺾지 않아 냉전 상태가 길어질 가능성이 존재합니다.",
    decision: dominantA === '토' || dominantA === '금'
      ? "중요한 결정 시에는 현실적인 감각이 뛰어난 분이 주도권을 잡고 진행할 가능성이 큽니다."
      : "함께 충분히 상의한 후에 결정을 내리지만, 때로는 결단력이 부족해 실행이 늦어지는 경향이 있습니다.",
    recovery: isGenerating(dominantA, dominantB)
      ? "상대방의 작은 배려나 따뜻한 말 한마디에 마음이 쉽게 풀리며 금방 화해하는 모습을 보이기 쉽습니다."
      : "감정이 상했을 때는 각자 생각할 시간을 가진 뒤 조심스럽게 다가가는 것이 관계 회복에 도움이 될 가능성이 큽니다."
  };
}

export function calculateCompatibility(input: CompatibilityInput): Omit<CompatibilityResult, 'id' | 'createdAt'> {
  const distA = calculateElementDistribution(input.personA);
  const distB = calculateElementDistribution(input.personB);
  
  const score = calculateCompatibilityScore(distA, distB);
  const grade = getGrade(score);
  
  const dominantA = getDominantElement(distA);
  const dominantB = getDominantElement(distB);

  const scoreBreakdown = {
    generating: { 
      score: Math.min(100, Math.max(40, score + 5)), 
      description: "오행의 순환이 조화로워 에너지가 잘 흐르는 편입니다." 
    },
    personality: { 
      score: Math.min(100, Math.max(30, score - 10)), 
      description: "서로의 다름을 인정하며 맞춰가는 과정이 필요해 보입니다." 
    },
    communication: { 
      score: Math.min(100, Math.max(50, score + 2)), 
      description: "정서적인 공감대가 잘 형성되어 대화가 잘 통하는 경향이 있습니다." 
    },
    stability: { 
      score: Math.min(100, Math.max(45, score - 5)), 
      description: "신뢰를 쌓아가는 시간이 관계를 더욱 단단하게 만들 가능성이 큽니다." 
    }
  };

  const bestRelationshipType: '연인' | '부부' | '동업' | '친구' = 
    score >= 85 ? '부부' : score >= 70 ? '연인' : score >= 50 ? '친구' : '동업';
  
  return {
    personA: input.personA,
    personB: input.personB,
    score,
    grade,
    summary: generateSummary(score, grade, dominantA, dominantB, input.personA, input.personB),
    scoreBreakdown,
    elementRelationAnalysis: generateElementRelationAnalysis(distA, distB),
    situationExamples: generateSituationExamples(score, dominantA, dominantB),
    bestRelationshipType,
    elementDistributionA: distA,
    elementDistributionB: distB,
    goodPoints: generateGoodPoints(distA, distB, input.personA, input.personB),
    cautionPoints: generateCautionPoints(distA, distB, input.personA, input.personB),
    communicationTips: generateCommunicationTips(distA, distB),
    detailedAnalysis: generateDetailedAnalysis(distA, distB, input.personA, input.personB),
  };
}
