import { useEffect, useState } from 'react';
import { Button } from '@/app/components/ui/button';

interface TimeLeft {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownSection() {
  const calculateTimeLeft = (): TimeLeft => {
    // Set target date to 2 months and 19 days from now
    const now = new Date();
    const target = new Date(now);
    target.setMonth(target.getMonth() + 2);
    target.setDate(target.getDate() + 19);
    
    const difference = target.getTime() - new Date().getTime();
    
    if (difference > 0) {
      const totalDays = Math.floor(difference / (1000 * 60 * 60 * 24));
      const months = Math.floor(totalDays / 30);
      const days = totalDays % 30;
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      
      return { months, days, hours, minutes, seconds };
    }
    
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="countdown" className="relative py-20">
      <div className="container mx-auto px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">The Countdown</h2>
        <p className="text-gray-400 mb-8">A new dark fantasy saga is awakening soon.</p>

        <div className="flex justify-center gap-8 mb-8">
          <div className="bg-purple-900/30 border border-purple-600/50 rounded-lg p-8 min-w-[160px]">
            <div className="text-5xl font-bold text-purple-400">{timeLeft.months}</div>
            <div className="text-sm text-gray-400 mt-2">Months</div>
          </div>
          <div className="bg-purple-900/30 border border-purple-600/50 rounded-lg p-8 min-w-[160px]">
            <div className="text-5xl font-bold text-purple-400">{timeLeft.days}</div>
            <div className="text-sm text-gray-400 mt-2">Days</div>
          </div>
        </div>

        <Button className="bg-purple-600 hover:bg-purple-700 px-8">
          Get Notified
        </Button>
      </div>
    </section>
  );
}