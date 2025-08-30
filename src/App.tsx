import { useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Header from './components/Header';
import TaskInputForm from './components/TaskInputForm';
import TaskList from './components/TaskList';
import Footer from './components/Footer';
import useLocalStorage from './hooks/useLocalStorage';
import type { Task, FilterType } from './types/Task';

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [currentFilter, setCurrentFilter] = useLocalStorage<FilterType>('filter', 'all');

  // Add new task
  const handleAddTask = (text: string) => {
    const newTask: Task = {
      id: uuidv4(),
      text,
      completed: false,
      createdAt: Date.now()
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  // Toggle task completion
  const handleToggleComplete = (id: string) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete single task
  const handleDeleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  // Clear all completed tasks
  const handleClearCompleted = () => {
    setTasks(prevTasks => prevTasks.filter(task => !task.completed));
  };

  // Filter tasks based on current filter
  const filteredTasks = useMemo(() => {
    switch (currentFilter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  }, [tasks, currentFilter]);

  // Count active (incomplete) tasks
  const activeTasks = useMemo(() => {
    return tasks.filter(task => !task.completed).length;
  }, [tasks]);

  // Check if there are completed tasks
  const hasCompletedTasks = useMemo(() => {
    return tasks.some(task => task.completed);
  }, [tasks]);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-2xl mx-auto mt-10 sm:mt-20 p-6 bg-white rounded-xl shadow-lg">
        <Header taskCount={activeTasks} />
        
        <TaskInputForm onAddTask={handleAddTask} />
        
        <TaskList 
          tasks={filteredTasks}
          onToggleComplete={handleToggleComplete}
          onDeleteTask={handleDeleteTask}
        />
        
        <Footer 
          currentFilter={currentFilter}
          onFilterChange={setCurrentFilter}
          onClearCompleted={handleClearCompleted}
          hasCompletedTasks={hasCompletedTasks}
        />
      </div>
    </div>
  );
}

export default App;