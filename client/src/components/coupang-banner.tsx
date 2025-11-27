import { useEffect } from 'react';

export function CoupangBanner() {
  useEffect(() => {
    // 데스크톱에서만 로드
    if (typeof window === 'undefined' || window.innerWidth <= 768) {
      return;
    }

    // Coupang 스크립트 로드
    const script = document.createElement('script');
    script.src = 'https://ads-partners.coupang.com/js/base.js';
    script.async = true;
    script.onload = () => {
      // 스크립트 로드 후 위젯 렌더링
      if (window.coupangSetup) {
        (window as any).coupangSetup();
      }
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // 모바일에서는 렌더링하지 않음
  if (typeof window !== 'undefined' && window.innerWidth <= 768) {
    return null;
  }

  return (
    <>
      {/* 왼쪽 배너 */}
      <div 
        style={{
          position: 'fixed',
          left: '15px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 9999,
        }}
        data-testid="coupang-banner-left"
      >
        <div 
          data-coupang-product-id="930335"
          data-coupang-widget-id="carousel"
          data-coupang-tracking-code="AF0734094"
          data-coupang-subid=""
          data-coupang-width="140"
          data-coupang-height="680"
        />
        <p style={{
          width: '140px',
          fontSize: '9px',
          color: '#666',
          textAlign: 'center',
          lineHeight: 1.3,
          marginTop: '4px',
          wordBreak: 'keep-all',
        }}>
          이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
        </p>
      </div>

      {/* 오른쪽 배너 */}
      <div 
        style={{
          position: 'fixed',
          right: '15px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 9999,
        }}
        data-testid="coupang-banner-right"
      >
        <div 
          data-coupang-product-id="930335"
          data-coupang-widget-id="carousel"
          data-coupang-tracking-code="AF0734094"
          data-coupang-subid=""
          data-coupang-width="140"
          data-coupang-height="680"
        />
        <p style={{
          width: '140px',
          fontSize: '9px',
          color: '#666',
          textAlign: 'center',
          lineHeight: 1.3,
          marginTop: '4px',
          wordBreak: 'keep-all',
        }}>
          이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
        </p>
      </div>
    </>
  );
}
