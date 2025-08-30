interface HeaderProps {
  taskCount: number;
}

const Header: React.FC<HeaderProps> = ({ taskCount }) => {
  return (
    <header className="flex justify-between items-center mb-6">
      <h1 className="text-4xl font-bold text-slate-900">Task Manager</h1>
      <span 
        className="text-base font-medium text-slate-500"
        aria-live="polite"
      >
        {taskCount === 0 
          ? 'No tasks left' 
          : taskCount === 1 
          ? '1 task left' 
          : `${taskCount} tasks left`
        }
      </span>
    </header>
  );
};

export default Header;