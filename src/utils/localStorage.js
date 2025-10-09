/* eslint-disable consistent-return */
class Storage {
  static set(key, value) {
    if (typeof window === 'undefined') return;

    try {
      const json = JSON.stringify(value, getCircularReplacer());
      localStorage.setItem(key, json);
    } catch (error) {
      console.error('Storage.set error:', error);
    }
  }

  static get(key) {
    if (typeof window === 'undefined') return null;

    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Storage.get error:', error);
      return null;
    }
  }

  static clear(key) {
    if (typeof window === 'undefined') return;

    if (key) localStorage.removeItem(key);
    else localStorage.clear();
  }
}

// helper to avoid circular JSON errors
function getCircularReplacer() {
  const seen = new WeakSet();
  return (key, value) => {
    if (typeof value === 'object' && value !== null) {
      if (seen.has(value)) return;
      seen.add(value);
    }
    return value;
  };
}

export default Storage;
