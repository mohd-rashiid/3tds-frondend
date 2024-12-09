import Cookies from 'js-cookie';

import { frontEndUrl } from 'src/server/http';

/**
 * Save data to cookies with a timestamp.
 * @param {string} key - The key to store in the cookie.
 * @param {any} data - The data to store.
 */

export const saveToCookies = (key, data) => {
  try {
    const timestamp = new Date().getTime(); // Get the current timestamp
    const payload = { ...data, timestamp }; // Combine data with timestamp

    const TWO_HOURS_IN_DAYS = 2 / 24; // Two hours as days
    Cookies.set(key, JSON.stringify(payload), {
      expires: TWO_HOURS_IN_DAYS,
      domain: frontEndUrl,
      secure: true,
    }); // Set the cookie
  } catch (error) {
    console.error('Error saving cookie:', error);
  }
};

/**
 * Get data from cookies if valid within the given time threshold.
 * @param {string} key - The key to retrieve from the cookie.
 * @param {number} expiryThreshold - The time threshold in milliseconds.
 * @returns {any|null} - The cached data or null if expired.
 */

export const getFromCookies = (key) => {
  const expiryThreshold = 60 * 60 * 1000;
  const cookie = Cookies.get(key);
  if (!cookie) return null;

  const parsedCookie = JSON.parse(cookie);
  const currentTime = new Date().getTime();

  if (currentTime - parsedCookie.timestamp < expiryThreshold) {
    return parsedCookie; // Return cached data if valid
  }

  // If data is expired, return null
  return null;
};
