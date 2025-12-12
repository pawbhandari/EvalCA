
export const PAPERS_BY_LEVEL: Record<string, string[]> = {
  Foundation: ['Accounting', 'Business Laws', 'Quantitative Aptitude', 'Business Economics & Commercial Knowledge'],
  Intermediate: ['Accounting', 'Corporate & Other Laws', 'Finance', 'Advanced Accounting', 'Taxation', 'Management Accounting'],
  Final: ['Financial Reporting', 'Advanced Financial Management', 'Advanced Auditing & Professional Ethics', 'Direct Tax Laws', 'Indirect Tax Laws', 'Integrated Business Solutions'],
};

export const MAX_QUESTION_IMAGES = 2;
export const MAX_ANSWER_IMAGES = 5;
export const MAX_QUESTION_SIZE_MB = 10;
export const MAX_ANSWER_SIZE_MB = 50;
export const MAX_IMAGE_SIZE_MB = 2; // For compression threshold

export const GRADE_COLORS: Record<string, string> = {
  'A+': 'text-green-600 bg-green-50',
  'A': 'text-green-600 bg-green-50',
  'B+': 'text-yellow-600 bg-yellow-50',
  'B': 'text-yellow-600 bg-yellow-50',
  'C': 'text-orange-600 bg-orange-50',
  'D': 'text-red-600 bg-red-50',
};

export const CRITERION_COLORS = {
  excellent: 'bg-green-500',
  good: 'bg-yellow-500',
  needsImprovement: 'bg-red-500',
};

