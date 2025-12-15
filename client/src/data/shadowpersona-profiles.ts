export interface ShadowPersonaProfile {
  shadow: string;
  typeCode: string;
  title: string;
  summary: string;
  mainDescription: string;
  darkside: string;
  innerTruth: string;
  strengths: string[];
  shadows: string[];
  developmentTips: string;
  relationshipStyleKo: string;
  relationshipStyleEn: string;
  workStyleKo: string;
  workStyleEn: string;
  stressResponseKo: string;
  stressResponseEn: string;
  developmentAreasKo: string;
  developmentAreasEn: string;
}

export const shadowpersonaProfiles: Record<string, ShadowPersonaProfile> = {
  'masked-strategist': {
    shadow: 'masked-strategist',
    typeCode: '#1F2937',
    title: '가려진 전략가 (Masked Strategist)',
    summary: '감정이 커질수록 오히려 냉철해지는 당신. 마음은 깊지만 얼굴은 수면 같습니다.',
    mainDescription: `당신의 섀도우는 계산하는 정적입니다. 감정이 커지면 오히려 차갑게 식는 느낌을 받으며, 상대를 믿어도 마음을 전부 드러내기 어렵습니다. 감정이 과열되면 한순간에 무감정해지는 당신은, 외부에는 침착한 전략가로 보이지만 내면은 많은 것을 계산하고 있습니다. 당신은 감정을 감추고 통제하는 데 능숙하고, 이것이 당신을 신뢰할 수 있어 보이게 만듭니다. 하지만 그 안에는 표현되지 않은 감정들이 층층이 쌓여있습니다.`,
    darkside: `당신의 어두운 면은 냉혹함입니다. 당신이 느끼는 감정을 숨기기 위해 냉정함으로 방어할 때, 상대는 당신을 무정한 사람으로 느낄 수 있습니다. 당신의 마스크 뒤에는 실제로는 매우 예민한 감정이 있지만, 그것을 보호하기 위해 당신은 냉철함을 유지합니다.`,
    innerTruth: `당신의 진실은 이것입니다: 당신은 감정이 많은 사람입니다. 다만 그것을 드러내는 방식이 차갑습니다. 당신이 냉정해 보이는 것은 무감정해서가 아니라, 감정을 보호하기 위한 전략입니다. 당신은 상처받지 않기 위해 마스크를 썼고, 이제 그 마스크가 당신의 일부가 되었습니다.`,
    strengths: [
      '감정적 상황에서의 침착함',
      '전략적 사고와 분석력',
      '감정의 소용돌이 속에서도 판단력 유지',
      '신뢰할 수 있는 태도',
      '복잡한 상황의 이성적 관리',
      '자신의 감정 통제 능력'
    ],
    shadows: [
      '감정 표현의 부족으로 인한 거리감',
      '냉정함이 무정함으로 오해받기',
      '진정한 연결을 만들기 어려움',
      '감정 억압으로 인한 내부 갈등',
      '상대의 감정에 둔감해질 수 있음',
      '자신도 모르는 감정의 축적'
    ],
    developmentTips: `당신의 마스크를 조금씩 벗어보세요. 완전히 벗을 필요는 없지만, 신뢰하는 사람들에게는 당신의 감정도 보여줄 수 있습니다. 당신의 냉정함은 보호 수단이었지만, 이제는 그것이 당신을 고립시킬 수 있습니다. 감정을 표현하는 것이 약함이 아니라는 것을 배워보세요. 당신이 진정으로 원하는 것은 무엇인가요? 그것을 마음속 깊이 들어보세요.`,
    relationshipStyleKo: '감정을 숨기고 냉정함으로 관계를 유지합니다. 신뢰할 수 있지만 진정한 연결을 만들기 어려울 수 있습니다.',
    relationshipStyleEn: 'Maintains relationships by hiding emotions and staying cool. Reliable but may find it hard to create authentic connections.',
    workStyleKo: '침착하고 전략적인 업무 스타일입니다. 감정적 상황에서도 판단력을 유지하지만 팀원들과의 거리감이 생길 수 있습니다.',
    workStyleEn: 'Calm and strategic work style. Maintains judgment in emotional situations but may create distance with team members.',
    stressResponseKo: '스트레스 상황에서 더욱 냉정해집니다. 억압된 감정이 축적되지 않도록 건강한 표출 방법을 찾으세요.',
    stressResponseEn: 'Becomes more detached under stress. Find healthy ways to express emotions to avoid accumulation.',
    developmentAreasKo: '신뢰하는 사람들에게 조금씩 감정을 표현해보세요. 마스크를 완전히 벗을 필요는 없지만 조금씩 열어가세요.',
    developmentAreasEn: 'Practice expressing emotions to trusted people. You don\'t need to remove the mask completely, just open up gradually.'
  },
  'quiet-storm': {
    shadow: 'quiet-storm',
    typeCode: '#7C3AED',
    title: '조용한 폭풍 (Quiet Storm)',
    summary: '조용히 지만 내면에는 소용돌이가 있는 당신. 겉은 잔잔하지만 마음은 요동칩니다.',
    mainDescription: `당신의 섀도우는 억눌린 감정입니다. 억눌렸던 감정이 갑자기 올라올 때가 있고, 나만 아는 욕구나 충동이 조용히 쌓입니다. 마음이 회복될 때까지 은밀한 거리를 유지하려 하고, 감정이 깊게 쌓여 있다가 어느 순간 폭발할 준비를 하고 있습니다. 당신은 겉으로는 잔잔해 보이지만, 내면에는 크고 깊은 감정의 파도가 넘실거립니다. 당신의 침묵에는 목소리가 있습니다.`,
    darkside: `당신의 어두운 면은 갑작스러운 감정 해방입니다. 오랫동안 억누른 감정이 통제 불가능하게 분출될 때, 주변 사람들은 당신의 변화에 당황합니다. 당신의 조용함은 실제로는 폭풍 전의 고요함일 수 있습니다. 그리고 그 폭풍은 예측 불가능합니다.`,
    innerTruth: `당신의 진실은 이것입니다: 당신은 매우 깊은 감정을 가진 사람입니다. 다만 그것을 표현하는 방법을 모르거나 두려워합니다. 당신의 침묵 속에는 많은 것들이 있고, 그것들이 당신을 천천히 짓누르고 있습니다. 당신이 정말 필요한 것은 당신의 폭풍이 안전한 환경에서 표현되는 것입니다.`,
    strengths: [
      '깊은 내면의 감정 자각',
      '관찰과 이해의 깊이',
      '감정의 강렬함',
      '진정한 통찰력',
      '조용함 속의 지혜',
      '감정의 세밀한 결'
    ],
    shadows: [
      '감정이 폭발할 때의 예측 불가능성',
      '억압된 감정의 축적',
      '돌발적 행동이나 말',
      '주변과의 감정 불일치',
      '혼자만 다른 세계에 살고 있는 듯한 느낌',
      '감정의 소통 불가능'
    ],
    developmentTips: `당신의 폭풍을 꼭 억눌러야 하는 건 아닙니다. 안전한 곳에서 당신의 감정을 작은 것부터 표현해보세요. 일기를 쓰거나, 예술을 통해, 또는 신뢰하는 사람과의 대화를 통해 당신의 내면을 조금씩 꺼내보세요. 당신의 감정은 폭풍이지만, 그것도 당신의 일부이고 그것을 받아들일 필요가 있습니다.`,
    relationshipStyleKo: '겉은 잔잔하지만 내면은 깊은 감정으로 가득합니다. 억눌린 감정이 갑자기 터지면 상대가 놀랄 수 있습니다.',
    relationshipStyleEn: 'Calm on the surface but full of deep emotions inside. Partner may be surprised when suppressed emotions suddenly burst.',
    workStyleKo: '조용하지만 내면의 감정이 업무에 영향을 미칩니다. 감정을 정기적으로 표현하면 더 안정적입니다.',
    workStyleEn: 'Quiet but inner emotions affect work. Regular emotional expression brings more stability.',
    stressResponseKo: '스트레스가 내면의 폭풍을 키웁니다. 정기적으로 감정을 표현하여 축적을 방지하세요.',
    stressResponseEn: 'Stress grows the inner storm. Regularly express emotions to prevent accumulation.',
    developmentAreasKo: '안전한 곳에서 작은 감정부터 표현하는 연습을 하세요. 폭풍을 조금씩 내보내면 더 안정됩니다.',
    developmentAreasEn: 'Practice expressing small emotions in safe spaces. Releasing the storm gradually brings stability.'
  },
  'buried-flame': {
    shadow: 'buried-flame',
    typeCode: '#DC2626',
    title: '묻혀 있는 불꽃 (Buried Flame)',
    summary: '겉으로는 평온하지만 내면에는 분명한 불이 있는 당신. 당신의 진짜 에너지는 숨겨져 있습니다.',
    mainDescription: `당신의 섀도우는 억제된 에너지입니다. 감정 폭발보다 감정 차단이 더 익숙하고, 외부 자극보다 내면의 소리에 더 집중됩니다. 방해받지 않을 때 진짜 나의 에너지가 올라오며, 그때 당신은 비로소 살아있음을 느낍니다. 당신의 불은 깊숙이 묻혀있지만, 그것이 꺼진 것이 아니라 오직 당신만을 위해 타오르고 있습니다. 당신의 진정한 모습은 아무도 모를 수도 있습니다.`,
    darkside: `당신의 어두운 면은 고립입니다. 당신이 내면의 소리에만 집중할 때, 당신은 세상과 단절되어갑니다. 당신의 불이 타오를 때 그것을 누군가와 나누지 못하면, 당신의 불은 스스로를 태워버릴 수도 있습니다. 당신의 에너지는 강하지만, 혼자만 빛날 때 그것은 외로움이 됩니다.`,
    innerTruth: `당신의 진실은 이것입니다: 당신은 매우 강한 내적 에너지를 가진 사람입니다. 하지만 당신은 그것을 드러내는 것을 두려워합니다. 혹은 드러내고 싶지 않습니다. 당신의 불은 매우 개인적이고, 당신은 그것을 당신만의 것으로 지키고 싶어합니다. 그것은 당신의 선택이지만, 때로는 외로움을 초래합니다.`,
    strengths: [
      '깊은 내적 에너지와 동기',
      '자기 주도적 성장',
      '내면의 목소리에 충실함',
      '독립적이고 강한 의지',
      '혼자여도 충분한 강함',
      '진정한 자신과의 연결'
    ],
    shadows: [
      '사회적 고립의 위험',
      '다른 사람들과의 감정 분리',
      '신비로움이 거리감으로 변하기',
      '내적 에너지의 표현 부족',
      '혼자만의 세계에 갇힐 위험',
      '관계에서의 깊이 형성 어려움'
    ],
    developmentTips: `당신의 불을 완전히 드러낼 필요는 없습니다. 하지만 그것을 누군가와 나눌 용기를 가져보세요. 당신의 진정한 에너지는 당신을 고립시키기 위한 것이 아니라, 누군가와 진정한 연결을 만들기 위한 것일 수 있습니다. 당신의 불을 나누는 것을 두려워하지 마세요.`,
    relationshipStyleKo: '내면에 강한 에너지가 있지만 혼자만 간직합니다. 진정한 자신을 나누면 더 깊은 관계가 가능합니다.',
    relationshipStyleEn: 'Has strong inner energy but keeps it alone. Sharing your true self enables deeper relationships.',
    workStyleKo: '혼자 일할 때 진짜 에너지가 나옵니다. 팀과 함께할 때도 내면의 불을 조금씩 나누세요.',
    workStyleEn: 'True energy comes out when working alone. Share your inner flame with the team as well.',
    stressResponseKo: '스트레스 상황에서 더욱 내면으로 침잠합니다. 고립되지 않도록 연결을 유지하세요.',
    stressResponseEn: 'Retreats further inward under stress. Maintain connections to avoid isolation.',
    developmentAreasKo: '내면의 불을 신뢰하는 사람들과 나누세요. 혼자만 빛나는 것보다 함께 빛나는 것도 아름답습니다.',
    developmentAreasEn: 'Share your inner flame with trusted people. Shining together is as beautiful as shining alone.'
  },
  'detached-visionary': {
    shadow: 'detached-visionary',
    typeCode: '#0891B2',
    title: '거리 둔 관찰자 (Detached Visionary)',
    summary: '사람들 속에 있지만 항상 조금 떨어져 있는 당신. 당신의 시각은 남다릅니다.',
    mainDescription: `당신의 섀도우는 거리감입니다. 사람들과 있을 때 말보다 관찰이 더 편하고, 관계에서 거리를 두고 싶은 순간이 갑자기 찾아옵니다. 당신은 사람들을 이해하지만, 그들의 일부가 되고 싶지는 않습니다. 당신의 시각은 매우 깊고 통찰력 있지만, 그 때문에 당신은 항상 바깥에 서 있습니다. 당신은 참여자이면서 동시에 관찰자이고, 이러한 이중성이 당신의 섀도우입니다.`,
    darkside: `당신의 어두운 면은 냉담함입니다. 당신이 항상 관찰자의 위치에만 있으려고 할 때, 사람들은 당신을 가깝다고 느끼지 못합니다. 당신의 거리감은 지혜로 보일 수도 있지만, 때로는 무관심으로 느껴질 수 있습니다. 당신은 사람들을 보지만, 사람들은 당신을 보지 못합니다.`,
    innerTruth: `당신의 진실은 이것입니다: 당신은 세상을 다르게 봅니다. 당신의 관찰력은 독특한 선물이지만, 그것이 당신을 고독하게 만듭니다. 당신이 두려워하는 것은 깊이 들어가는 것이 당신의 객관성을 빼앗을 것이라는 생각입니다. 당신은 지혜를 잃기 싫어서 거리를 유지합니다.`,
    strengths: [
      '뛰어난 관찰력과 통찰력',
      '객관적인 시각 유지',
      '사람과 상황을 깊이 이해',
      '현명한 판단과 조언',
      '초연한 태도로 인한 신뢰성',
      '다양한 관점에서의 이해'
    ],
    shadows: [
      '과도한 거리감과 냉담함',
      '깊이 있는 관계 형성 어려움',
      '참여하지 않음으로 인한 외로움',
      '사람들이 느끼는 냉담함',
      '관찰자의 위치에만 머물기',
      '진정한 연결의 부재'
    ],
    developmentTips: `당신의 거리감이 필요할 때도 있지만, 때로는 그 거리를 좁혀보세요. 관찰자에서 참여자가 되는 경험을 해보세요. 당신의 객관성이 없어지지는 않을 것입니다. 오히려 당신은 더 깊은 이해를 얻을 수 있습니다. 당신의 지혜는 혼자만의 것이 아닐 수도 있습니다.`,
    relationshipStyleKo: '관계에서 한 발 떨어져 관찰합니다. 깊은 통찰력이 있지만 가까워지기 어려울 수 있습니다.',
    relationshipStyleEn: 'Observes from a step back in relationships. Has deep insight but may be hard to get close to.',
    workStyleKo: '객관적인 시각으로 상황을 파악합니다. 참여보다 관찰을 선호하여 팀워크에서 거리감이 느껴질 수 있습니다.',
    workStyleEn: 'Understands situations with objective perspective. Prefers observation over participation, which may create distance in teamwork.',
    stressResponseKo: '스트레스 상황에서 더욱 거리를 둡니다. 과도한 고립을 피하고 연결을 유지하세요.',
    stressResponseEn: 'Creates more distance under stress. Avoid excessive isolation and maintain connections.',
    developmentAreasKo: '관찰자에서 참여자가 되는 경험을 해보세요. 객관성을 잃지 않으면서도 더 깊은 연결이 가능합니다.',
    developmentAreasEn: 'Try becoming a participant instead of just an observer. Deeper connections are possible without losing objectivity.'
  },
  'hidden-rebel': {
    shadow: 'hidden-rebel',
    typeCode: '#EA580C',
    title: '숨겨진 반항자 (Hidden Rebel)',
    summary: '순응하는 척하지만 내면에는 반항심이 타오르는 당신. 당신의 저항은 조용합니다.',
    mainDescription: `당신의 섀도우는 억제된 반항입니다. 스트레스를 받으면 갑자기 모든 걸 내려놓고 싶어지고, 계획되지 않은 반항심이 튀어나올 때가 있습니다. 당신은 겉으로는 순응하지만 내면에서는 끊임없이 저항합니다. 당신의 반항은 격렬하지 않지만 깊고, 당신이 정말 싫어하는 것이 있을 때 당신은 예측 불가능해집니다. 당신은 조용한 혁명가이며, 당신의 저항은 누군가의 기대를 깨뜨립니다.`,
    darkside: `당신의 어두운 면은 무책임한 도피입니다. 당신이 반항심을 억제했다가 갑자기 모든 것을 내려놓을 때, 주변 사람들은 혼란스러워합니다. 당신의 저항은 때때로 파괴적일 수 있고, 당신 자신도 그 결과를 통제할 수 없을 수 있습니다. 당신의 자유를 위한 투쟁은 때로 타인을 상처 입힙니다.`,
    innerTruth: `당신의 진실은 이것입니다: 당신은 자유를 갈구합니다. 당신이 순응하는 것은 현실적인 선택이지만, 그것이 당신을 죽이고 있습니다. 당신의 반항은 정당한 필요이고, 당신은 자신의 진정한 모습으로 살 수 있는 삶을 원합니다. 하지만 그 대가가 무엇일지 알기에 당신은 망설입니다.`,
    strengths: [
      '규범에 얽매이지 않는 독립성',
      '진정한 자신을 지키려는 의지',
      '관습에 도전하는 용기',
      '억압에 저항하는 힘',
      '변화를 이끌 수 있는 에너지',
      '틀에 박힌 삶을 거부하는 선택'
    ],
    shadows: [
      '갑작스러운 도피 충동',
      '책임 회피의 경향',
      '예측 불가능한 행동',
      '관계의 급작스러운 파괴',
      '타인에 대한 무책임함',
      '자기 파괴적 선택'
    ],
    developmentTips: `당신의 반항심을 무시하지 마세요. 하지만 그것을 파괴적이지 않은 방식으로 표현해보세요. 당신이 정말 원하는 자유가 무엇인지 깊이 생각해보세요. 갑작스럽게 모든 것을 내려놓기 전에, 천천히 변화를 만들어보세요. 당신의 저항은 정당하지만, 책임감 있는 선택도 가능합니다.`,
    relationshipStyleKo: '순응하는 척하지만 내면에는 반항심이 있습니다. 갑작스러운 변화로 상대를 당황하게 할 수 있습니다.',
    relationshipStyleEn: 'Appears compliant but has inner rebellion. May surprise partner with sudden changes.',
    workStyleKo: '규범을 따르는 듯하지만 내면에서는 저항합니다. 갑작스러운 결정으로 팀에 혼란을 줄 수 있습니다.',
    workStyleEn: 'Seems to follow norms but resists internally. Sudden decisions may cause team confusion.',
    stressResponseKo: '스트레스가 쌓이면 갑자기 모든 것을 내려놓고 싶어집니다. 작은 반항을 통해 압력을 해소하세요.',
    stressResponseEn: 'Accumulated stress may trigger the urge to abandon everything. Release pressure through small rebellions.',
    developmentAreasKo: '반항심을 파괴적이지 않은 방식으로 표현하세요. 천천히 변화를 만들어가는 것이 더 효과적입니다.',
    developmentAreasEn: 'Express rebellion in non-destructive ways. Gradual change is more effective.'
  },
  'silent-protector': {
    shadow: 'silent-protector',
    typeCode: '#7C2D12',
    title: '말 없는 보호자 (Silent Protector)',
    summary: '말하지 않고 지키는 당신. 당신의 깊은 감정은 보호 욕구로 표현됩니다.',
    mainDescription: `당신의 섀도우는 무언의 헌신입니다. 말하지 않아도 이해해주길 바라는 마음이 있고, 내 감정은 깊지만 그 대부분을 숨깁니다. 당신은 누군가를 보호하려는 마음으로 움직이지만, 그것을 말로 표현하지 않습니다. 당신의 보호는 조용하지만 견고하고, 당신은 자신의 감정을 감시하면서 남을 지킵니다. 당신의 도움은 요청받지 않은 것일 수도 있고, 당신의 헌신은 감사받지 못할 수도 있습니다.`,
    darkside: `당신의 어두운 면은 기대와 실망입니다. 당신이 말하지 않고 지킬 때, 상대는 당신의 의도를 모를 수 있습니다. 당신의 헌신이 감사받지 못할 때, 당신은 깊은 상처를 받습니다. 당신의 보호가 간섭으로 느껴질 수도 있고, 당신의 헌신이 부담이 될 수도 있습니다.`,
    innerTruth: `당신의 진실은 이것입니다: 당신은 매우 깊은 감정을 가진 사람입니다. 당신의 보호 욕구는 사랑에서 비롯되었지만, 때로는 통제로 변할 수 있습니다. 당신이 말하지 않으면 상대도 당신을 이해할 수 없습니다. 당신은 당신의 감정을 표현할 권리가 있습니다.`,
    strengths: [
      '진정한 보호 본능',
      '조용한 헌신과 지지',
      '상대의 필요를 직감적으로 파악',
      '신뢰할 수 있는 태도',
      '행동으로 표현하는 사랑',
      '깊은 감정 이해'
    ],
    shadows: [
      '표현되지 않은 감정의 축적',
      '기대와 현실의 괴리',
      '헌신이 부담으로 변하기',
      '상대의 자유를 제한할 수 있음',
      '감정 표현의 부족으로 인한 거리감',
      '자신도 돌봄받아야 함을 잊기'
    ],
    developmentTips: `당신의 보호 욕구는 아름답습니다. 하지만 때로는 말로도 표현해보세요. 당신이 느끼는 것을 상대에게 알리세요. 당신의 헌신이 진정한 감정이 되려면, 상대가 그것을 이해해야 합니다. 당신도 보호받을 수 있다는 것을 기억하세요. 당신은 혼자가 아닙니다.`,
    relationshipStyleKo: '말없이 행동으로 상대를 보호합니다. 헌신적이지만 자신의 감정을 표현하지 않아 오해를 받을 수 있습니다.',
    relationshipStyleEn: 'Protects partner through actions without words. Devoted but may be misunderstood by not expressing own emotions.',
    workStyleKo: '묵묵히 팀을 지원하고 보호합니다. 헌신이 인정받지 못할 때 상처를 받을 수 있습니다.',
    workStyleEn: 'Silently supports and protects the team. May be hurt when devotion is not recognized.',
    stressResponseKo: '스트레스 상황에서도 다른 사람을 먼저 챙깁니다. 자신의 감정도 돌보는 것이 중요합니다.',
    stressResponseEn: 'Takes care of others first even under stress. It\'s important to also care for your own emotions.',
    developmentAreasKo: '자신의 감정과 필요를 말로 표현하세요. 보호받을 자격도 있다는 것을 기억하세요.',
    developmentAreasEn: 'Express your emotions and needs in words. Remember you also deserve to be protected.'
  }
};

export function getShadowPersonaProfile(maskedScore: number, stormScore: number, flameScore: number, visionaryScore: number, rebelScore: number, protectorScore: number): ShadowPersonaProfile | null {
  const scores = {
    'masked-strategist': maskedScore,
    'quiet-storm': stormScore,
    'buried-flame': flameScore,
    'detached-visionary': visionaryScore,
    'hidden-rebel': rebelScore,
    'silent-protector': protectorScore
  };

  let maxShadow = 'masked-strategist';
  let maxScore = maskedScore;

  if (stormScore > maxScore) {
    maxShadow = 'quiet-storm';
    maxScore = stormScore;
  }
  if (flameScore > maxScore) {
    maxShadow = 'buried-flame';
    maxScore = flameScore;
  }
  if (visionaryScore > maxScore) {
    maxShadow = 'detached-visionary';
    maxScore = visionaryScore;
  }
  if (rebelScore > maxScore) {
    maxShadow = 'hidden-rebel';
    maxScore = rebelScore;
  }
  if (protectorScore > maxScore) {
    maxShadow = 'silent-protector';
    maxScore = protectorScore;
  }

  return shadowpersonaProfiles[maxShadow] || null;
}
