export interface TrueColorQuestion {
  id: number;
  question: string;
  color: 'orange' | 'green' | 'blue' | 'gold';
}

export const truecolorQuestions: TrueColorQuestion[] = [
  { id: 1, question: '새로운 일을 시작할 때, 계획보다 일단 움직여보는 편이다', color: 'orange' },
  { id: 2, question: '문제를 보면 감정보다 구조와 원리를 먼저 생각한다', color: 'green' },
  { id: 3, question: '사람들의 분위기나 감정 변화를 빨리 눈치챈다', color: 'blue' },
  { id: 4, question: '정해진 규칙이 있을 때 마음이 편해진다', color: 'gold' },
  { id: 5, question: '시간표 없이 움직이는 게 더 자연스럽다', color: 'orange' },
  { id: 6, question: '누군가 질문하면, 감정보다 사실과 논리를 우선 설명한다', color: 'green' },
  { id: 7, question: '일정이 조금만 어긋나도 신경 쓰인다', color: 'gold' },
  { id: 8, question: '갈등 상황에서 "누가 상처받는지"를 먼저 고려한다', color: 'blue' },
  { id: 9, question: '갑작스러운 변화가 오히려 흥미롭다', color: 'orange' },
  { id: 10, question: '결정을 내리기 전 최대한 많은 정보를 모으고 싶다', color: 'green' },
  { id: 11, question: '타인의 감정과 관계가 조화로울 때 안정감을 느낀다', color: 'blue' },
  { id: 12, question: '반복되는 루틴이 오히려 안정감을 준다', color: 'gold' },
  { id: 13, question: '속도감 있게 움직이면서 성취감을 느낀다', color: 'orange' },
  { id: 14, question: '논리적으로 맞지 않으면 받아들이기 어렵다', color: 'green' },
  { id: 15, question: '해야 할 일들이 정리되어 있으면 마음이 편하다', color: 'gold' },
  { id: 16, question: '누군가 슬퍼하거나 힘들어하면 자연스럽게 감정이 따라온다', color: 'blue' }
];
