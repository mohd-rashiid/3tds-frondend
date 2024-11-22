import { useEffect } from 'react';

const usePrefetchRoutes = (routes, delayTime = 3000, startDelay = 0) => {
  useEffect(() => {
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const prefetchRoutes = async () => {
      await Promise.all(
        routes.map(async (route) => {
          try {
            const response = await fetch(route, { method: 'GET', cache: 'force-cache' });
            if (response?.status === 200) {
              console.log(`Successfully fetched ${route}`);
              await delay(delayTime);
            } else {
              console.error(`Failed to fetch ${route}, status: ${response?.status}`);
            }
          } catch (error) {
            console.error(`Failed to prefetch ${route}`, error);
          }
        })
      );
    };

    const timer = setTimeout(prefetchRoutes, startDelay);
    return () => clearTimeout(timer);
  }, [routes, delayTime, startDelay]);
};

export default usePrefetchRoutes;
