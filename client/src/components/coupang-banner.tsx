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

  // 모바일: 하단 고정 배너
  if (isMobile) {
    return (
      <div 
        style={{
          position: 'fixed',
          bottom: '0',
          left: '0',
          right: '0',
          height: '110px',
          backgroundColor: 'rgba(255, 255, 255, 1)',
          borderTop: '1px solid #e0e0e0',
          zIndex: 99999,
          overflow: 'visible',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
          pointerEvents: 'none',
        }}
        data-testid="coupang-banner-mobile"
      >
        <div style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '8px 8px 0 8px',
          pointerEvents: 'auto',
          minHeight: '80px',
        }}>
          <iframe 
            src="https://ads-partners.coupang.com/widgets.html?id=930335&template=carousel&trackingCode=AF0734094&subId=&width=320&height=80&tsource=" 
            width="320" 
            height="80" 
            frameBorder="0" 
            scrolling="no"
            style={{ 
              border: 'none', 
              pointerEvents: 'auto', 
              display: 'block',
              visibility: 'visible',
              opacity: 1
            }}
          />
        </div>
        <p style={{
          fontSize: '8px',
          color: '#888',
          textAlign: 'center',
          padding: '4px 8px',
          lineHeight: 1.2,
          wordBreak: 'keep-all',
          pointerEvents: 'none',
        }}>
          이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
        </p>
      </div>
    );
  }

  // PC: 좌우 배너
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
          src="https://ads-partners.coupang.com/widgets.html?id=945960&template=carousel&trackingCode=AF0734094&subId=&width=140&height=680&tsource=" 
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
