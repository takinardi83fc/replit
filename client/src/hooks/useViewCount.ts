import { useEffect, useState } from 'react';

export function useViewCount() {
  const [viewCount, setViewCount] = useState(0);

  useEffect(() => {
    const incrementView = async () => {
      try {
        const response = await fetch('/api/views/increment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        
        if (response.ok) {
          const data = await response.json();
          setViewCount(data.viewCount);
        } else {
          // Fallback to GET if POST fails
          const getResponse = await fetch('/api/views');
          if (getResponse.ok) {
            const data = await getResponse.json();
            setViewCount(data.viewCount);
          }
        }
      } catch (error) {
        console.error('Failed to fetch view count:', error);
        // Still show something if network fails
        const cachedCount = parseInt(localStorage.getItem('cachedViewCount') || '0', 10);
        setViewCount(cachedCount);
      }
    };

    incrementView();
  }, []);

  // Cache the view count locally for offline fallback
  useEffect(() => {
    if (viewCount > 0) {
      localStorage.setItem('cachedViewCount', viewCount.toString());
    }
  }, [viewCount]);

  return viewCount;
}
