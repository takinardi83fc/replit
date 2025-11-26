export interface MBTIResult {
  type: string;
  name: string;
  description: string;
  characteristics: string[];
  strengths: string[];
  weaknesses: string[];
}

export const mbtiResults: Record<string, MBTIResult> = {
  ISTJ: {
    type: 'ISTJ',
    name: '청렴결백한 논리주의자',
    description: '사실에 근거하여 일을 철저하게 수행하는 책임감 있는 완벽주의자입니다.',
    characteristics: [
      '체계적이고 조직적인 성향',
      '규칙과 전통을 중시함',
      '신뢰할 수 있고 책임감이 강함',
      '세부사항에 주의를 기울임'
    ],
    strengths: ['정직함', '책임감', '실용성', '침착함'],
    weaknesses: ['융통성 부족', '감정 표현 어려움', '새로운 방식 거부']
  },
  ISFJ: {
    type: 'ISFJ',
    name: '용감한 수호자',
    description: '따뜻하고 헌신적이며 다른 사람을 돕는 것을 좋아하는 성격입니다.',
    characteristics: [
      '타인의 감정에 민감함',
      '헌신적이고 충실함',
      '세심하고 배려심이 깊음',
      '전통과 질서를 중시함'
    ],
    strengths: ['친절함', '신뢰성', '세심함', '인내심'],
    weaknesses: ['자기주장 약함', '변화 적응 어려움', '과도한 책임감']
  },
  INFJ: {
    type: 'INFJ',
    name: '선의의 옹호자',
    description: '이상주의적이고 원칙을 중시하며 타인을 돕고자 하는 성격입니다.',
    characteristics: [
      '깊은 통찰력을 가짐',
      '이상적이고 도덕적임',
      '창의적이고 독립적임',
      '타인의 성장을 도움'
    ],
    strengths: ['통찰력', '창의성', '헌신', '이상주의'],
    weaknesses: ['완벽주의', '번아웃', '비현실적 기대']
  },
  INTJ: {
    type: 'INTJ',
    name: '용의주도한 전략가',
    description: '독립적이고 전략적 사고를 하며 목표 달성을 위해 계획하는 성격입니다.',
    characteristics: [
      '독립적이고 자신감 있음',
      '전략적 사고를 함',
      '장기적 비전을 가짐',
      '효율성을 추구함'
    ],
    strengths: ['전략적 사고', '독립성', '결단력', '창의성'],
    weaknesses: ['감정 표현 부족', '완벽주의', '타인 무시']
  },
  ISTP: {
    type: 'ISTP',
    name: '만능 재주꾼',
    description: '실용적이고 문제 해결 능력이 뛰어난 현실주의자입니다.',
    characteristics: [
      '분석적이고 논리적임',
      '실용적인 해결책을 찾음',
      '독립적이고 유연함',
      '위기 대처 능력이 뛰어남'
    ],
    strengths: ['문제해결력', '실용성', '침착함', '유연성'],
    weaknesses: ['감정 표현 부족', '장기계획 약함', '무책임함']
  },
  ISFP: {
    type: 'ISFP',
    name: '호기심 많은 예술가',
    description: '따뜻하고 친절하며 조화로운 환경을 선호하는 자유로운 영혼입니다.',
    characteristics: [
      '예술적이고 감각적임',
      '유연하고 개방적임',
      '조용하지만 친근함',
      '현재를 즐김'
    ],
    strengths: ['창의성', '친절함', '유연성', '현실적'],
    weaknesses: ['계획성 부족', '스트레스 회피', '자기주장 약함']
  },
  INFP: {
    type: 'INFP',
    name: '열정적인 중재자',
    description: '이상주의적이고 가치관을 중시하며 창의적인 성격입니다.',
    characteristics: [
      '이상주의적이고 충실함',
      '창의적이고 개방적임',
      '깊은 감정을 가짐',
      '진정성을 추구함'
    ],
    strengths: ['창의성', '공감능력', '이상주의', '열정'],
    weaknesses: ['비현실적', '우유부단', '자기비판적']
  },
  INTP: {
    type: 'INTP',
    name: '논리적인 사색가',
    description: '논리적이고 분석적이며 지적 탐구를 즐기는 성격입니다.',
    characteristics: [
      '논리적이고 분석적임',
      '독립적이고 객관적임',
      '지적 호기심이 강함',
      '이론적 사고를 함'
    ],
    strengths: ['논리력', '창의성', '객관성', '문제해결력'],
    weaknesses: ['사회성 부족', '실천력 약함', '비판적']
  },
  ESTP: {
    type: 'ESTP',
    name: '모험을 즐기는 사업가',
    description: '활동적이고 실용적이며 현실적인 문제 해결사입니다.',
    characteristics: [
      '활동적이고 에너지가 넘침',
      '실용적이고 현실적임',
      '위험을 감수함',
      '즉각적인 결과를 추구함'
    ],
    strengths: ['행동력', '적응력', '실용성', '사교성'],
    weaknesses: ['무모함', '장기계획 약함', '인내심 부족']
  },
  ESFP: {
    type: 'ESFP',
    name: '자유로운 영혼의 연예인',
    description: '외향적이고 즐거움을 추구하며 사람들과 어울리기를 좋아합니다.',
    characteristics: [
      '사교적이고 친근함',
      '즉흥적이고 유연함',
      '현재를 즐김',
      '긍정적이고 열정적임'
    ],
    strengths: ['사교성', '열정', '낙관성', '실용성'],
    weaknesses: ['계획성 부족', '주의산만', '규율 회피']
  },
  ENFP: {
    type: 'ENFP',
    name: '재기발랄한 활동가',
    description: '열정적이고 창의적이며 새로운 가능성을 탐색하는 성격입니다.',
    characteristics: [
      '열정적이고 창의적임',
      '사람 중심적임',
      '자유로운 영혼',
      '가능성을 추구함'
    ],
    strengths: ['창의성', '열정', '소통능력', '낙관성'],
    weaknesses: ['집중력 부족', '우유부단', '조직력 약함']
  },
  ENTP: {
    type: 'ENTP',
    name: '뜨거운 논쟁을 즐기는 변론가',
    description: '똑똑하고 호기심 많으며 논쟁을 즐기는 혁신가입니다.',
    characteristics: [
      '지적이고 창의적임',
      '논쟁을 즐김',
      '도전적이고 혁신적임',
      '빠른 사고력을 가짐'
    ],
    strengths: ['창의성', '분석력', '카리스마', '적응력'],
    weaknesses: ['논쟁적', '실천력 약함', '루틴 회피']
  },
  ESTJ: {
    type: 'ESTJ',
    name: '엄격한 관리자',
    description: '조직적이고 실용적이며 규칙과 질서를 중시하는 리더입니다.',
    characteristics: [
      '조직적이고 체계적임',
      '책임감이 강함',
      '전통과 규칙을 중시함',
      '결단력이 있음'
    ],
    strengths: ['리더십', '조직력', '책임감', '실용성'],
    weaknesses: ['융통성 부족', '고집', '감정 무시']
  },
  ESFJ: {
    type: 'ESFJ',
    name: '사교적인 외교관',
    description: '친절하고 협조적이며 조화로운 관계를 중시하는 성격입니다.',
    characteristics: [
      '친절하고 배려심이 깊음',
      '협조적이고 충실함',
      '전통을 중시함',
      '조화로운 분위기를 만듦'
    ],
    strengths: ['친절함', '협조성', '책임감', '사교성'],
    weaknesses: ['비판 민감', '변화 거부', '자기희생']
  },
  ENFJ: {
    type: 'ENFJ',
    name: '정의로운 사회운동가',
    description: '카리스마 있고 영감을 주며 타인의 성장을 돕는 리더입니다.',
    characteristics: [
      '카리스마가 있음',
      '타인의 성장을 도움',
      '공감 능력이 뛰어남',
      '이상적이고 열정적임'
    ],
    strengths: ['리더십', '공감능력', '소통능력', '헌신'],
    weaknesses: ['과도한 이상주의', '자기희생', '비판 민감']
  },
  ENTJ: {
    type: 'ENTJ',
    name: '대담한 통솔자',
    description: '자신감 있고 전략적이며 목표 지향적인 타고난 리더입니다.',
    characteristics: [
      '강한 리더십을 가짐',
      '전략적이고 효율적임',
      '결단력이 있음',
      '장기적 비전을 가짐'
    ],
    strengths: ['리더십', '전략적 사고', '결단력', '효율성'],
    weaknesses: ['감정 무시', '지배적', '인내심 부족']
  }
};
