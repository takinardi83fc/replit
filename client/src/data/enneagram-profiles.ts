export interface EnneagramProfile {
  type: number;
  title: string;
  description: string;
  characteristics: string;
  strengths: string[];
  weaknesses: string[];
  growthPath: string;
}

export const enneagramProfiles: Record<number, EnneagramProfile> = {
  1: {
    type: 1,
    title: '개혁가형(The Reformer)',
    description: '원칙과 정의를 추구하는 성향으로, 올바른 것을 지향합니다.',
    characteristics: '도덕적, 책임감 있음, 자기비판적, 완벽주의자',
    strengths: ['강한 윤리의식', '높은 책임감', '조직적 능력', '신뢰성'],
    weaknesses: ['지나친 비판적', '경직된 사고', '분노 억압', '불안감'],
    growthPath: '유연성을 기르고 자신에게도 자비로워지기'
  },
  2: {
    type: 2,
    title: '돕는 사람형(The Helper)',
    description: '다른 사람을 돕고 사랑받기를 원하는 따뜻한 성향입니다.',
    characteristics: '공감적, 배려심 깊음, 감정 표현 풍부, 친절함',
    strengths: ['높은 공감능력', '따뜻함', '대인관계 능력', '헌신성'],
    weaknesses: ['조건부 사랑', '감정 의존성', '경계 부족', '조종적 경향'],
    growthPath: '자신을 돌보고 무조건적 사랑 실천하기'
  },
  3: {
    type: 3,
    title: '성취자형(The Achiever)',
    description: '성공과 인정을 추구하는 야망 있는 성향입니다.',
    characteristics: '목표 지향적, 효율적, 적응능력 뛰어남, 경쟁심 강함',
    strengths: ['높은 동기부여', '성취도', '리더십', '자신감'],
    weaknesses: ['결과 중심적', '감정 무시', '자기기만', '피로'],
    growthPath: '진정성을 추구하고 속도를 늦추기'
  },
  4: {
    type: 4,
    title: '개성형(The Individualist)',
    description: '감정적 깊이와 자신의 진정한 자아를 추구합니다.',
    characteristics: '창의적, 감정 풍부, 자아 탐색, 감수성 높음',
    strengths: ['창의성', '감정 이해', '진정성', '개성'],
    weaknesses: ['감정 중독', '우울 경향', '고립', '자기 몰입'],
    growthPath: '감정에서 벗어나 행동하고 연결 추구하기'
  },
  5: {
    type: 5,
    title: '조사자형(The Investigator)',
    description: '이해와 지식을 추구하는 분석적인 성향입니다.',
    characteristics: '지적, 호기심 많음, 객관적, 관찰력 뛰어남',
    strengths: ['높은 지적능력', '분석력', '객관성', '독립성'],
    weaknesses: ['감정 회피', '사회적 고립', '연결 부족', '과다 분석'],
    growthPath: '감정을 이해하고 관계에 참여하기'
  },
  6: {
    type: 6,
    title: '충성가형(The Loyalist)',
    description: '안전과 신뢰를 추구하는 책임감 있는 성향입니다.',
    characteristics: '신뢰할 수 있음, 충성심 강함, 불안감 있음, 신중함',
    strengths: ['충성심', '신뢰성', '책임감', '헌신'],
    weaknesses: ['과도한 불안감', '의심', '우유부단함', '권위 의존성'],
    growthPath: '신뢰를 구축하고 불안을 극복하기'
  },
  7: {
    type: 7,
    title: '열정가형(The Enthusiast)',
    description: '즐거움과 다양한 경험을 추구하는 낙천적 성향입니다.',
    characteristics: '낙천적, 활발함, 호기심 많음, 즐거움 추구',
    strengths: ['긍정성', '활력', '유연성', '즐거움'],
    weaknesses: ['깊이 부족', '산만함', '회피 경향', '충동성'],
    growthPath: '깊이를 추구하고 현재에 집중하기'
  },
  8: {
    type: 8,
    title: '지도자형(The Challenger)',
    description: '통제와 정의를 추구하는 강한 의지의 성향입니다.',
    characteristics: '주도적, 강함, 직설적, 독립적',
    strengths: ['결단력', '리더십', '강함', '정직성'],
    weaknesses: ['공격성', '통제욕', '감정 억압', '신뢰 부족'],
    growthPath: '부드러움을 배우고 취약성을 수용하기'
  },
  9: {
    type: 9,
    title: '중재자형(The Peacemaker)',
    description: '평화와 조화를 추구하는 온화한 성향입니다.',
    characteristics: '차분함, 수용적, 조화 추구, 순응적',
    strengths: ['조화 능력', '공정성', '온화함', '수용성'],
    weaknesses: ['자기주장 부족', '수동성', '게으름', '자기 무시'],
    growthPath: '자신의 의견을 표현하고 행동하기'
  }
};

export function getEnneagramProfile(votes: Record<number, number>): EnneagramProfile | null {
  let maxType = 1;
  let maxVotes = votes[1] || 0;

  for (let i = 2; i <= 9; i++) {
    if ((votes[i] || 0) > maxVotes) {
      maxVotes = votes[i] || 0;
      maxType = i;
    }
  }

  return enneagramProfiles[maxType] || null;
}
