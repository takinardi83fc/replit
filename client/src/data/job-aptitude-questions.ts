export interface JobAptitudeQuestion {
  id: number;
  question: string;
  type: 'analytical' | 'people' | 'creative' | 'stability';
}

export const jobAptitudeQuestions: JobAptitudeQuestion[] = [
  { id: 1, question: '나는 복잡한 문제를 논리적으로 분석하는 것을 좋아한다', type: 'analytical' },
  { id: 2, question: '나는 사람들과 대화하고 관계를 맺는 것을 즐긴다', type: 'people' },
  { id: 3, question: '나는 새로운 아이디어를 떠올리고 표현하는 것을 좋아한다', type: 'creative' },
  { id: 4, question: '나는 정해진 규칙과 절차를 따르는 것을 선호한다', type: 'stability' },
  { id: 5, question: '나는 데이터와 통계를 다루는 것에 흥미가 있다', type: 'analytical' },
  { id: 6, question: '나는 다른 사람을 돕고 지원하는 것에서 보람을 느낀다', type: 'people' },
  { id: 7, question: '나는 미적 감각이 있고 디자인에 관심이 많다', type: 'creative' },
  { id: 8, question: '나는 계획을 세우고 체계적으로 실행하는 것을 좋아한다', type: 'stability' },
  { id: 9, question: '나는 기술과 프로그래밍 같은 분야에 관심이 있다', type: 'analytical' },
  { id: 10, question: '나는 다른 사람의 감정을 잘 이해하고 공감한다', type: 'people' },
  { id: 11, question: '나는 글쓰기, 영상, 음악 등 창작 활동을 좋아한다', type: 'creative' },
  { id: 12, question: '나는 일정한 루틴과 안정성을 선호한다', type: 'stability' },
  { id: 13, question: '나는 전략을 수립하고 최적의 방안을 찾는 것을 좋아한다', type: 'analytical' },
  { id: 14, question: '나는 리더십이 있고 팀을 이끌고 싶다', type: 'people' },
  { id: 15, question: '나는 트렌드에 민감하고 새로운 문화를 빨리 받아들인다', type: 'creative' },
  { id: 16, question: '나는 세부 사항에 주의 깊고 정확함을 추구한다', type: 'stability' }
];

export const jobTypeDescriptions: Record<string, { description: string; jobs: string[] }> = {
  analytical: {
    description: '데이터와 논리에 기반한 일을 잘합니다. 복잡한 문제를 해결하는 데 뛰어나고, 체계적인 분석을 통해 최선의 결과를 도출합니다. 전략적 사고와 계획 능력이 강점입니다.',
    jobs: ['데이터 분석가', 'IT 개발자', '전략 컨설턴트', '리서치 전문가', '금융 분석가']
  },
  people: {
    description: '사람과 관계를 중심으로 일합니다. 의사소통 능력이 뛰어나고, 타인을 이해하고 공감하는 능력이 있습니다. 팀워크와 대인 관계를 통해 가치를 만듭니다.',
    jobs: ['상담사', '코치/멘토', '강사/교육자', '영업 전문가', '고객 서비스']
  },
  creative: {
    description: '창의성과 표현을 통해 일합니다. 새로운 아이디어를 만들어내고, 미적 감각으로 가치를 창출합니다. 혁신적 사고와 문화적 감수성이 강점입니다.',
    jobs: ['디자이너', '영상 제작자', '작가/콘텐츠 제작', '마케터', '크리에이터']
  },
  stability: {
    description: '안정성과 질서를 중심으로 일합니다. 정확하고 신뢰할 수 있는 업무 처리를 특징으로 하며, 규칙과 절차를 잘 따릅니다. 책임감과 세부 관리 능력이 강점입니다.',
    jobs: ['행정 업무', '회계/재무', '인사 관리', '운영 관리', '총무']
  }
};
