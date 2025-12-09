export interface ADHDProfile {
  type: 'stable' | 'distractible' | 'hyperfocus' | 'impulsive';
  emoji: string;
  nameKo: string;
  nameEn: string;
  summaryKo: string;
  summaryEn: string;
  descriptionKo: string;
  descriptionEn: string;
  workPatternKo: string;
  workPatternEn: string;
  relationshipsKo: string;
  relationshipsEn: string;
  strengthsKo: string[];
  strengthsEn: string[];
  cautionsKo: string[];
  cautionsEn: string[];
  copingStrategiesKo: string[];
  copingStrategiesEn: string[];
  careerSuggestionsKo: string[];
  careerSuggestionsEn: string[];
  dailyTipsKo: string[];
  dailyTipsEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export function getADHDProfile(score: number): ADHDProfile {
  // Score range: 16-64 (16문항 × 4점 척도)
  // 낮은 점수 = ADHD 성향 낮음 = stable (집중력 안정)
  // 높은 점수 = ADHD 성향 높음 = impulsive (충동형)
  // stable(16-28) < distractible(29-40) < hyperfocus(41-52) < impulsive(53-64)
  if (score >= 53) {
    return profiles.impulsive;
  } else if (score >= 41) {
    return profiles.hyperfocus;
  } else if (score >= 29) {
    return profiles.distractible;
  } else {
    return profiles.stable;
  }
}

const profiles: Record<string, ADHDProfile> = {
  stable: {
    type: 'stable',
    emoji: '🎯',
    nameKo: '집중력 안정형',
    nameEn: 'Stable Focus Type',
    summaryKo: '전반적으로 주의 전환이 적고, 루틴에 익숙합니다.',
    summaryEn: 'Generally low attention-switching with strong routine orientation.',
    descriptionKo: `당신은 필요할 때 집중을 유지할 수 있는 타입입니다. 전반적으로 주의 분산이 적고 계획적인 성향을 보이며, 루틴에 익숙한 편입니다. 가벼운 산만함은 있지만 일상에 큰 영향을 주지 않으며, 안정적이고 신뢰할 수 있는 업무 처리 방식을 가지고 있습니다.`,
    descriptionEn: `You can maintain focus when needed. You show minimal attention dispersion and a planned disposition, comfortable with routines. While there's some mild distractibility, it doesn't significantly impact daily life, and you have a stable, reliable work style.`,
    workPatternKo: `업무에서는 한 가지 작업에 오래 집중할 수 있으며, 마감 기한을 비교적 잘 맞추는 편입니다. 새로운 환경이나 변화에 적응하는 데 시간이 걸릴 수 있지만, 한번 적응하면 꾸준히 성과를 냅니다. 루틴화된 업무에 강하고, 체계적인 계획에 따라 행동하는 것을 선호합니다.`,
    workPatternEn: `At work, you can focus on a single task for extended periods and generally meet deadlines well. While adapting to new environments may take time, once adjusted, you consistently produce results. You excel at routine work and prefer following systematic plans.`,
    relationshipsKo: `대인관계에서는 신뢰감을 주는 편이며, 일정한 약속을 잘 지킵니다. 다만 주의가 한 가지에 집중되어 있을 때 주변 신호에 둔감할 수 있습니다. 변화를 좋아하지 않는 경향이 있어 관계에서 새로운 시도나 자극을 원하는 상대방과의 마찰이 생길 수 있습니다.`,
    relationshipsEn: `In relationships, you're trustworthy and keep commitments. However, you may miss social cues when focused. Your tendency to avoid change can cause friction with partners seeking new experiences.`,
    strengthsKo: [
      '장기간 집중을 유지할 수 있는 능력',
      '계획적이고 체계적인 성향',
      '일정과 약속을 잘 지키는 신뢰성',
      '루틴 업무에서의 높은 효율성',
      '안정적이고 예측 가능한 행동 패턴',
      '세부 사항에 대한 관심과 주의력'
    ],
    strengthsEn: [
      'Ability to maintain long-term focus',
      'Planned and systematic disposition',
      'Reliability in keeping schedules and commitments',
      'High efficiency in routine work',
      'Stable and predictable behavior patterns',
      'Attention to details'
    ],
    cautionsKo: [
      '변화에 적응하는 데 시간이 걸릴 수 있음',
      '새로운 도전이나 자극이 필요할 때 주저할 수 있음',
      '집중 중 주변 신호에 둔감해질 수 있음',
      '루틴을 벗어난 상황에서 불안감을 느낄 수 있음',
      '고정된 방식에 지나치게 얽매일 수 있음'
    ],
    cautionsEn: [
      'May take time to adapt to changes',
      'Might hesitate when new challenges are needed',
      'Can be insensitive to surrounding signals when focused',
      'May feel anxious in situations outside routine',
      'Can be overly bound to fixed methods'
    ],
    copingStrategiesKo: [
      '알람이나 리마인더로 중요한 일정을 관리하세요',
      '변화가 필요할 때 점진적으로 도입해보세요',
      '주기적으로 주변 환경을 확인하는 습관을 들이세요',
      '유연성을 키우기 위해 작은 변화부터 시도해보세요'
    ],
    copingStrategiesEn: [
      'Use alarms or reminders to manage important schedules',
      'Introduce changes gradually when needed',
      'Develop a habit of periodically checking your surroundings',
      'Start with small changes to build flexibility'
    ],
    careerSuggestionsKo: [
      '회계사, 재무 분석가',
      '품질 관리 전문가',
      '연구원, 데이터 분석가',
      '시스템 관리자',
      '감사관, 법무사'
    ],
    careerSuggestionsEn: [
      'Accountant, Financial Analyst',
      'Quality Control Specialist',
      'Researcher, Data Analyst',
      'System Administrator',
      'Auditor, Legal Administrator'
    ],
    dailyTipsKo: [
      '아침에 하루 일정을 미리 확인하는 습관을 기르세요',
      '중요한 일정 15분 전 알람을 설정하세요',
      '매일 같은 시간에 휴식을 취하세요',
      '주기적으로 가족/친구와 연락하는 시간을 정해두세요',
      '새로운 취미 하나를 시작해보세요'
    ],
    dailyTipsEn: [
      'Develop a habit of reviewing your daily schedule in the morning',
      'Set alarms 15 minutes before important appointments',
      'Take breaks at the same time every day',
      'Schedule regular contact times with family/friends',
      'Try starting a new hobby'
    ],
    adviceKo: `일상을 더 풍요롭게 만들기 위해, 새로운 경험이나 도전을 의도적으로 계획해보세요. 기존의 루틴을 유지하면서도 작은 변화나 새로운 시도를 추가하면 효율성과 만족도 모두를 높일 수 있습니다. 주변 사람들의 신호에 더 주의를 기울이는 연습을 하면 대인관계가 더욱 깊어질 수 있습니다.`,
    adviceEn: `To enrich your daily life, intentionally plan new experiences or challenges. Adding small changes while maintaining your existing routine can increase both efficiency and satisfaction. Practicing attention to others' signals can deepen your relationships.`
  },

  distractible: {
    type: 'distractible',
    emoji: '🦋',
    nameKo: '산만·주의 분산형',
    nameEn: 'Distractible Type',
    summaryKo: '머릿속에서 여러 생각이 동시에 떠오르고, 외부 자극에 민감합니다.',
    summaryEn: 'Multiple thoughts arise simultaneously; sensitive to external stimuli.',
    descriptionKo: `당신은 창의적이고 융통성 있는 사고방식을 가진 타입입니다. 머릿속에서 여러 생각이 동시에 떠오르고, 외부 자극에 민감하게 반응하는 경향이 있습니다. 작업 전환이 잦고 한 가지에 오래 머물기 어려울 수 있지만, 대신 아이디어가 풍부하고 창의적인 장점이 있습니다.`,
    descriptionEn: `You have a creative and flexible mindset. Multiple thoughts arise simultaneously in your mind, and you tend to be sensitive to external stimuli. While you may frequently switch tasks and find it hard to stay on one thing, you have the advantage of rich ideas and creativity.`,
    workPatternKo: `업무에서는 다양한 프로젝트를 동시에 진행하거나 새로운 아이디어를 낼 때 빛납니다. 하지만 한 가지 작업을 완료하기 전에 다른 일로 관심이 이동할 수 있습니다. 브레인스토밍이나 창의적인 작업에는 뛰어나지만, 반복적이고 세부적인 작업에서는 어려움을 느낄 수 있습니다.`,
    workPatternEn: `At work, you shine when handling multiple projects or generating new ideas. However, your attention may shift before completing one task. While excellent at brainstorming and creative work, you may struggle with repetitive and detailed tasks.`,
    relationshipsKo: `대인관계에서 새로운 사람을 만나는 것을 즐기고, 흥미로운 대화 주제에는 쉽게 집중합니다. 다만 약속 시간을 맞추거나 정해진 계획을 따르기 어려울 수 있습니다. 상대방의 말을 충분히 끝까지 들지 못하거나 대화 주제가 자주 바뀔 수 있습니다.`,
    relationshipsEn: `In relationships, you enjoy meeting new people and easily engage in interesting conversations. However, keeping appointments or following set plans may be difficult. You might not fully listen to others or may frequently change conversation topics.`,
    strengthsKo: [
      '풍부한 아이디어와 창의적 사고',
      '새로운 도전과 자극을 잘 받아들임',
      '흥미로운 대화와 상호작용을 즐김',
      '다양한 관심사와 열린 마음',
      '즉흥성과 유연함',
      '에너지 넘치는 분위기 조성 능력'
    ],
    strengthsEn: [
      'Rich ideas and creative thinking',
      'Embraces new challenges and stimulation',
      'Enjoys interesting conversations and interactions',
      'Diverse interests and open mindedness',
      'Spontaneity and flexibility',
      'Ability to create energetic atmospheres'
    ],
    cautionsKo: [
      '작업 완료율이 낮을 수 있음',
      '약속이나 마감을 놓치기 쉬움',
      '한 가지에 오래 집중하기 어려움',
      '주변 자극에 쉽게 산만해짐',
      '정보 과부하로 인한 스트레스',
      '신뢰성 문제로 인한 대인관계 어려움'
    ],
    cautionsEn: [
      'May have low task completion rates',
      'Easy to miss appointments or deadlines',
      'Difficulty focusing on one thing for long',
      'Easily distracted by surrounding stimuli',
      'Stress from information overload',
      'Relationship difficulties due to reliability issues'
    ],
    copingStrategiesKo: [
      '작업을 작은 단위로 나누고 타이머를 설정하세요',
      '방해 요소를 최소화한 환경을 만드세요',
      '중요한 일에는 "방해 금지" 시간을 정하세요',
      '할 일 목록을 작성하고 우선순위를 매기세요',
      '완료한 일에 대해 자신에게 보상을 주세요'
    ],
    copingStrategiesEn: [
      'Break tasks into small units and set timers',
      'Create an environment that minimizes distractions',
      'Set "do not disturb" time for important tasks',
      'Create to-do lists and prioritize tasks',
      'Reward yourself for completing tasks'
    ],
    careerSuggestionsKo: [
      '마케팅 크리에이터, 광고 기획자',
      '이벤트 플래너',
      '저널리스트, 블로거',
      '디자이너, 예술가',
      '스타트업 창업가'
    ],
    careerSuggestionsEn: [
      'Marketing Creator, Advertising Planner',
      'Event Planner',
      'Journalist, Blogger',
      'Designer, Artist',
      'Startup Entrepreneur'
    ],
    dailyTipsKo: [
      '아침에 가장 중요한 일 3가지를 선정하세요',
      '핸드폰 알림을 작업 중에는 끄세요',
      '포모도로 기법(25분 집중 + 5분 휴식)을 활용해보세요',
      '정기적인 운동으로 에너지를 조절하세요',
      '잠자리에 들기 전 내일 일정을 미리 확인하세요'
    ],
    dailyTipsEn: [
      'Select the 3 most important tasks in the morning',
      'Turn off phone notifications during work',
      'Try the Pomodoro technique (25 min focus + 5 min break)',
      'Regulate energy with regular exercise',
      'Review tomorrow\'s schedule before bed'
    ],
    adviceKo: `당신의 창의성을 활용할 수 있는 직무나 역할을 찾는 것이 만족도를 높이는 데 도움됩니다. 정기적으로 휴식을 취하고, 마음을 비우는 활동(명상, 산책)을 추천합니다. 신뢰를 쌓기 위해 작은 약속부터 지키는 연습을 해보세요.`,
    adviceEn: `Finding roles that utilize your creativity can increase satisfaction. Take regular breaks and engage in mind-clearing activities like meditation or walks. Practice keeping small promises to build trust.`
  },

  hyperfocus: {
    type: 'hyperfocus',
    emoji: '🔥',
    nameKo: '과몰입·변동형',
    nameEn: 'Hyperfocus/Variable Type',
    summaryKo: '시작이 어렵지만 한번 몰입하면 시간을 잊을 정도로 집중합니다.',
    summaryEn: 'Hard to start, but once engaged, you focus so deeply you lose track of time.',
    descriptionKo: `당신은 독특한 에너지 패턴을 가진 타입입니다. 시작이 어렵고 흐름이 자주 끊기지만, 한번 몰입하면 시간 감각이 사라질 정도로 깊이 있게 집중할 수 있습니다. 에너지 기복이 심하고 일정 관리가 어려울 수 있지만, 올바른 조건이 맞아떨어지면 탁월한 성과를 냅니다.`,
    descriptionEn: `You have a unique energy pattern. While starting is difficult and flow often breaks, once engaged, you can focus so deeply that you lose track of time. Energy fluctuations can make schedule management challenging, but under the right conditions, you achieve outstanding results.`,
    workPatternKo: `업무에서 시작 단계에서 많은 에너지를 소비하며, 준비 단계가 길 수 있습니다. 하지만 일단 동기가 생기면 주변 자극을 완전히 차단하고 몰입할 수 있습니다. 시간 감각을 잃을 정도로 깊이 있게 작업하기 때문에 결과물의 질은 뛰어날 수 있습니다.`,
    workPatternEn: `At work, you expend much energy in the starting phase, and preparation may take longer. However, once motivated, you can completely block out distractions and immerse yourself. The depth of your focus often results in high-quality output.`,
    relationshipsKo: `관심 있는 주제에는 깊이 있게 대화하고 상대방을 완전히 이해하려 노력합니다. 하지만 관심이 없는 영역에서는 상대방의 말을 충분히 듣지 못할 수 있습니다. 감정적 기복이 있어, 때로는 매우 따뜻하고 때로는 차가워 보일 수 있습니다.`,
    relationshipsEn: `You engage deeply in topics of interest and try to fully understand others. However, you may not fully listen in areas that don't interest you. Emotional fluctuations can make you appear very warm at times and cold at others.`,
    strengthsKo: [
      '한번 시작되면 탁월한 집중력',
      '깊이 있는 사고와 통찰력',
      '흥미로운 프로젝트에서의 창의성',
      '관심 분야에서의 전문성 추구',
      '완전한 몰입 상태에서의 높은 생산성',
      '의미 있는 작업에 대한 열정'
    ],
    strengthsEn: [
      'Outstanding focus once started',
      'Deep thinking and insight',
      'Creativity in interesting projects',
      'Pursuit of expertise in areas of interest',
      'High productivity in flow state',
      'Passion for meaningful work'
    ],
    cautionsKo: [
      '시작 단계에서의 저항감과 에너지 소비',
      '마감 임박까지 미루는 습관',
      '시간 감각 상실로 인한 일정 관리 실패',
      '관심 없는 일에 대한 극심한 회피',
      '감정 기복으로 인한 대인관계 불안정성',
      '건강 무시 (수면, 식사 등)'
    ],
    cautionsEn: [
      'Resistance and energy drain at starting phase',
      'Habit of procrastinating until deadlines',
      'Schedule management failure due to time blindness',
      'Extreme avoidance of uninteresting tasks',
      'Relationship instability due to emotional swings',
      'Neglecting health (sleep, meals, etc.)'
    ],
    copingStrategiesKo: [
      '"5분만" 시작하기 규칙을 적용해보세요',
      '몰입 중에도 알람으로 식사/휴식 시간을 알려주세요',
      '마감을 미리 당겨 설정하여 버퍼를 두세요',
      '친구나 동료와 함께 작업을 시작해보세요',
      '관심 없는 일도 게임화하여 동기를 부여하세요'
    ],
    copingStrategiesEn: [
      'Apply the "just 5 minutes" starting rule',
      'Set alarms for meals/breaks even when focused',
      'Set earlier deadlines to create buffer time',
      'Start work with friends or colleagues',
      'Gamify uninteresting tasks for motivation'
    ],
    careerSuggestionsKo: [
      '소프트웨어 개발자, 프로그래머',
      '연구원, 과학자',
      '작가, 작곡가',
      '비디오 게임 디자이너',
      '영화/영상 편집자'
    ],
    careerSuggestionsEn: [
      'Software Developer, Programmer',
      'Researcher, Scientist',
      'Writer, Composer',
      'Video Game Designer',
      'Film/Video Editor'
    ],
    dailyTipsKo: [
      '하루를 "에너지 높은 시간"과 "낮은 시간"으로 구분하여 계획하세요',
      '중요한 작업은 에너지 높은 시간에 배치하세요',
      '작업 시작 전 간단한 의식(routine)을 만들어보세요',
      '매일 같은 시간에 자고 일어나려고 노력하세요',
      '주 1회 이상 야외 활동을 계획하세요'
    ],
    dailyTipsEn: [
      'Plan your day by "high energy" and "low energy" times',
      'Schedule important tasks during high energy periods',
      'Create a simple ritual before starting work',
      'Try to sleep and wake at the same time daily',
      'Plan outdoor activities at least once a week'
    ],
    adviceKo: `관심 있는 분야에서 깊이 있는 전문성을 추구하는 것이 당신의 강점을 최대화할 수 있습니다. 시작의 어려움을 알고 있으므로, 작은 첫 발을 디딜 수 있도록 환경을 설정해보세요. 몰입 중에도 기본적인 건강(식사, 수면)을 챙기는 습관을 기르세요.`,
    adviceEn: `Pursuing deep expertise in areas of interest maximizes your strengths. Since you know starting is difficult, set up your environment to take small first steps. Develop habits to take care of basic health (meals, sleep) even when focused.`
  },

  impulsive: {
    type: 'impulsive',
    emoji: '⚡',
    nameKo: '즉흥·충동 성향형',
    nameEn: 'Impulsive Type',
    summaryKo: '생각보다 행동이 빠르고, 순간적 결정과 도전을 잘합니다.',
    summaryEn: 'Action is faster than thought; excels at spontaneous decisions and challenges.',
    descriptionKo: `당신은 에너지 넘치고 행동 지향적인 타입입니다. 생각보다 행동이 빠르고 순간적 결정이 많으며, 반복 작업보다는 즉흥적 도전에 강합니다. 다만 실수가 많거나 지나친 에너지 사용에 주의가 필요할 수 있습니다. 당신의 에너지와 행동력은 큰 자산이지만, 신중함을 곁들일 필요가 있습니다.`,
    descriptionEn: `You are energetic and action-oriented. Your actions are faster than thoughts, with many spontaneous decisions, and you excel at impromptu challenges rather than repetitive work. While mistakes may be frequent and excessive energy use requires attention, your energy and drive are great assets that benefit from adding prudence.`,
    workPatternKo: `업무에서 빠른 의사결정과 행동이 필요한 상황에서 빛납니다. 새로운 프로젝트나 긴급 상황에 즉각 반응하고 추진력 있게 진행할 수 있습니다. 하지만 계획 없이 행동했다가 실수를 하거나 돌아가는 일을 할 수 있습니다.`,
    workPatternEn: `At work, you shine in situations requiring quick decisions and action. You respond immediately to new projects or emergencies and proceed with momentum. However, acting without planning can lead to mistakes or rework.`,
    relationshipsKo: `대인관계에서는 따뜻하고 활동적이며, 새로운 사람을 만나는 것을 즐깁니다. 즉흥적으로 약속을 잡거나 선물을 주는 등 상대방을 깜짝 기쁘게 하는 경향이 있습니다. 하지만 충동적인 발언이 상대방을 상처주거나, 큰 약속을 지키지 못할 수 있습니다.`,
    relationshipsEn: `In relationships, you are warm and active, enjoying meeting new people. You tend to surprise others pleasantly with spontaneous plans or gifts. However, impulsive remarks can hurt others, and major commitments may be broken.`,
    strengthsKo: [
      '빠른 의사결정과 행동력',
      '긴급 상황에서의 즉각적 대응',
      '새로운 도전에 대한 용감함',
      '에너지 넘치는 태도와 긍정성',
      '타인을 활기차게 만드는 능력',
      '순간의 즐거움을 잘 포착하는 능력'
    ],
    strengthsEn: [
      'Quick decision-making and action',
      'Immediate response in emergencies',
      'Courage for new challenges',
      'Energetic attitude and positivity',
      'Ability to energize others',
      'Ability to capture momentary joys'
    ],
    cautionsKo: [
      '충동적 의사결정으로 인한 실수',
      '깊이 있는 계획 부족',
      '결과를 고려하지 않은 행동',
      '충동적 발언으로 인한 대인관계 갈등',
      '일관성 부족으로 인한 신뢰도 하락',
      '위험한 상황에 대한 낮은 경각심'
    ],
    cautionsEn: [
      'Mistakes from impulsive decisions',
      'Lack of deep planning',
      'Acting without considering consequences',
      'Relationship conflicts from impulsive remarks',
      'Decreased trust due to inconsistency',
      'Low awareness of dangerous situations'
    ],
    copingStrategiesKo: [
      '큰 결정 전 24시간 대기 규칙을 정하세요',
      '중요한 발언 전 3초간 멈추는 연습을 하세요',
      '신뢰할 수 있는 사람에게 의견을 구하세요',
      '일기를 써서 감정과 행동을 돌아보세요',
      '에너지를 발산할 수 있는 운동을 정기적으로 하세요'
    ],
    copingStrategiesEn: [
      'Set a 24-hour waiting rule for big decisions',
      'Practice pausing 3 seconds before important remarks',
      'Seek opinions from trusted people',
      'Write a journal to reflect on emotions and actions',
      'Exercise regularly to channel energy'
    ],
    careerSuggestionsKo: [
      '응급 구조대원, 소방관',
      '영업직, 세일즈',
      '스포츠 코치, 트레이너',
      '이벤트 MC, 엔터테이너',
      '위기 관리 전문가'
    ],
    careerSuggestionsEn: [
      'Emergency Responder, Firefighter',
      'Sales Professional',
      'Sports Coach, Trainer',
      'Event MC, Entertainer',
      'Crisis Management Specialist'
    ],
    dailyTipsKo: [
      '아침에 오늘의 목표 1가지를 정하세요',
      '감정이 격해질 때 잠시 자리를 피하세요',
      '충동 구매를 막기 위해 장바구니에 24시간 두세요',
      '매일 30분 이상 운동을 하세요',
      '밤에 하루를 돌아보는 시간을 가지세요'
    ],
    dailyTipsEn: [
      'Set 1 goal for the day each morning',
      'Step away when emotions run high',
      'Leave items in cart for 24 hours to prevent impulse buying',
      'Exercise at least 30 minutes daily',
      'Take time to reflect on the day at night'
    ],
    adviceKo: `당신의 빠른 행동력을 긍정적으로 활용하되, 중요한 결정 전에는 잠시 멈추는 연습을 하세요. 에너지를 긍정적으로 방출할 수 있는 활동(운동, 스포츠, 봉사)에 참여하는 것을 추천합니다. 충동적인 말을 하기 전에 잠깐 멈추고 생각하는 연습을 하면 대인관계가 더욱 원만해질 수 있습니다.`,
    adviceEn: `Use your quick action positively, but practice pausing before important decisions. Participate in activities that positively channel your energy (exercise, sports, volunteering). Practicing to pause and think before impulsive remarks can improve your relationships.`
  }
};
