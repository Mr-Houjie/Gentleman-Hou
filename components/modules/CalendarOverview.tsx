'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { dataService, DataStructure } from '@/lib/data-service';

// Generate calendar days for current month (Feb 2026)
const DAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const CALENDAR_DATA = Array.from({ length: 35 }, (_, i) => {
  const day = i - 2; // Start from previous month end
  if (day <= 0) return { day: 31 + day, current: false, type: 'prev' };
  if (day > 28) return { day: day - 28, current: false, type: 'next' };
  return { day, current: true, type: 'current' };
});

const DAILY_QUOTE = {
  text: "知之者不如好之者，好之者不如乐之者。",
  author: "孔子",
  source: "《论语·雍也》"
};

export function CalendarOverview() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [events, setEvents] = useState<DataStructure['events']>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dataService.fetchData().then(data => {
      if (data && data.events) {
        setEvents(data.events);
      }
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="h-full flex items-center justify-center text-neutral-400">Loading...</div>;

  return (
    <div className="h-full w-full bg-white/50 backdrop-blur-sm rounded-3xl border border-white/60 shadow-sm overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-neutral-100/50">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-neutral-100">
            <CalendarIcon className="text-indigo-600" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-800 tracking-tight">2026年 2月</h2>
            <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium">
              <Clock size={14} />
              <span>丙午年 · 马年</span>
            </div>
          </div>
        </div>
        
        {/* Quote Module - Centered in Header */}
        <div className="hidden md:flex flex-col items-center justify-center absolute left-1/2 -translate-x-1/2 top-6 max-w-md w-full px-4">
          <div className="flex items-start gap-2 text-neutral-400">
            <Quote size={12} className="rotate-180 flex-shrink-0 mt-1" />
            <p className="text-sm font-medium text-neutral-600 text-center leading-relaxed font-serif">
              {DAILY_QUOTE.text}
            </p>
            <Quote size={12} className="flex-shrink-0 mt-1" />
          </div>
          <p className="text-[10px] text-neutral-400 mt-1 font-medium tracking-wider uppercase">
             — {DAILY_QUOTE.author} {DAILY_QUOTE.source}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white rounded-xl transition-colors border border-transparent hover:border-neutral-100 text-neutral-500 hover:text-indigo-600">
            <ChevronLeft size={20} />
          </button>
          <button className="px-4 py-2 bg-white border border-neutral-100 rounded-xl text-sm font-bold text-neutral-700 hover:bg-neutral-50 transition-colors">
            今天
          </button>
          <button className="p-2 hover:bg-white rounded-xl transition-colors border border-transparent hover:border-neutral-100 text-neutral-500 hover:text-indigo-600">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 border-b border-neutral-100/50">
          {DAYS.map((day) => (
            <div key={day} className="py-3 text-center text-xs font-bold text-neutral-400 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="flex-1 grid grid-cols-7 grid-rows-5">
          {CALENDAR_DATA.map((date, index) => {
            const isToday = date.day === 7 && date.current; // Mock today
            const hasEvent = date.current && events.find(e => e.day === date.day);
            
            return (
              <div 
                key={index}
                onClick={() => date.current && setSelectedDay(date.day)}
                className={cn(
                  "relative border-r border-b border-neutral-100/50 p-2 transition-all duration-200 group hover:bg-white/60",
                  !date.current && "bg-neutral-50/50 text-neutral-300",
                  date.current && "cursor-pointer",
                  selectedDay === date.day && "bg-indigo-50/30"
                )}
              >
                <div className="flex items-start justify-between">
                  <span className={cn(
                    "text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full transition-colors",
                    isToday ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" : 
                    date.current ? "text-neutral-700 group-hover:text-indigo-600 group-hover:bg-indigo-50" : "text-neutral-300"
                  )}>
                    {date.day}
                  </span>
                  {hasEvent && (
                    <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 ring-2 ring-white" />
                  )}
                </div>

                {/* Event Preview */}
                <div className="mt-2 space-y-1">
                  {date.current && events.filter(e => e.day === date.day).map((event, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "text-[10px] font-bold px-2 py-1 rounded-md text-white truncate shadow-sm",
                        event.color
                      )}
                    >
                      {event.time !== "全天" && <span className="opacity-75 mr-1">{event.time.split(' ')[0]}</span>}
                      {event.title}
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
