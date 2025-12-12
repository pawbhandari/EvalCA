import type { CALevel, Paper } from '../types';
import { PAPERS_BY_LEVEL } from '../utils/constants';
import { HelpCircle, CheckCircle2 } from 'lucide-react';

interface LevelPaperSelectorProps {
  level: CALevel | '';
  paper: Paper | '';
  onLevelChange: (level: CALevel | '') => void;
  onPaperChange: (paper: Paper | '') => void;
}

export default function LevelPaperSelector({
  level,
  paper,
  onLevelChange,
  onPaperChange,
}: LevelPaperSelectorProps) {
  const availablePapers = level ? (PAPERS_BY_LEVEL[level] || []) : [];

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          CA Level <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(['Foundation', 'Intermediate', 'Final'] as CALevel[]).map((lvl) => {
            const isSelected = level === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  console.log('Level clicked:', lvl);
                  onLevelChange(lvl);
                  onPaperChange('');
                }}
                className={`flex items-center w-full text-left p-4 border-2 rounded-xl transition-all duration-150 select-none focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50 shadow-md ring-2 ring-primary-200'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                role="radio"
                aria-checked={isSelected}
                aria-label={`Select CA ${lvl}`}
              >
                <div
                  className={`mr-3 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected
                      ? 'border-primary-500 bg-primary-500'
                      : 'border-gray-300 bg-white'
                  }`}
                >
                  {isSelected ? (
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  ) : (
                    <div className="h-2 w-2 rounded-full bg-gray-200" />
                  )}
                </div>
                <div className="flex flex-col flex-1">
                  <span
                    className={`text-sm font-semibold ${
                      isSelected ? 'text-primary-700' : 'text-gray-900'
                    }`}
                  >
                    CA {lvl}
                  </span>
                  <span className="text-xs text-gray-500">
                    {lvl === 'Foundation'
                      ? 'Entry level'
                      : lvl === 'Intermediate'
                      ? 'Mid level'
                      : 'Final level'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {level && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Paper/Subject <span className="text-red-500">*</span>
          </label>
          <select
            value={paper}
            onChange={(e) => onPaperChange(e.target.value as Paper)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Select a paper</option>
            {availablePapers.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <HelpCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-blue-800">
          Not sure which paper? Check your exam admit card or ICAI website for the exact paper name.
        </p>
      </div>
    </div>
  );
}

