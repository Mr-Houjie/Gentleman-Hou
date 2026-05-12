'use client';

import React, { createContext, useContext, useRef } from 'react';
import { MotionValue, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

const DockContext = createContext<{ mouseX: MotionValue<number> } | null>(null);

interface DockProps {
  className?: string;
  children: React.ReactNode;
}

export function Dock({ className, children }: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <DockContext.Provider value={{ mouseX }}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          'mx-auto flex h-16 gap-4 items-center rounded-2xl bg-white/80 border border-neutral-200 shadow-2xl shadow-neutral-200/50 px-4 backdrop-blur-xl',
          className
        )}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
}

interface DockIconProps {
  mouseX?: MotionValue<number>;
  icon: LucideIcon;
  onClick?: () => void;
  active?: boolean;
}

export function DockIcon({ mouseX, icon: Icon, onClick, active }: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const context = useContext(DockContext);
  
  const fallbackMouseX = useMotionValue(Infinity);
  const sourceX = mouseX ?? context?.mouseX ?? fallbackMouseX;
  
  const distance = useTransform(sourceX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 200, damping: 15 });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      onClick={onClick}
      whileHover={{ y: -6 }}
      className={cn(
        "aspect-square rounded-2xl flex items-center justify-center cursor-pointer shadow-sm relative",
        active 
          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
          : "bg-white text-neutral-500 hover:text-indigo-600 border border-neutral-100 group"
      )}
    >
      {!active && <div className="absolute inset-0 rounded-2xl bg-neutral-100/0 group-hover:bg-neutral-50/100 transition-colors duration-100 -z-10" />}
      <Icon className="w-1/2 h-1/2" />
    </motion.div>
  );
}
