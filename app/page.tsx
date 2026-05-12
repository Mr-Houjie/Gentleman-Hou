'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ListTodo, 
  CalendarCheck, 
  Target, 
  LayoutGrid,
  Settings
} from 'lucide-react';
import { Dock, DockIcon } from '@/components/Dock';
import { TodoList } from '@/components/modules/TodoList';
import { DailyHabit } from '@/components/modules/DailyHabit';
import { GoalPlanner } from '@/components/modules/GoalPlanner';
import { CalendarOverview } from '@/components/modules/CalendarOverview';

type TabType = 'overview' | 'todo' | 'goal' | 'habit' | 'settings';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  return (
    <main className="h-[100svh] w-full bg-[#F8F9FA] text-neutral-900 p-6 md:p-8 pb-24 relative overflow-hidden font-sans selection:bg-indigo-100 flex flex-col">
        {/* Background Decorative Elements */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-50 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col min-h-0">
            <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                    <motion.div 
                        key="overview"
                        initial={{ opacity: 0, scale: 0.98, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, y: -10 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="w-full h-full"
                    >
                        <CalendarOverview />
                    </motion.div>
                )}

                {activeTab === 'todo' && (
                    <motion.div 
                        key="todo"
                        initial={{ opacity: 0, scale: 0.98, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, y: -10 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="w-full h-full"
                    >
                        <TodoList />
                    </motion.div>
                )}

                {activeTab === 'goal' && (
                    <motion.div 
                        key="goal"
                        initial={{ opacity: 0, scale: 0.98, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, y: -10 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="w-full h-full"
                    >
                        <GoalPlanner />
                    </motion.div>
                )}

                {activeTab === 'habit' && (
                    <motion.div 
                        key="habit"
                        initial={{ opacity: 0, scale: 0.98, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, y: -10 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="w-full h-full"
                    >
                        <DailyHabit />
                    </motion.div>
                )}

                {activeTab === 'settings' && (
                    <motion.div 
                        key="settings"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex-1 flex items-center justify-center"
                    >
                        <div className="bg-white p-12 rounded-3xl border border-neutral-100 shadow-sm text-center">
                            <h2 className="text-2xl font-bold text-neutral-800 mb-2">设置中心</h2>
                            <p className="text-neutral-500">更多个性化功能正在开发中...</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Floating Dock */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <Dock>
                <DockIcon 
                    icon={LayoutGrid} 
                    active={activeTab === 'overview'} 
                    onClick={() => setActiveTab('overview')} 
                />
                <DockIcon 
                    icon={ListTodo} 
                    active={activeTab === 'todo'} 
                    onClick={() => setActiveTab('todo')} 
                />
                <DockIcon 
                    icon={Target} 
                    active={activeTab === 'goal'} 
                    onClick={() => setActiveTab('goal')} 
                />
                <DockIcon 
                    icon={CalendarCheck} 
                    active={activeTab === 'habit'} 
                    onClick={() => setActiveTab('habit')} 
                />
                <div className="w-[1px] h-8 bg-neutral-200 mx-2 self-center" /> {/* Divider */}
                <DockIcon 
                    icon={Settings} 
                    active={activeTab === 'settings'} 
                    onClick={() => setActiveTab('settings')} 
                />
            </Dock>
        </div>
    </main>
  );
}
