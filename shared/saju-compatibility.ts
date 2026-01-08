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
  marriageCompatibility: {
    score: number;
    analysis: string;
    pros: string[];
    cons: string[];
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

const ELEMENT_DESCRIPTIONS: Record<Element, { 
  traits: string[]; 
  strengths: string[]; 
  weaknesses: string[]; 
  advice: string[];
}> = {
  '목': {
    traits: ['성장을 추구하고 미래 지향적인'],
    strengths: ['새로운 도전을 즐기며 서로의 성장을 응원하는'],
    weaknesses: ['자존심이 강해 주도권 다툼이 생길 수 있는'],
    advice: ['상대방의 속도에 맞춰주는 배려가 필요한']
  },
  '화': {
    traits: ['열정적이고 솔직한 표현을 즐기는'],
    strengths: ['활발한 소통으로 관계에 활력을 불어넣는'],
    weaknesses: ['감정의 기복이 커서 순간적인 충돌이 잦을 수 있는'],
    advice: ['말을 내뱉기 전 한 번 더 생각하는 여유가 필요한']
  },
  '토': {
    traits: ['안정적이고 포용력이 넓은'],
    strengths: ['현실적인 계획을 함께 세우며 신뢰를 쌓아가는'],
    weaknesses: ['변화를 두려워하고 보수적인 태도로 답답함을 줄 수 있는'],
    advice: ['가끔은 과감한 변화와 새로운 시도를 즐겨야 하는']
  },
  '금': {
    traits: ['원칙을 중시하고 결단력이 있는'],
    strengths: ['명확한 가치관을 공유하며 서로의 선을 존중하는'],
    weaknesses: ['지나치게 논리적이라 정서적 공감이 부족할 수 있는'],
    advice: ['옳고 그름보다 감정을 먼저 보듬어주는 노력이 필요한']
  },
  '수': {
    traits: ['유연하고 지혜로운 통찰력을 가진'],
    strengths: ['깊은 정서적 교감을 통해 서로를 치유하는'],
    weaknesses: ['걱정이 많고 우유부단하여 실행력이 떨어질 수 있는'],
    advice: ['현실적인 문제를 회피하지 않고 직면하는 용기가 필요한']
  }
};

function generateEnhancedPoints(distA: ElementDistribution, distB: ElementDistribution, personA: PersonInput, personB: PersonInput) {
  const dominantA = getDominantElement(distA);
  const dominantB = getDominantElement(distB);
  const sameElement = dominantA === dominantB;

  const goodPoints: string[] = [];
  const cautionPoints: string[] = [];
  const communicationTips: string[] = [];
  const detailedAnalysis: string[] = [];

  // 1. 상세 분석 (강점 -> 이유 -> 현실적 주의점 구조)
  if (sameElement) {
    detailedAnalysis.push(`두 분 모두 ${ELEMENT_DESCRIPTIONS[dominantA].traits[0]} 성향을 공유하고 있습니다. 같은 가치관을 가졌기에 서로를 깊이 이해하는 강점이 있지만, 때로는 비슷한 단점까지 증폭되어 주도권 경쟁이 일어날 가능성이 있습니다.`);
  } else {
    detailedAnalysis.push(`${personA.name}님의 ${ELEMENT_DESCRIPTIONS[dominantA].traits[0]} 면모와 ${personB.name}님의 ${ELEMENT_DESCRIPTIONS[dominantB].traits[0]} 면모가 만난 조합입니다. 서로 다른 매력에 끌려 활력을 얻는 경향이 있으나, 소통 방식의 차이로 인한 오해가 생기지 않도록 현실적인 조율이 필요할 것으로 보입니다.`);
  }

  // 2. 잘 맞는 점
  if (sameElement) {
    goodPoints.push(`두 분은 ${ELEMENT_DESCRIPTIONS[dominantA].strengths[0]} 부분에서 완벽한 호흡을 보여주는 경향이 있습니다.`);
  } else {
    goodPoints.push(`${personA.name}님의 추진력과 ${personB.name}님의 포용력이 조화를 이루어 긍정적인 시너지를 내는 경향이 있습니다.`);
  }
  
  if (isGenerating(dominantA, dominantB)) {
    goodPoints.push(`한 사람의 에너지가 상대방의 부족한 부분을 채워주는 상생의 흐름이 강하게 나타나는 관계입니다.`);
  }
  goodPoints.push('서로의 독립적인 공간과 시간을 존중하며 안정적인 거리를 유지하는 지혜를 발휘하기 쉽습니다.');

  // 3. 주의할 점
  if (sameElement) {
    cautionPoints.push(`두 분 모두 ${ELEMENT_DESCRIPTIONS[dominantA].weaknesses[0]} 경향이 있어 다툼 시 해결이 늦어질 수 있습니다.`);
  } else {
    cautionPoints.push(`${personA.name}님의 성급함과 ${personB.name}님의 신중함이 부딪혀 의사결정 과정에서 피로감이 생길 가능성이 있습니다.`);
  }
  cautionPoints.push('사소한 서운함이 쌓여 큰 오해로 번지지 않도록 즉각적인 감정 해소가 필요한 구조입니다.');

  // 4. 커뮤니케이션 팁
  if (sameElement) {
    communicationTips.push(`두 분은 ${ELEMENT_DESCRIPTIONS[dominantA].advice[0]} 태도가 관계의 핵심이 되는 경향이 있습니다.`);
  } else {
    communicationTips.push(`${personA.name}님은 조금 더 경청하고, ${personB.name}님은 조금 더 솔직하게 표현하는 연습이 도움이 될 가능성이 큽니다.`);
  }
  communicationTips.push('결과보다는 과정을 공유하며 정서적 유대감을 높이는 대화법을 추천하는 편입니다.');

  return {
    goodPoints: Array.from(new Set(goodPoints)).slice(0, 3),
    cautionPoints: Array.from(new Set(cautionPoints)).slice(0, 3),
    communicationTips: Array.from(new Set(communicationTips)).slice(0, 3),
    detailedAnalysis: Array.from(new Set(detailedAnalysis))
  };
}

function generateSummary(score: number, grade: string, dominantA: Element, dominantB: Element, personA: PersonInput, personB: PersonInput): string {
  const gradeMessages: Record<string, string> = {
    '최고': `${personA.name}님과 ${personB.name}님은 천생연분입니다. ${ELEMENT_NAMES[dominantA]}와 ${ELEMENT_NAMES[dominantB]}의 조화가 빛나는 최고의 궁합으로 보이는 경향이 있습니다.`,
    '좋음': `${personA.name}님과 ${personB.name}님은 서로를 성장시키는 좋은 인연입니다. ${ELEMENT_NAMES[dominantA]}와 ${ELEMENT_NAMES[dominantB]}가 조화를 이룰 가능성이 큽니다.`,
    '보통': `${personA.name}님과 ${personB.name}님은 서로 노력하면 좋은 관계를 만들 수 있는 인연입니다.`,
    '주의': `${personA.name}님과 ${personB.name}님은 서로 이해하고 배려하는 노력이 특히 필요한 인연으로 해석됩니다.`
  };
  
  return gradeMessages[grade];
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

function generateMarriageCompatibility(score: number, dominantA: Element, dominantB: Element): { score: number; analysis: string; pros: string[]; cons: string[] } {
  const marriageScore = Math.min(100, Math.max(0, score + (isGenerating(dominantA, dominantB) ? 10 : dominantA === dominantB ? 5 : -5)));
  
  const analysis = marriageScore >= 85 
    ? "두 분은 결혼을 통해 서로의 부족한 기운을 완벽히 보완하며 안정적인 가정을 꾸릴 가능성이 매우 큽니다. 시간이 흐를수록 신뢰가 깊어지는 천생연분의 인연입니다."
    : marriageScore >= 70
    ? "현실적인 문제들을 현명하게 조율해 나간다면 결혼 생활에서 큰 안정을 찾을 수 있는 조합입니다. 서로의 꿈을 응원하는 든든한 동반자가 될 경향이 있습니다."
    : marriageScore >= 50
    ? "생활 방식의 차이를 인정하고 충분한 대화를 통해 맞춰가는 과정이 필요합니다. 서로의 다름을 존중할 때 비로소 화목한 가정이 만들어질 가능성이 큽니다."
    : "결혼 생활에서 가치관의 차이로 인해 인내심이 필요할 수 있는 구조입니다. 각자의 독립적인 영역을 존중하며 천천히 신뢰를 쌓아가는 노력이 중요해 보입니다.";

  return {
    score: marriageScore,
    analysis,
    pros: [
      isGenerating(dominantA, dominantB) ? "서로의 기운을 북돋아주는 상생의 결합" : "서로 다른 관점으로 균형 있는 가정 운영",
      marriageScore >= 70 ? "어려움이 닥쳐도 함께 이겨내는 결속력" : "현실적인 문제를 함께 해결해 나가는 의지"
    ],
    cons: [
      isControlling(dominantA, dominantB) ? "주도권 다툼으로 인한 감정 소모 주의" : "사소한 생활 습관 차이로 인한 갈등 가능성",
      marriageScore < 70 ? "가족 관계 등 외부 요인에 의한 스트레스 관리 필요" : "익숙함에서 오는 무관심 경계"
    ]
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
  
  const enhancedContent = generateEnhancedPoints(distA, distB, input.personA, input.personB);

  return {
    personA: input.personA,
    personB: input.personB,
    score,
    grade,
    summary: generateSummary(score, grade, dominantA, dominantB, input.personA, input.personB),
    scoreBreakdown,
    elementRelationAnalysis: generateElementRelationAnalysis(distA, distB),
    situationExamples: generateSituationExamples(score, dominantA, dominantB),
    marriageCompatibility: generateMarriageCompatibility(score, dominantA, dominantB),
    bestRelationshipType,
    elementDistributionA: distA,
    elementDistributionB: distB,
    ...enhancedContent
  };
}
