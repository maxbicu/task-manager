import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Task } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDeleteTask }) => {
  const handleToggle = () => {
    onToggleComplete(task.id);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDeleteTask(task.id);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -300, transition: { duration: 0.3 } }}
      transition={{ duration: 0.3 }}
      className="flex items-center p-3 bg-slate-50 rounded-lg"
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        className="h-5 w-5 rounded text-blue-500 focus:ring-blue-500 border-slate-300 transition-colors"
        aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <span 
        className={`ml-3 flex-grow transition-all duration-200 ${
          task.completed 
            ? 'line-through text-slate-400 opacity-75' 
            : 'text-slate-900'
        }`}
      >
        {task.text}
      </span>
      <button
        onClick={handleDelete}
        className="ml-4 p-1 text-slate-400 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-full transition-colors"
        aria-label={`Delete task "${task.text}"`}
      >
        <X size={16} />
      </button>
    </motion.div>
  );
};

export default TaskItem;