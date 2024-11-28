import { timeZone } from 'src/server/http';

// ----------------------------------------------------------------------

export function useValidateCache(cachedTime) {
  if (!cachedTime) return false;

  const cachedDate = new Date(cachedTime);

  const currentDateNormalDate = new Date();
  const currentDate = new Date(currentDateNormalDate.toLocaleString('en-US', { timeZone }));

  const timeDifferenceInHours = Math.abs((currentDate - cachedDate) / (1000 * 60 * 60));

  return timeDifferenceInHours < 1;
}

// state.cache[action.meta.arg.state?.module] = {
//   cachedTime: currentDate.toISOString(),
//   banners: action.payload?.banners?.filter((item) => item.position === 'MAIN'),
// };
// const currentDateNormalDate = new Date();
// const currentDate = new Date(currentDateNormalDate.toLocaleString('en-US', { timeZone }));
