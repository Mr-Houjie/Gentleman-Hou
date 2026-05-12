'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, Trash2, ListTodo } from 'lucide-react';
import { cn } from '@/lib/utils';
import { dataService, DataStructure } from '@/lib/data-service';

export function TodoList() {
  const [todos, setTodos] = useState<DataStructure['todos']>([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dataService.fetchData().then(data => {
      if (data && data.todos) {
        setTodos(data.todos);
      }
      setLoading(false);
    });
  }, []);

  const updateTodos = async (newTodos: DataStructure['todos']) => {
    setTodos(newTodos);
    // Optimistic update first, then sync with server
    const currentData = await dataService.fetchData();
    await dataService.updateData({ ...currentData, todos: newTodos });
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const newItem = { id: Date.now().toString(), text: newTodo, completed: false };
    updateTodos([...todos, newItem]);
    setNewTodo('');
  };

  const toggleTodo = (id: string) => {
    updateTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    updateTodos(todos.filter(t => t.id !== id));
  };

  if (loading) return <div className="h-full flex items-center justify-center text-neutral-400">Loading...</div>;

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-neutral-100 p-5 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                <ListTodo size={18} />
            </div>
            <h2 className="text-lg font-bold text-neutral-800 tracking-tight">待办事项</h2>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-100">
          {todos.filter(t => !t.completed).length} 待完成
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 custom-scrollbar">
        <AnimatePresence initial={false}>
          {todos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className={cn(
                "group flex items-center gap-3 p-3 rounded-xl transition-all duration-200 border",
                todo.completed 
                  ? "bg-neutral-50 border-transparent" 
                  : "bg-white border-neutral-100 hover:border-indigo-100 hover:shadow-sm"
              )}
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={cn(
                  "flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-all",
                  todo.completed
                    ? "bg-indigo-600 border-indigo-600 text-white scale-100"
                    : "border-neutral-300 hover:border-indigo-500 text-transparent scale-90 hover:scale-100"
                )}
              >
                <Check size={12} strokeWidth={3} />
              </button>
              
              <span className={cn(
                "flex-1 text-sm transition-all font-medium truncate",
                todo.completed ? "text-neutral-400 line-through" : "text-neutral-700"
              )}>
                {todo.text}
              </span>

              <button 
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              >
                <Trash2 size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form onSubmit={addTodo} className="mt-4 relative group">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="添加新任务..."
          className="w-full bg-neutral-50 border border-neutral-100 rounded-xl py-3 pl-4 pr-10 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500/30 focus:bg-white transition-all"
        />
        <button 
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 shadow-sm shadow-indigo-200"
          disabled={!newTodo.trim()}
        >
          <Plus size={16} />
        </button>
      </form>
    </div>
  );
}
