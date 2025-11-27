import { useEffect, useState } from 'react';

export function useViewCount() {
  const [viewCount, setViewCount] = useState(0);

  useEffect(() => {
    const count = parseInt(localStorage.getItem('viewCount') || '0', 10);
    const newCount = count + 1;
    localStorage.setItem('viewCount', newCount.toString());
    setViewCount(newCount);
  }, []);

  return viewCount;
}
