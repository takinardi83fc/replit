export interface JobAptitudeProfile {
  type: string;
  color: string;
  title: string;
  description: string;
  suitableJobs: string[];
  strengths: string[];
  cautions: string[];
  developmentAreas: string;
}

export const jobAptitudeProfiles: Record<string, JobAptitudeProfile> = {
  'creative': {
    type: 'creative',
    color: '#EC4899',
    title: '창의형 적성',
    description: '새로운 아이디어를 만들고 표현하는 능력이 뛰어나며, 예술과 창의성을 추구합니다.',
    suitableJobs: ['디자이너', '작가', '음악가', '영상 제작자', '광고인', '아트 디렉터', '게임 개발자', '브랜드 컨설턴트'],
    strengths: [
      '뛰어난 창의성',
      '새로운 아이디어 생성',
      '표현력',
      '예술적 감각',
      '혁신적 사고',
      '문제 해결 능력'
    ],
    cautions: [
      '실행력 부족 가능',
      '체계성 부족',
      '실용성 무시 가능',
      '비판에 민감',
      '재정 관리 어려움',
      '마감 놓치기 쉬움'
    ],
    developmentAreas: '창의성을 실행으로 옮기는 법을 배우고, 기본적인 구조와 시스템을 이해하세요. 당신의 창의성을 시장에 맞춰 표현하는 능력을 키우면 더욱 성공할 것입니다.'
  },
  'analytical': {
    type: 'analytical',
    color: '#3B82F6',
    title: '분석형 적성',
    description: '논리적이고 체계적이며, 데이터를 분석하고 문제를 해결하는 능력이 뛰어납니다.',
    suitableJobs: ['데이터 분석가', '회계사', '엔지니어', '연구원', '의사', '법률가', '컨설턴트', '프로젝트 매니저'],
    strengths: [
      '뛰어난 분석력',
      '논리적 사고',
      '체계적 접근',
      '문제 해결 능력',
      '세부사항 주의',
      '정확성'
    ],
    cautions: [
      '감정 무시 가능',
      '타인 이해 부족',
      '경직된 사고',
      '변화 저항',
      '의사소통 어려움',
      '창의성 부족'
    ],
    developmentAreas: '당신의 논리성에 감정 이해를 더하세요. 타인의 비합리적인 감정도 인정하고 공감하는 능력을 키우세요. 창의적 사고도 시간을 내어 연습하면, 당신의 성과가 배가될 것입니다.'
  },
  'interpersonal': {
    type: 'interpersonal',
    color: '#10B981',
    title: '대인관계형 적성',
    description: '사람을 이해하고 소통하는 능력이 뛰어나며, 관계 형성과 협력을 잘합니다.',
    suitableJobs: ['HR 담당자', '심리상담사', '영업담당자', '마케터', '교사', '사회복지사', '이벤트 플래너', '커뮤니티 매니저'],
    strengths: [
      '높은 공감 능력',
      '소통 능력',
      '리더십',
      '관계 형성',
      '팀 협력 능력',
      '감정 이해'
    ],
    cautions: [
      '객관성 부족',
      '어려운 결정',
      '개인적 친분에 휘말리기',
      '경계 부족',
      '감정 소진',
      '일과 관계의 혼동'
    ],
    developmentAreas: '당신의 대인관계 능력을 유지하면서, 전문성과 객관성도 키우세요. 모든 사람을 좋아할 수 없다는 것을 인정하세요. 개인적 친분과 업무를 분리하는 능력을 배우면, 당신은 진정한 리더가 될 것입니다.'
  },
  'practical': {
    type: 'practical',
    color: '#F59E0B',
    title: '실무형 적성',
    description: '실제 결과를 만드는 데 능하며, 효율성과 성과를 중시합니다.',
    suitableJobs: ['생산관리자', '품질관리자', '운영 담당자', '현장 감독', '물류 관리자', '기술 전문가', '행정가', '비즈니스 개발'],
    strengths: [
      '높은 효율성',
      '현실적 사고',
      '실행력',
      '성과 지향',
      '리스크 관리',
      '시간 관리'
    ],
    cautions: [
      '창의성 부족',
      '장기 비전 어려움',
      '단순 결과 추구',
      '타인 감정 무시',
      '지루함 빠르게 느낌',
      '유연성 부족'
    ],
    developmentAreas: '당신의 효율성은 업무의 기본입니다. 여기에 창의적 사고와 타인의 감정 이해를 더하면 더욱 완성된 지도자가 될 수 있습니다. 단기 성과도 중요하지만 장기 비전도 함께 고려하세요.'
  },
  'idealistic': {
    type: 'idealistic',
    color: '#8B5CF6',
    title: '이상주의형 적성',
    description: '더 나은 세상을 만드는 데 관심이 있으며, 의미 있는 일을 추구합니다.',
    suitableJobs: ['NGO 활동가', '사회적 기업가', '교육자', '종교인', '정치가', '환경 전문가', '의료 전문가', '공공 정책가'],
    strengths: [
      '높은 이상과 비전',
      '의미 추구',
      '사명감',
      '열정',
      '도덕성',
      '헌신성'
    ],
    cautions: [
      '현실과의 괴리',
      '실무 능력 부족',
      '감정 소진',
      '현실적 한계 무시',
      '타협 어려움',
      '장기 지속성 문제'
    ],
    developmentAreas: '당신의 이상은 소중하지만, 현실적 실행 방법도 배우세요. 작은 변화를 축적하는 것도 큰 변화와 같습니다. 현실적 제약 조건 안에서 당신의 이상을 어떻게 실현할지 고민해보세요. 그럴 때 당신은 진정한 변화의 agent가 될 수 있습니다.'
  }
};

export function getJobAptitudeProfile(creativeScore: number, analyticalScore: number, interpersonalScore: number, practicalScore: number, idealisticScore: number): JobAptitudeProfile | null {
  const scores = {
    'creative': creativeScore,
    'analytical': analyticalScore,
    'interpersonal': interpersonalScore,
    'practical': practicalScore,
    'idealistic': idealisticScore
  };

  let maxType = 'creative';
  let maxScore = creativeScore;

  Object.entries(scores).forEach(([type, score]) => {
    if (score > maxScore) {
      maxScore = score;
      maxType = type;
    }
  });

  return jobAptitudeProfiles[maxType] || null;
}
