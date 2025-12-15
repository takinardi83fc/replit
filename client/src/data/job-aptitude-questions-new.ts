export interface JobQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
}

export const jobQuestions: JobQuestion[] = [
  { id: 1, questionKo: '규칙적이고 반복적인 일을 선호한다.', questionEn: 'I prefer regular and repetitive work.' },
  { id: 2, questionKo: '사람들과 소통하는 업무가 편하다.', questionEn: 'I am comfortable with tasks that involve communicating with people.' },
  { id: 3, questionKo: '문제 해결 중심의 일을 좋아한다.', questionEn: 'I like problem-solving oriented work.' },
  { id: 4, questionKo: '창의적인 아이디어를 내는 데 강점이 있다.', questionEn: 'I have a strength in generating creative ideas.' },
  { id: 5, questionKo: '혼자 집중하는 시간이 길어도 괜찮다.', questionEn: 'I am okay with long periods of focused work alone.' },
  { id: 6, questionKo: '목표 달성을 위한 경쟁이 동기부여가 된다.', questionEn: 'Competition for goal achievement motivates me.' },
  { id: 7, questionKo: '위험보다 안정성을 더 중요하게 여긴다.', questionEn: 'I value stability over risk.' },
  { id: 8, questionKo: '여러 일을 동시에 처리하는 것이 익숙하다.', questionEn: 'I am comfortable handling multiple tasks simultaneously.' },
  { id: 9, questionKo: '분석적인 사고가 자연스럽다.', questionEn: 'Analytical thinking comes naturally to me.' },
  { id: 10, questionKo: '감정 공감이 중요한 상황에서도 능숙하다.', questionEn: 'I am skilled in situations that require emotional empathy.' },
  { id: 11, questionKo: '빠르게 바뀌는 환경을 선호한다.', questionEn: 'I prefer fast-changing environments.' },
  { id: 12, questionKo: '세부적인 부분까지 꼼꼼히 챙긴다.', questionEn: 'I pay careful attention to details.' },
  { id: 13, questionKo: '반복 작업보다 변화가 있는 업무를 좋아한다.', questionEn: 'I prefer varied work over repetitive tasks.' },
  { id: 14, questionKo: '누군가를 돕고 지원하는 일을 좋아한다.', questionEn: 'I enjoy helping and supporting others.' },
  { id: 15, questionKo: '지시 없이도 스스로 일정을 정할 수 있다.', questionEn: 'I can set my own schedule without instructions.' },
  { id: 16, questionKo: '실수를 줄이는 구조적 환경이 필요하다.', questionEn: 'I need a structured environment that minimizes mistakes.' }
];

export type JobType = 'stable' | 'analytical' | 'creative' | 'extroverted';

export interface JobProfile {
  type: JobType;
  nameKo: string;
  nameEn: string;
  emoji: string;
  scoreRange: string;
  summaryKo: string;
  summaryEn: string;
  suitableJobsKo: string[];
  suitableJobsEn: string[];
  characteristicsKo: string[];
  characteristicsEn: string[];
  strengthsKo: string[];
  strengthsEn: string[];
  industryKo: string[];
  industryEn: string[];
  workEnvironmentKo: string[];
  workEnvironmentEn: string[];
  developmentAreasKo: string[];
  developmentAreasEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export const jobProfiles: Record<JobType, JobProfile> = {
  stable: {
    type: 'stable',
    nameKo: '안정형',
    nameEn: 'Stable Type',
    emoji: '🏢',
    scoreRange: '16~31',
    summaryKo: '체계적이고 안정적인 환경에서 능력을 발휘하는 타입입니다. 규칙과 절차를 중시하며 꼼꼼하고 신뢰감 있는 업무 스타일을 가지고 있습니다.',
    summaryEn: 'You excel in systematic and stable environments. You value rules and procedures with a meticulous and reliable work style.',
    suitableJobsKo: ['공무원', '행정직', '관리직', '회계사', '은행원', '사무직'],
    suitableJobsEn: ['Civil Servant', 'Administrative', 'Management', 'Accountant', 'Banker', 'Office Worker'],
    characteristicsKo: [
      '규칙과 절차 준수',
      '꼼꼼하고 정확한 업무 처리',
      '안정적인 환경 선호',
      '책임감이 강함',
      '위험 회피 성향'
    ],
    characteristicsEn: [
      'Follows rules and procedures',
      'Meticulous and accurate work',
      'Prefers stable environments',
      'Strong sense of responsibility',
      'Risk-averse tendency'
    ],
    strengthsKo: ['신뢰성', '정확성', '책임감', '꼼꼼함', '인내심'],
    strengthsEn: ['Reliability', 'Accuracy', 'Responsibility', 'Meticulousness', 'Patience'],
    industryKo: ['공공기관', '금융', '보험', '회계', '행정', '교육'],
    industryEn: ['Public Institution', 'Finance', 'Insurance', 'Accounting', 'Administration', 'Education'],
    workEnvironmentKo: ['명확한 규칙과 절차가 있는 직장', '성과를 객관적으로 평가하는 환경', '계층적 구조가 명확한 조직', '안정적인 보수 시스템'],
    workEnvironmentEn: ['Workplace with clear rules and procedures', 'Environment with objective performance evaluation', 'Organization with clear hierarchy', 'Stable compensation system'],
    developmentAreasKo: ['새로운 기술과 도구 학습', '변화 관리 능력 개발', '창의적 문제 해결 방식 습득', '리더십 스킬 향상'],
    developmentAreasEn: ['Learning new technologies and tools', 'Developing change management skills', 'Acquiring creative problem-solving methods', 'Improving leadership skills'],
    adviceKo: '안정성은 큰 강점이지만, 때로는 새로운 도전도 성장의 기회가 됩니다.',
    adviceEn: 'Stability is a great strength, but sometimes new challenges are opportunities for growth.'
  },
  analytical: {
    type: 'analytical',
    nameKo: '분석형',
    nameEn: 'Analytical Type',
    emoji: '📊',
    scoreRange: '32~47',
    summaryKo: '논리적 사고와 데이터 분석에 강점을 가진 타입입니다. 문제의 본질을 파악하고 체계적인 해결책을 찾는 능력이 뛰어납니다.',
    summaryEn: 'You have strengths in logical thinking and data analysis. You excel at identifying the essence of problems and finding systematic solutions.',
    suitableJobsKo: ['데이터 분석가', '기획자', '연구원', '컨설턴트', 'IT 전문가', '전략가'],
    suitableJobsEn: ['Data Analyst', 'Planner', 'Researcher', 'Consultant', 'IT Specialist', 'Strategist'],
    characteristicsKo: [
      '논리적이고 분석적인 사고',
      '데이터 기반 의사결정',
      '문제 해결 능력 우수',
      '체계적인 접근 방식',
      '집중력이 높음'
    ],
    characteristicsEn: [
      'Logical and analytical thinking',
      'Data-driven decision making',
      'Excellent problem-solving skills',
      'Systematic approach',
      'High concentration'
    ],
    strengthsKo: ['분석력', '논리성', '객관성', '집중력', '문제해결'],
    strengthsEn: ['Analysis', 'Logic', 'Objectivity', 'Focus', 'Problem-solving'],
    industryKo: ['IT/소프트웨어', '데이터 과학', '금융 분석', '리서치', '컨설팅', '경영 전략'],
    industryEn: ['IT/Software', 'Data Science', 'Financial Analysis', 'Research', 'Consulting', 'Business Strategy'],
    workEnvironmentKo: ['데이터 기반 의사결정이 중시되는 환경', '깊이 있는 분석이 가능한 업무', '충분한 시간을 들일 수 있는 작업', '합리적이고 논리적 커뮤니케이션'],
    workEnvironmentEn: ['Environment where data-driven decisions are valued', 'Work that allows deep analysis', 'Tasks with sufficient time allocation', 'Rational and logical communication'],
    developmentAreasKo: ['대인관계 및 커뮤니케이션 스킬', '감정 지능 개발', '빠른 의사결정 능력', '적응력과 유연성'],
    developmentAreasEn: ['Interpersonal and communication skills', 'Emotional intelligence development', 'Quick decision-making ability', 'Adaptability and flexibility'],
    adviceKo: '분석도 중요하지만, 때로는 직관과 감정도 좋은 판단 기준이 됩니다.',
    adviceEn: 'Analysis is important, but sometimes intuition and emotions are also good judgment criteria.'
  },
  creative: {
    type: 'creative',
    nameKo: '창의형',
    nameEn: 'Creative Type',
    emoji: '🎨',
    scoreRange: '48~55',
    summaryKo: '창의적 아이디어와 새로운 시도를 즐기는 타입입니다. 틀에 박힌 것보다 자유롭고 독창적인 환경에서 빛을 발합니다.',
    summaryEn: 'You enjoy creative ideas and new attempts. You shine in free and original environments rather than conventional ones.',
    suitableJobsKo: ['디자이너', '콘텐츠 크리에이터', '마케터', '작가', '예술가', '기획자'],
    suitableJobsEn: ['Designer', 'Content Creator', 'Marketer', 'Writer', 'Artist', 'Planner'],
    characteristicsKo: [
      '창의적 아이디어 풍부',
      '새로운 시도를 즐김',
      '자유로운 환경 선호',
      '독창적인 사고방식',
      '변화를 두려워하지 않음'
    ],
    characteristicsEn: [
      'Rich creative ideas',
      'Enjoys new attempts',
      'Prefers free environments',
      'Original thinking style',
      'Not afraid of change'
    ],
    strengthsKo: ['창의성', '독창성', '적응력', '표현력', '혁신'],
    strengthsEn: ['Creativity', 'Originality', 'Adaptability', 'Expression', 'Innovation'],
    industryKo: ['광고/마케팅', '미디어/엔터테인먼트', '디자인', '출판/저널리즘', '예술', '브랜딩'],
    industryEn: ['Advertising/Marketing', 'Media/Entertainment', 'Design', 'Publishing/Journalism', 'Arts', 'Branding'],
    workEnvironmentKo: ['자유로운 표현이 장려되는 문화', '창의적 아이디어가 존중받는 환경', '변화와 도전이 있는 프로젝트', '수평적 조직 구조'],
    workEnvironmentEn: ['Culture that encourages free expression', 'Environment where creative ideas are respected', 'Projects with change and challenges', 'Flat organizational structure'],
    developmentAreasKo: ['실행력과 추진력', '마감 시간 관리', '현실적인 예산 고려', '팀 협력 능력'],
    developmentAreasEn: ['Execution and drive', 'Deadline management', 'Realistic budget consideration', 'Team collaboration skills'],
    adviceKo: '창의성을 발휘하되, 실행력과 끈기도 함께 기르면 더 큰 성과를 낼 수 있습니다.',
    adviceEn: 'Express your creativity, but developing execution and persistence can lead to greater results.'
  },
  extroverted: {
    type: 'extroverted',
    nameKo: '외향형',
    nameEn: 'Extroverted Type',
    emoji: '🎯',
    scoreRange: '56~64',
    summaryKo: '사람들과의 교류와 리더십에서 에너지를 얻는 타입입니다. 영업, 설득, 네트워킹에 탁월한 능력을 보입니다.',
    summaryEn: 'You gain energy from interaction with people and leadership. You show excellent abilities in sales, persuasion, and networking.',
    suitableJobsKo: ['영업직', '리더/관리자', 'CEO', '강연자', '정치인', '홍보담당'],
    suitableJobsEn: ['Sales', 'Leader/Manager', 'CEO', 'Speaker', 'Politician', 'PR Manager'],
    characteristicsKo: [
      '사교성이 뛰어남',
      '리더십 발휘 능력',
      '설득력과 영향력',
      '적극적인 행동력',
      '네트워킹 능력 우수'
    ],
    characteristicsEn: [
      'Excellent sociability',
      'Leadership abilities',
      'Persuasiveness and influence',
      'Active initiative',
      'Excellent networking skills'
    ],
    strengthsKo: ['리더십', '사교성', '설득력', '영향력', '추진력'],
    strengthsEn: ['Leadership', 'Sociability', 'Persuasion', 'Influence', 'Drive'],
    industryKo: ['영업', '경영/관리', '인사 개발', '고객 관계 관리', '이벤트 기획', '컨설팅'],
    industryEn: ['Sales', 'Business/Management', 'Human Resources Development', 'Customer Relations', 'Event Planning', 'Consulting'],
    workEnvironmentKo: ['많은 대인 관계가 필요한 업무', '팀 리더십을 발휘할 수 있는 역할', '변화와 다양성이 많은 환경', '결과와 성과를 인정받는 문화'],
    workEnvironmentEn: ['Work requiring extensive interpersonal relationships', 'Roles where team leadership can be exercised', 'Environment with change and diversity', 'Culture that recognizes results and achievements'],
    developmentAreasKo: ['깊이 있는 분석 능력', '세부 사항에 대한 주의력', '혼자 집중하는 능력', '감정 조절 및 공감 능력'],
    developmentAreasEn: ['Deep analytical skills', 'Attention to details', 'Ability to focus alone', 'Emotional regulation and empathy'],
    adviceKo: '사람들과의 교류도 좋지만, 가끔은 혼자만의 시간도 필요합니다.',
    adviceEn: 'Interaction with people is great, but sometimes you need time alone.'
  }
};

export function getJobProfile(score: number): JobProfile | null {
  if (score >= 16 && score <= 31) return jobProfiles.stable;
  if (score >= 32 && score <= 47) return jobProfiles.analytical;
  if (score >= 48 && score <= 55) return jobProfiles.creative;
  if (score >= 56 && score <= 64) return jobProfiles.extroverted;
  return null;
}
