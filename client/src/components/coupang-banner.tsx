import { useEffect, useState } from 'react';

export function CoupangBanner() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 모바일에서는 배너 렌더링 안 함
  if (isMobile) {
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
        <iframe 
          src="https://ads-partners.coupang.com/widgets.html?id=930335&template=carousel&trackingCode=AF0734094&subId=&width=140&height=680&tsource=" 
          width="140" 
          height="680" 
          frameBorder="0" 
          scrolling="no"
          style={{ border: 'none' }}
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
        <iframe 
          src="https://ads-partners.coupang.com/widgets.html?id=930335&template=carousel&trackingCode=AF0734094&subId=&width=140&height=680&tsource=" 
          width="140" 
          height="680" 
          frameBorder="0" 
          scrolling="no"
          style={{ border: 'none' }}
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
