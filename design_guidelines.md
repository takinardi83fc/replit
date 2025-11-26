# Design Guidelines for "LET ME KNOW ME" Self-Discovery Test Hub

## Design Approach
**Reference-Based Approach**: Drawing inspiration from gentle, user-friendly psychology/wellness platforms with pastel aesthetics and card-based navigation systems.

## Core Design Principles
- **Aesthetic**: Pastel-toned, cute and calm, non-overwhelming
- **Purpose**: Hub page for multiple personality/aptitude tests with clear navigation
- **Language**: Korean text throughout
- **Responsiveness**: Optimized for both mobile and desktop viewing

## Typography
- **Font Family**: Korean system fonts stack
  - `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`
- **Hierarchy**:
  - Logo/Site Title: Large, bold weight
  - Section Headings: Medium-large, semi-bold
  - Card Titles: Medium, semi-bold
  - Descriptions: Regular weight, slightly smaller
  - Footer Text: Small, regular weight

## Layout System
- **Spacing**: Use Tailwind units of 4, 6, 8, 12, 16, 20 (e.g., p-4, p-8, p-12, p-20)
- **Container**: Max-width centered container with generous padding
- **Card Border Radius**: 18px for main cards
- **Shadows**: Soft shadows on cards, enhanced on hover

## Color Palette (Reference Only - No Implementation)
The design uses soft pastel tones throughout:
- Very light pastels for header backgrounds
- Slightly deeper pastel for page background
- White cards with subtle shadows
- Pastel circular backgrounds for test card icons
- Footer uses slightly deeper pastel than main background

## Component Library

### Header Section
- Site logo/title: "LET ME KNOW ME" - prominent, centered or left-aligned
- Subtitle: "나를 알아보는 테스트 실험실"
- Secondary subtitle: "MBTI · 음양오행 · 사주 · 직업 · 성향 테스트까지 한 곳에"
- Generous vertical padding and margin
- Not fixed - scrolls naturally with page

### Introduction Card
- Large white card with rounded corners (18px)
- Centered on page with max-width constraint
- Heading: "오늘, 나는 어떤 사람일까?"
- 1-2 paragraph description:
  - "나를 이해하는 가장 쉬운 방법은 질문을 통해 나를 바라보는 거예요."
  - "LET ME KNOW ME에서는 MBTI, 음양오행, 사주, 직업적합도, 에니어그램 테스트로 나를 여러 각도에서 살펴볼 수 있어요."

### Test Cards Grid
- **Layout**: 2-3 column grid on desktop, 1 column on mobile
- **Card Structure** (each card contains):
  - Circular icon area with pastel background containing emoji or simple icon
  - Test name (bold, prominent)
  - One-line description
  - "테스트 하러가기" button

**Six Test Cards**:
1. **MBTI 테스트**: "16가지 성격유형으로 나를 분석해보는 기본 심리테스트"
2. **음양오행 테스트**: "나의 오행 밸런스를 알아보고 성향을 체크해보세요"
3. **사주 테스트**: "태어난 날로 보는 나의 기질과 기본 운"
4. **직업 적합도 테스트**: "내 성향에 딱 맞는 직업 스타일 찾기"
5. **에니어그램 테스트**: "9가지 성격 유형으로 보는 나의 깊은 성향"
6. **더 많은 테스트 준비 중**: "곧 더 많은 자기이해 컨텐츠가 추가될 예정이에요" (inactive/coming soon state)

### Footer
- Simple footer section with slightly deeper pastel background
- Primary text: "LET ME KNOW ME · 나를 알아보는 실험실"
- Disclaimer (smaller font): "본 서비스의 테스트 결과는 참고용이며, 중요한 결정은 전문가와 상의해주세요."

## Interactions & Animations
- **Card Hover**: Lift effect (translate up slightly) with enhanced shadow
- **Button Hover**: Subtle darkening of button background
- **Transitions**: Smooth, gentle animations (0.3s ease)
- **Overall Feel**: Soft, non-jarring interactions that maintain the calm aesthetic

## Responsive Behavior
- **Desktop**: 2-3 column grid, generous spacing
- **Tablet**: 2 column grid
- **Mobile**: Single column stack, maintained padding for breathing room
- All cards maintain consistent spacing and proportions across breakpoints

## Images
No hero images or photography required for this design. The visual appeal comes from:
- Pastel color palette
- Emoji or simple icon graphics within circular backgrounds on test cards
- Clean typography and generous whitespace
- Soft shadows and rounded corners