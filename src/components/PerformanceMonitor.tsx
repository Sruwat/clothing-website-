import React, { useEffect } from 'react';

interface PerformanceMonitorProps {
  pageName: string;
}

export function PerformanceMonitor({ pageName }: PerformanceMonitorProps) {
  useEffect(() => {
    const startTime = performance.now();
    
    const handleLoad = () => {
      const loadTime = performance.now() - startTime;
      
      // Only log in development mode
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Performance] ${pageName} loaded in ${loadTime.toFixed(2)}ms`);
        
        // Warn if page takes too long to load
        if (loadTime > 3000) {
          console.warn(`[Performance] ${pageName} took ${loadTime.toFixed(2)}ms to load - consider optimization`);
        }
      }
    };

    // Monitor component mount time
    const timeout = setTimeout(handleLoad, 0);
    
    return () => {
      clearTimeout(timeout);
    };
  }, [pageName]);

  return null; // This component doesn't render anything
}