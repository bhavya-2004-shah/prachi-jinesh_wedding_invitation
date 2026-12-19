import { useEffect, useState } from "react";

interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(targetTime: number): CountdownValue {
  let remainingSeconds = Math.max(0, Math.floor((targetTime - Date.now()) / 1000));
  const days = Math.floor(remainingSeconds / 86_400);
  remainingSeconds -= days * 86_400;
  const hours = Math.floor(remainingSeconds / 3_600);
  remainingSeconds -= hours * 3_600;
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds - minutes * 60;

  return { days, hours, minutes, seconds };
}

export function useCountdown(dateTime: string): CountdownValue {
  const targetTime = new Date(dateTime).getTime();
  const [countdown, setCountdown] = useState(() => getCountdown(targetTime));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(targetTime));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetTime]);

  return countdown;
}
