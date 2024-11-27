import { timeZone } from 'src/server/http';

// ----------------------------------------------------------------------

export function useValidateCache(cachedTime) {
  if (!cachedTime) return false;

  const cachedDate = new Date(cachedTime);

  const currentDateNormalDate = new Date();
  const currentDate = new Date(currentDateNormalDate.toLocaleString('en-US', { timeZone }));

  const timeDifferenceInHours = Math.abs((currentDate - cachedDate) / (1000 * 60 * 60));

  return timeDifferenceInHours < 1;
  // const currentDateNormalDate = new Date();

  // const currentDate = new Date(currentDateNormalDate.toLocaleString('en-US', { timeZone }));
  // const cachedTimer = cachedTime;

  // const timeDifferenceInHours = cachedTimer
  //   ? Math.abs((currentDate - cachedTimer) / (1000 * 60 * 60))
  //   : null;

  // const isCacheValid = timeDifferenceInHours !== null && timeDifferenceInHours < 1;

  // return isCacheValid;
}
