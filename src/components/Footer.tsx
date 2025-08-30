import type { FilterType } from '../types/Task';

interface FooterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
  hasCompletedTasks: boolean;
}

const Footer: React.FC<FooterProps> = ({ 
  currentFilter, 
  onFilterChange, 
  onClearCompleted, 
  hasCompletedTasks 
}) => {
  const filterButtons: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' }
  ];

  return (
    <footer className="flex justify-between items-center mt-6 pt-4 border-t border-slate-200">
      <div className="flex gap-2">
        {filterButtons.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              currentFilter === key
                ? 'bg-blue-100 text-blue-600'
                : 'text-slate-500 hover:bg-slate-100'
            }`}
            aria-pressed={currentFilter === key}
          >
            {label}
          </button>
        ))}
      </div>
      
      {hasCompletedTasks && (
        <button
          onClick={onClearCompleted}
          className="px-3 py-1 text-sm font-medium text-slate-500 hover:text-red-600 transition-colors"
        >
          Clear Completed
        </button>
      )}
    </footer>
  );
};

export default Footer;