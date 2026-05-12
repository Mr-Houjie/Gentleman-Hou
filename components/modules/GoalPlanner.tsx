'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Calendar } from 'lucide-react';
import { dataService, DataStructure } from '@/lib/data-service';

export function GoalPlanner() {
  const [data, setData] = useState<DataStructure['goals'] | null>(null);

  useEffect(() => {
    dataService.fetchData().then(fullData => {
      if (fullData && fullData.goals) {
        setData(fullData.goals);
      }
    });
  }, []);

  if (!data) return <div className="h-full flex items-center justify-center text-neutral-400">Loading...</div>;

  const { quarter, mainGoal, progress, keyResults } = data;

  return (
    <div className="h-full bg-white rounded-3xl p-6 border border-neutral-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow duration-300 w-full max-w-5xl mx-auto flex flex-col justify-center">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
      
      <div className="relative z-10 w-full max-w-3xl mx-auto">
        <div className="flex items-start justify-between mb-8">
          <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform duration-300">
            <Target size={24} className="text-white" />
          </div>
          <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100">
            <Calendar size={12} />
            <span>{quarter}</span>
          </div>
        </div>

        <div className="mb-auto">
          <h3 className="text-sm font-bold text-indigo-500 mb-2 uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
            季度核心目标
          </h3>
          <h2 className="text-3xl font-bold font-sans leading-tight text-neutral-900 tracking-tight">{mainGoal}</h2>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-end justify-between text-sm">
                <span className="text-neutral-500 font-bold">总体进度</span>
                <span className="font-black text-indigo-600 font-mono text-lg">{progress}%</span>
            </div>
            <div className="h-3 bg-neutral-100 rounded-full overflow-hidden border border-neutral-200/50 p-0.5">
                <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="h-full bg-indigo-600 rounded-full shadow-sm"
                />
            </div>
          </div>

          <div className="pt-2 flex gap-3">
             {keyResults.map(kr => (
               <div key={kr.id} className={`flex-1 p-3 bg-neutral-50 rounded-2xl border border-neutral-100 hover:bg-white hover:border-${kr.color}-200 hover:shadow-sm transition-all cursor-pointer group/item`}>
                  <div className="flex items-center gap-2 mb-1.5">
                     <div className={`w-2 h-2 rounded-full bg-${kr.color}-500 ${kr.status === 'in_progress' ? 'animate-pulse' : ''} shadow-[0_0_8px_rgba(var(--color-${kr.color}-500),0.4)]`} />
                     <span className="text-xs font-bold text-neutral-700">{kr.name}</span>
                  </div>
                  <p className={`text-[10px] text-${kr.color}-600 font-bold bg-${kr.color}-50 w-fit px-1.5 py-0.5 rounded text-center`}>
                    {kr.status === 'completed' ? '已完成' : '进行中'}
                  </p>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
