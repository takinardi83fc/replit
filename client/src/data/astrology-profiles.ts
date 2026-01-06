export interface AstrologyProfile {
  type: string;
  title: string;
  summary: string;
  description: string;
  characteristics: string[];
  strengths: string[];
  cautions: string[];
  relationshipStyleKo: string;
  relationshipStyleEn: string;
  workStyleKo: string;
  workStyleEn: string;
  stressResponseKo: string;
  stressResponseEn: string;
  developmentAreasKo: string;
  developmentAreasEn: string;
  talentKo: string;
  talentEn: string;
}

export const astrologyProfiles: Record<string, AstrologyProfile> = {
  'fire': {
    type: 'fire',
    title: '불의 원소 (Fire Element: 양, 사자, 사수)',
    summary: '세상을 밝히는 뜨거운 열정과 개척자적 에너지',
    description: '당신은 생명의 근원인 태양처럼 뜨겁게 타오르는 "불"의 원소를 가지고 있습니다. 당신의 영혼은 끊임없이 새로운 목표를 향해 나아가는 추진력과 누구도 흉내 낼 수 없는 강력한 자존감을 바탕으로 합니다. 당신은 단순히 존재하는 것에 만족하지 않고, 자신의 의지를 세상에 관철하며 활력을 불어넣는 리더입니다. 직관적이고 행동 중심적인 당신의 에너지는 주변 사람들에게 전염되어 그들로 하여금 불가능해 보이던 도전도 가능하게 만드는 마력을 지니고 있습니다.',
    characteristics: [
      '어떤 장애물 앞에서도 굴하지 않는 독보적인 행동력과 추진력을 보유함',
      '매사 낙천적이고 긍정적인 에너지를 내뿜어 주변의 분위기를 주도함',
      '자신의 감정과 생각을 솔직하고 가감 없이 표현하는 열정적인 소통가',
      '타인의 시선보다 자신의 신념과 독립성을 최우선으로 여기는 강한 자아'
    ],
    strengths: [
      '위기 상황에서 가장 먼저 앞장서서 돌파구를 찾아내는 압도적인 용기',
      '고정관념에 얽매이지 않고 무에서 유를 창조하는 혁신적인 창의성',
      '사람들의 마음을 움직여 하나의 목표로 결집시키는 강력한 카리스마'
    ],
    cautions: [
      '충동적인 결정으로 인해 발생할 수 있는 현실적 손실에 대한 주의가 필요함',
      '단기적인 결과에 집착하여 장기적인 인내가 필요한 상황에서 갈등 유발 가능성',
      '자신의 속도가 빠르다고 해서 타인의 느린 속도를 배려하지 못하는 태도 경계'
    ],
    relationshipStyleKo: '당신은 관계에서 매우 열정적이고 주도적입니다. 사랑과 우정에 있어 계산하지 않고 온 마음을 다해 헌신하며, 상대방에게 끊임없는 활력을 불어넣어 줍니다. 하지만 때로는 당신의 강렬한 에너지가 상대를 압도할 수 있으므로, 상대의 속도에 맞춰 기다려주는 미덕이 필요합니다. 당신은 솔직함이 관계의 핵심이라고 믿습니다.',
    relationshipStyleEn: 'You are very passionate and proactive in relationships. You devote yourself wholeheartedly without calculation and continuously energize your partner. However, since your intense energy can sometimes overwhelm others, practicing the virtue of patience is necessary. You believe honesty is the core of any relationship.',
    workStyleKo: '업무 현장에서 당신은 최고의 "스타터(Starter)"입니다. 새로운 프로젝트의 가능성을 발견하고 팀에 영감을 불어넣는 데 탁월한 능력을 발휘합니다. 도전적인 목표가 주어질수록 에너지가 솟구치며, 복잡한 분석보다는 직관적인 판단으로 빠르게 성과를 만들어냅니다. 리더십을 발휘할 때 가장 빛나는 존재입니다.',
    workStyleEn: 'In the workplace, you are the ultimate "Starter." You possess an exceptional ability to discover new project possibilities and inspire your team. The more challenging the goal, the more your energy surges. You create results quickly through intuitive judgment rather than complex analysis. You shine brightest when exercising leadership.',
    stressResponseKo: '스트레스를 받으면 에너지가 내부에서 끓어올라 화를 내거나 폭발적인 반응을 보일 수 있습니다. 하지만 뒤끝이 없어 금방 원래의 밝은 상태로 돌아옵니다. 정체되어 있다는 느낌 자체가 큰 스트레스이므로, 운동이나 야외 활동을 통해 신체적 에너지를 발산하는 것이 정신 건강에 매우 큰 도움이 됩니다.',
    stressResponseEn: 'Under stress, your energy may boil up inside, leading to angry or explosive reactions. However, you don\'t hold grudges and quickly return to your bright self. The feeling of being stagnant is a major stressor, so releasing physical energy through exercise or outdoor activities is extremely helpful for your mental health.',
    developmentAreasKo: '세밀한 계획을 세우고 끝까지 마무리하는 인내심을 기르는 것이 당신의 성장 과제입니다. 또한, 타인의 의견이 당신과 다르더라도 끝까지 경청하고 수용하려는 태도를 가질 때, 당신의 에너지는 파괴적인 불꽃이 아닌 세상을 따뜻하게 비추는 영원한 빛이 될 것입니다.',
    developmentAreasEn: 'Your growth challenge is to develop the patience for detailed planning and following through to completion. Furthermore, when you cultivate an attitude of listening and accepting others\' opinions even when they differ from yours, your energy will become an eternal light that warms the world rather than a destructive flame.',
    talentKo: '당신의 천부적인 재능은 "직관적 실행력과 개척 정신"입니다. 아무도 시도하지 않은 길을 먼저 개척하는 용기가 있으며, 주변 사람들에게 열정을 전파하는 강력한 영감을 가지고 있습니다. 당신은 위기 속에서 기회를 포착하는 눈이 있으며, 그것을 현실로 만드는 추진력은 타의 추종을 불허합니다. 창업, 기획, 위기 관리 리더로서 독보적입니다.',
    talentEn: 'Your natural talent is "Intuitive Execution and Pioneering Spirit." You have the courage to pioneer paths no one has tried and possess powerful inspiration that spreads passion to others. You have an eye for spotting opportunities in crises, and your drive to make them a reality is unparalleled. You are unique as a startup founder, planner, or crisis management leader.'
  },
  'earth': {
    type: 'earth',
    title: '흙의 원소 (Earth Element: 황소, 처녀, 염소)',
    summary: '흔들리지 않는 견고함과 실질적인 성과를 일궈내는 에너지',
    description: '당신은 만물의 토대가 되는 "흙"의 원소를 가지고 있습니다. 당신의 영혼은 현실적이고 성실하며, 보이지 않는 꿈을 가시적인 현실로 만들어내는 능력이 탁월합니다. 감각이 매우 발달해 있어 세상의 아름다움과 가치를 민감하게 포착하며, 한 번 시작한 일은 끝까지 완수해내는 인내심을 바탕으로 합니다. 당신은 주변 사람들에게 깊은 안도감을 주는 존재이며, 시간이 흐를수록 가치가 더해지는 단단한 건축물과 같은 삶을 지향합니다.',
    characteristics: [
      '한 번 정한 목표는 어떤 유혹에도 흔들리지 않고 끝까지 완수하는 압도적인 인내심',
      '허황된 꿈보다는 눈앞의 현실과 데이터에 기반하여 판단하는 실용적이고 논리적인 사고',
      '자신의 역할과 의무를 다하며 주변의 기대를 저버리지 않는 철저한 책임감과 신뢰도',
      '일상의 루틴을 소중히 여기며 조용하고 안정적인 태도로 삶의 질서를 구축함'
    ],
    strengths: [
      '복잡한 상황에서도 본질적인 문제를 파악하여 체계적으로 해결하는 능력',
      '시간이 지날수록 빛을 발하는 성실함과 이를 통해 쌓아 올린 전문성',
      '물질적, 정서적 토대를 단단히 다져 자신과 주변 사람들을 보호하는 힘'
    ],
    cautions: [
      '새로운 변화나 예상치 못한 상황에 직면했을 때 나타나는 강한 거부감과 저항감',
      '지나치게 보수적인 태도로 인해 성장의 기회를 놓치거나 정체될 가능성',
      '효율과 결과에만 집중한 나머지 정서적인 교류와 공감의 시간을 소홀히 함'
    ],
    relationshipStyleKo: '당신은 관계에서 매우 신중하고 일관적입니다. 가벼운 만남보다는 오랜 시간 신뢰를 쌓아가는 깊은 관계를 선호하며, 말보다는 행동으로 자신의 사랑과 헌신을 증명합니다. 당신은 파트너에게 가장 믿음직한 안식처가 되어주지만, 때로는 자신의 속마음을 더 많이 표현하고 감정적인 유연성을 보여줄 필요가 있습니다.',
    relationshipStyleEn: 'You are very cautious and consistent in relationships. You prefer deep relationships built on long-term trust over casual meetings and prove your love and devotion through actions rather than words. While you are a reliable haven for your partner, you sometimes need to express your inner feelings more and show emotional flexibility.',
    workStyleKo: '당신은 업무 현장에서 가장 신뢰받는 "완결자(Finisher)"입니다. 꼼꼼하고 체계적으로 업무를 수행하며, 결과물을 확실하게 만들어내는 능력이 독보적입니다. 당신은 토대를 구축하고 매뉴얼을 만들며 효율성을 극대화하는 데 강점이 있습니다. 금융, 정밀 행정, 엔지니어링 등 실질적인 결과가 중요한 분야에서 최고의 실력을 발휘합니다.',
    workStyleEn: 'In the workplace, you are the most trusted "Finisher." You perform tasks meticulously and systematically, and your ability to produce definitive results is unique. Your strengths lie in establishing foundations, creating manuals, and maximizing efficiency. You demonstrate top-tier skills in fields where practical results are crucial, such as finance, precision administration, or engineering.',
    stressResponseKo: '스트레스를 받으면 평소보다 더 과묵해지거나 주변 환경을 정리 정돈하는 데 집착할 수 있습니다. 또한 식욕이나 물욕으로 이를 해소하려는 경향이 있습니다. 감각적인 안정이 중요하므로, 숲을 걷거나 좋은 음식을 먹는 등 오감을 만족시키는 휴식이 당신의 에너지를 회복하는 가장 빠른 길입니다.',
    stressResponseEn: 'Under stress, you may become more silent than usual or obsess over tidying your surroundings. You also tend to relieve stress through appetite or material desires. Sensory stability is important for you, so rests that satisfy your five senses, like walking in the woods or eating good food, are the fastest ways to recover your energy.',
    developmentAreasKo: '때로는 유연한 태도를 갖고 변화의 흐름에 몸을 맡기는 연습이 필요합니다. 완벽하지 않은 상태도 수용하려는 마음을 갖고, 타인과 감정적인 깊이를 나누는 대화를 시도해보세요. 당신이 유연함까지 갖춘다면, 그 누구도 넘볼 수 없는 진정한 거목으로 성장할 것입니다.',
    developmentAreasEn: 'You need practice in adopting a flexible attitude and going with the flow of change. Try to accept imperfect states and initiate conversations that share emotional depth with others. If you combine your stability with flexibility, you will grow into an unshakeable, grand tree.',
    talentKo: '당신의 천부적인 재능은 "실용적 구축과 관리"입니다. 혼란스러운 상황 속에서도 본질적인 질서를 세우고 가시적인 가치를 만들어내는 능력이 탁월합니다. 당신은 자원을 효율적으로 관리하고 지속 가능한 시스템을 만드는 데 천재적인 감각이 있습니다. 당신의 손을 거친 모든 것은 더 단단해지고 가치 있게 변합니다.',
    talentEn: 'Your natural talent is "Practical Construction and Management." You excel at establishing essential order and creating visible value even in chaotic situations. You have a genius sense for managing resources efficiently and building sustainable systems. Everything that passes through your hands becomes firmer and more valuable.'
  },
  'air': {
    type: 'air',
    title: '공기의 원소 (Air Element: 쌍둥이, 천칭, 물병)',
    summary: '지적인 호기심과 세상을 연결하는 소통의 에너지',
    description: '당신은 보이지 않는 곳까지 자유롭게 이동하는 "공기"의 원소를 가지고 있습니다. 당신의 영혼은 지적 호기심이 매우 강하며, 정보를 분석하고 연결하여 새로운 지식의 그물을 짜는 능력이 탁월합니다. 감정에 매몰되기보다 객관적인 시각으로 세상을 바라보려 노력하며, 소통과 교류를 통해 삶의 의미를 찾습니다. 당신은 낡은 관습을 타파하고 새로운 시각을 제시하는 혁신가이며, 사람과 사람, 아이디어와 아이디어를 잇는 메신저입니다.',
    characteristics: [
      '어떤 주제로도 대화가 가능한 뛰어난 소통 능력과 열린 사교성을 보유함',
      '복잡한 현상 뒤에 숨겨진 원리를 객관적이고 논리적으로 분석하는 날카로운 지성',
      '하나의 가치에 얽매이지 않고 끊임없이 새로운 아이디어와 변화를 수용하는 유연함',
      '자신의 자유와 지적 독립성을 무엇보다 소중히 여기는 자유로운 영혼의 소유자'
    ],
    strengths: [
      '방대한 양의 정보를 핵심만 추려 명확하고 설득력 있게 전달하는 능력',
      '갈등 상황에서 감정에 치우치지 않고 중립적인 입장에서 해결책을 제시하는 지혜',
      '빠르게 변화하는 트렌드를 포착하고 지적인 네트워크를 형성하는 탁월한 적응력'
    ],
    cautions: [
      '너무 많은 선택지 사이에서 고민하다가 결정적인 타이밍을 놓치는 우유부단함',
      '감정적인 깊이가 필요한 상황에서 지나치게 논리적으로만 접근하여 차갑게 보일 가능성',
      '생각은 원대하지만 그것을 현실로 옮기는 구체적인 실행력이 뒷받침되지 못하는 경향'
    ],
    relationshipStyleKo: '당신은 관계에서 지적인 교류와 대화를 가장 중요하게 생각합니다. 서로의 생각과 가치관을 나누는 과정에서 깊은 매력을 느끼며, 구속받지 않는 자유롭고 평등한 관계를 지향합니다. 당신은 파트너에게 가장 흥미로운 대화 상대가 되어주지만, 때로는 말로 다 표현할 수 없는 깊은 감정적 교감을 나누는 연습이 필요합니다.',
    relationshipStyleEn: 'You value intellectual exchange and conversation most in relationships. You find deep attraction in the process of sharing thoughts and values and aim for free, equal relationships without constraints. While you are the most interesting conversation partner, you sometimes need practice in sharing deep emotional bonds that words cannot fully express.',
    workStyleKo: '당신은 업무 현장에서 최고의 "브레인(Brain)"이자 "네트워커(Networker)"입니다. 새로운 아이디어를 기획하고 복잡한 정보를 구조화하여 전달하는 데 탁월한 능력을 발휘합니다. 당신은 고정된 업무보다는 변화가 많고 소통이 활발한 환경에서 빛을 발하며, 마케팅, 홍보, 교육, 기획 분야에서 당신의 지적 재능은 정점에 달합니다.',
    workStyleEn: 'In the workplace, you are the ultimate "Brain" and "Networker." You possess exceptional talent for planning new ideas and structuring complex information for delivery. You shine in environments with frequent changes and active communication rather than fixed tasks. Your intellectual talents reach their peak in fields like marketing, PR, education, and planning.',
    stressResponseKo: '스트레스를 받으면 생각이 꼬리에 꼬리를 물어 과도한 불안감이나 불면증에 시달릴 수 있습니다. 지적인 과부하가 걸린 상태이므로, 잠시 정보 기기를 멀리하고 명상이나 일기 쓰기를 통해 머릿속을 비워내는 것이 필요합니다. 신선한 공기를 마시며 걷는 산책도 당신의 지성을 회복하는 데 큰 도움이 됩니다.',
    stressResponseEn: 'Under stress, your thoughts may spiral, leading to excessive anxiety or insomnia. Since this is a state of intellectual overload, you need to stay away from digital devices for a while and clear your mind through meditation or journaling. Taking a walk in fresh air is also very helpful for restoring your intellect.',
    developmentAreasKo: '아이디어를 머릿속에만 가두지 말고 실제 행동으로 옮겨 끝까지 실천하는 힘을 기르는 것이 중요합니다. 또한 논리적인 분석 이전에 사람들의 감정을 깊게 느끼고 공감하는 연습을 할 때, 당신의 지혜는 비로소 사람들의 마음을 움직이는 강력한 힘을 갖게 될 것입니다.',
    developmentAreasEn: 'It is important to not keep your ideas trapped in your head but to develop the power to take action and follow through to the end. Furthermore, when you practice feeling and empathizing with people\'s emotions before logical analysis, your wisdom will finally gain the power to move hearts.',
    talentKo: '당신의 천부적인 재능은 "지적 구조화와 소통"입니다. 세상의 복잡한 정보들을 연결하여 명확한 의미를 만들어내고, 그것을 사람들에게 효과적으로 전달하는 능력이 탁월합니다. 당신은 시대를 앞서가는 아이디어를 포착하고 지식의 네트워크를 만드는 데 천재적인 감각이 있습니다. 당신의 언어와 글은 세상을 변화시키는 도구가 됩니다.',
    talentEn: 'Your natural talent is "Intellectual Structuring and Communication." You excel at connecting complex information to create clear meaning and effectively conveying it to others. You have a genius sense for capturing ideas ahead of their time and building knowledge networks. Your words and writing become tools for changing the world.'
  },
  'water': {
    type: 'water',
    title: '물의 원소 (Water Element: 게, 전갈, 물고기)',
    summary: '깊은 수심과 같은 감수성과 영혼을 어루만지는 공감의 에너지',
    description: '당신은 모든 생명을 품어주고 치유하는 "물"의 원소를 가지고 있습니다. 당신의 영혼은 풍부한 감수성과 보이지 않는 흐름을 읽는 깊은 직관력을 바탕으로 합니다. 논리나 이성보다 감정과 무의식의 세계에 더 익숙하며, 타인의 아픔을 자신의 것처럼 느끼는 압도적인 공감 능력을 갖추고 있습니다. 당신은 세상의 거친 모서리를 부드럽게 깎아내고, 메마른 영혼에 수분을 공급하는 치유자이자, 깊은 통찰력을 지닌 예술가입니다.',
    characteristics: [
      '상대방의 기분과 의도를 말없이도 파악하는 섬세한 직관력과 깊은 통찰력',
      '타인의 고통과 기쁨을 자신의 것처럼 느끼는 따뜻한 마음과 압도적인 공감 능력',
      '보이지 않는 세계와 영적인 영역에 대한 깊은 관심과 풍부한 상상력 보유',
      '자신의 내면에 침잠하여 감정의 파도를 관찰하고 정화하는 정서적인 심도를 가짐'
    ],
    strengths: [
      '심리적으로 고립된 사람들을 치유하고 깊은 정서적 유대감을 형성하는 힘',
      '말과 논리로는 설명할 수 없는 복잡한 상황을 직관으로 꿰뚫어 보는 능력',
      '자신의 감정을 예술적이고 창의적인 방식으로 승화시켜 감동을 주는 표현력'
    ],
    cautions: [
      '주변 사람들의 부정적인 감정을 그대로 흡수하여 쉽게 지치고 우울해질 가능성',
      '나와 타인 사이의 건강한 심리적 경계선을 설정하지 못해 관계에서 이용당함',
      '감정의 기복에 따라 판단력이 흔들리거나 현실적인 객관성을 유지하기 어려움'
    ],
    relationshipStyleKo: '당신은 관계에서 깊은 정서적 유대와 헌신을 가장 중요하게 생각합니다. 상대방의 아주 작은 변화도 민감하게 알아차리고 배려해주며, 사랑하는 사람을 위해 자신을 희생하는 것을 마다하지 않습니다. 하지만 때로는 상대의 감정에 너무 깊이 매몰되지 않도록 자신을 지키는 단단한 마음의 벽이 필요하며, 자신의 욕구를 명확히 표현해야 합니다.',
    relationshipStyleEn: 'You value deep emotional bonds and devotion most in relationships. You sensitively notice and care for even the smallest changes in your partner and do not hesitate to sacrifice yourself for loved ones. However, you sometimes need a firm emotional boundary to avoid being buried in others\' emotions and must clearly express your own needs.',
    workStyleKo: '당신은 업무 현장에서 최고의 "힐러(Healer)"이자 "직관가(Intuitive)"입니다. 조직 내의 갈등을 완화하고 사람들의 정서적 안정을 돕는 데 탁월한 능력을 발휘합니다. 당신은 숫자로 나타나지 않는 심리적인 흐름을 읽어내는 데 강점이 있으며, 예술, 심리 상담, 복지, 예술적 기획 분야에서 당신의 창의성은 독보적인 위치를 차지합니다.',
    workStyleEn: 'In the workplace, you are the ultimate "Healer" and "Intuitive." You possess exceptional talent for alleviating organizational conflicts and helping people find emotional stability. Your strengths lie in reading psychological flows that cannot be represented by numbers. Your creativity holds a unique position in fields like art, counseling, welfare, and artistic planning.',
    stressResponseKo: '스트레스를 받으면 감정의 소용돌이에 휘말려 무기력해지거나 세상으로부터 숨어버리고 싶은 충동을 느낍니다. 감정적인 정화가 필수적이므로, 슬픈 영화를 보며 울거나 물가(바다, 강) 근처에서 시간을 보내는 것이 큰 도움이 됩니다. 당신의 지친 영혼은 조용히 흐르는 물을 바라볼 때 가장 평온해집니다.',
    stressResponseEn: 'Under stress, you may be caught in an emotional whirlpool, feeling lethargic or an urge to hide from the world. Emotional catharsis is essential, so watching a sad movie to cry or spending time near water (ocean, river) is very helpful. Your weary soul finds the most peace when watching quietly flowing water.',
    developmentAreasKo: '자신의 감정을 객관적인 시각으로 바라보는 연습과, 필요할 때 단호하게 "아니오"라고 말할 수 있는 용기를 기르는 것이 성장 과제입니다. 당신의 따뜻한 공감력이 건강한 경계선과 결합할 때, 당신은 비로소 세상을 치유하면서도 스스로를 지켜내는 진정한 성자가 될 것입니다.',
    developmentAreasEn: 'Your growth challenges are to practice viewing your emotions from an objective perspective and to develop the courage to firmly say "no" when necessary. When your warm empathy is combined with healthy boundaries, you will finally become a true saint who heals the world while protecting yourself.',
    talentKo: '당신의 천부적인 재능은 "정서적 통찰과 영적 공감"입니다. 타인의 말 뒤에 숨겨진 진실을 읽어내고, 보이지 않는 에너지를 감지하여 조화롭게 만드는 능력이 탁월합니다. 당신은 예술적 영감을 현실의 감동으로 치환하는 데 천재적인 감각이 있습니다. 당신의 존재 자체만으로도 사람들은 위로받고 정화됩니다.',
    talentEn: 'Your natural talent is "Emotional Insight and Spiritual Empathy." You excel at reading the truth hidden behind others\' words and sensing invisible energies to create harmony. You have a genius sense for translating artistic inspiration into real-world emotion. People find comfort and purification just through your existence.'
  }
};

export function getAstrologyProfile(element: string): AstrologyProfile | null {
  return astrologyProfiles[element] || null;
}
