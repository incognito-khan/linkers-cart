'use client';
import React, { useEffect, useState } from 'react';

export default function Timer({ targetDate }) {
  const calculateTimeLeft = () => {
    const diff = new Date(targetDate).getTime() - Date.now();
    return {
      days: Math.max(Math.floor(diff / (1000 * 60 * 60 * 24)), 0),
      hours: Math.max(Math.floor((diff / (1000 * 60 * 60)) % 24), 0),
      minutes: Math.max(Math.floor((diff / (1000 * 60)) % 60), 0),
      seconds: Math.max(Math.floor((diff / 1000) % 60), 0),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const box = (label, value) => (
    <div className="text-center">
      <div className="bg-white text-purple-600 font-bold text-lg w-16 h-10 flex items-center justify-center rounded-md shadow">
        {value}
      </div>
      <div className="text-xs text-white uppercase mt-1">{label}</div>
    </div>
  );

  return (
    <div className="bg-[#6d62ff] p-4 rounded-xl flex flex-col items-center space-y-4">
        <img src="https://opencart4.magentech.com/themes/so_xtore/extension/so_xtore/catalog/view/template/images/icon/icon-clock.png" alt="" />
      {box('Days', timeLeft.days)}
      {box('Hours', timeLeft.hours)}
      {box('Minutes', timeLeft.minutes)}
      {box('Seconds', timeLeft.seconds)}
    </div>
  );
}
