import { useState, useEffect } from "react";

const useCountdown = (targetDate) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateCountdown = () => {
      const nowUtc = new Date(); // Current UTC time
      const nowMuscat = new Date(
        nowUtc.toLocaleString("en-US", { timeZone: "Asia/Muscat" }) // Convert to Muscat time
      );

      const targetUtc = new Date(targetDate); // Target UTC time
      const targetMuscat = new Date(
        targetUtc.toLocaleString("en-US", { timeZone: "Asia/Muscat" }) // Convert to Muscat time
      );

      const diffMs = targetMuscat - nowMuscat; // Time difference in milliseconds

      if (diffMs <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
};

export default useCountdown;