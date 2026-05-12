'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, CalendarCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { dataService } from '@/lib/data-service';

const DAYS = ['一', '二', '三', '四', '五', '六', '日'];
const HABITS = [
  { id: 1, name: '晨跑 5km', icon: '🏃', color: 'bg-orange-500', shadow: 'shadow-orange-200' },
  { id: 2, name: '深度工作', icon: '🧠', color: 'bg-blue-500', shadow: 'shadow-blue-200' },
  { id: 3, name: '阅读打卡', icon: '📚', color: 'bg-purple-500', shadow: 'shadow-purple-200' },
  { id: 4, name: '冥想时刻', icon: '🧘', color: 'bg-emerald-500', shadow: 'shadow-emerald-200' },
];

export function DailyHabit() {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dataService.fetchData().then(data => {
      if (data && data.habits && data.habits.completed) {
        setCompleted(data.habits.completed);
      }
      setLoading(false);
    });
  }, []);

  const toggleHabit = async (habitId: number, dayIndex: number) => {
    const key = `${habitId}-${dayIndex}`;
    const newCompleted = { ...completed, [key]: !completed[key] };
    setCompleted(newCompleted);
    
    const currentData = await dataService.fetchData();
    await dataService.updateData({
      ...currentData,
      habits: { ...currentData.habits, completed: newCompleted }
    });
  };

  if (loading) return <div className="h-full flex items-center justify-center text-neutral-400">Loading...</div>;

  return (
    <div className="h-full bg-white rounded-3xl border border-neutral-100 p-5 shadow-sm hover:shadow-md transition-shadow duration-300 w-full max-w-5xl mx-auto flex flex-col justify-center">
      <div className="w-full max-w-3xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                <CalendarCheck size={18} />
            </div>
            <h2 className="text-lg font-bold text-neutral-800 tracking-tight">习惯养成</h2>
        </div>
        
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-[minmax(120px,180px)_repeat(7,minmax(0,1fr))] items-center gap-3 mb-1 px-1">
            <div />
            {DAYS.map((d, i) => (
              <span key={i} className="text-[11px] text-neutral-400 text-center font-bold">{d}</span>
            ))}
          </div>

          {HABITS.map((habit) => (
            <div key={habit.id} className="grid grid-cols-[minmax(120px,180px)_repeat(7,minmax(0,1fr))] items-center gap-3 group p-2 rounded-xl hover:bg-neutral-50/50 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xl bg-white w-10 h-10 flex items-center justify-center rounded-xl border border-neutral-100 shadow-sm group-hover:scale-110 transition-transform duration-300">{habit.icon}</span>
                <span className="text-sm text-neutral-700 font-bold truncate">{habit.name}</span>
              </div>
              
              {DAYS.map((_, dayIndex) => {
                const isCompleted = completed[`${habit.id}-${dayIndex}`];
                return (
                  <motion.button
                    key={dayIndex}
                    whileTap={{ scale: 0.8 }}
                    onClick={() => toggleHabit(habit.id, dayIndex)}
                    className={cn(
                      "aspect-square rounded-full flex items-center justify-center transition-all duration-300 border shadow-sm mx-auto w-8 h-8 md:w-10 md:h-10",
                      isCompleted 
                        ? `${habit.color} border-transparent ${habit.shadow} shadow-md` 
                        : "bg-white border-neutral-100 hover:border-indigo-200 hover:bg-indigo-50"
                    )}
                  >
                    {isCompleted && <Check size={14} className="text-white" strokeWidth={4} />}
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
