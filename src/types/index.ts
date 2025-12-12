export type CALevel = 'Foundation' | 'Intermediate' | 'Final';

export type FoundationPaper = 
  | 'Accounting'
  | 'Business Laws'
  | 'Quantitative Aptitude'
  | 'Business Economics & Commercial Knowledge';

export type IntermediatePaper = 
  | 'Accounting'
  | 'Corporate & Other Laws'
  | 'Finance'
  | 'Advanced Accounting'
  | 'Taxation'
  | 'Management Accounting';

export type FinalPaper = 
  | 'Financial Reporting'
  | 'Advanced Financial Management'
  | 'Advanced Auditing & Professional Ethics'
  | 'Direct Tax Laws'
  | 'Indirect Tax Laws'
  | 'Integrated Business Solutions';

export type Paper = FoundationPaper | IntermediatePaper | FinalPaper;

export interface UploadedImage {
  file: File;
  preview: string;
  id: string;
}

export interface QuestionUpload {
  images: UploadedImage[];
  questionNumber: string;
}

export interface AnswerUpload {
  images: UploadedImage[];
}

export interface EvaluationFormData {
  level: CALevel | '';
  paper: Paper | '';
  questionNumber?: string;
  section?: string;
  attemptNumber?: string;
  questionImages: UploadedImage[];
  answerImages: UploadedImage[];
}

export interface EvaluationScores {
  conceptualClarity: number;
  structureFormat: number;
  technicalAccuracy: number;
  applicationAnalysis: number;
  presentation: number;
}

export interface EvaluationResult {
  id: string;
  overallScore: number;
  grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D';
  scores: EvaluationScores;
  feedback: {
    strengths: string[];
    improvements: string[];
    recommendations: string[];
  };
  keyPointsDetected: number;
  keyPointsExpected: number;
  missingPoints: string[];
  wordCount?: number;
  idealWordCount?: string;
  comparison?: string;
}

export interface EvaluationStatus {
  status: 'idle' | 'uploading' | 'processing' | 'completed' | 'error';
  message?: string;
  evaluationId?: string;
}

