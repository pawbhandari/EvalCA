import { useState } from 'react';
import { Upload, ArrowRight, Loader2 } from 'lucide-react';
import type { EvaluationFormData } from '../types';
import QuestionImageUpload from './QuestionImageUpload';
import AnswerImageUpload from './AnswerImageUpload';
import LevelPaperSelector from './LevelPaperSelector';
import { submitEvaluation } from '../services/api';

interface EvaluationFormProps {
  onSubmit: (evaluationId: string) => void;
}

export default function EvaluationForm({ onSubmit }: EvaluationFormProps) {
  const [step, setStep] = useState<'level' | 'question' | 'answer' | 'review'>('level');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<EvaluationFormData>({
    level: '',
    paper: '',
    questionNumber: '',
    section: '',
    attemptNumber: '',
    questionImages: [],
    answerImages: [],
  });

  const handleSubmit = async () => {
    if (!formData.level || !formData.paper) {
      alert('Please select level and paper');
      return;
    }

    if (formData.questionImages.length === 0) {
      alert('Please upload at least one question image');
      return;
    }

    if (formData.answerImages.length === 0) {
      alert('Please upload at least one answer image');
      return;
    }

    setIsSubmitting(true);
    try {
      const { evaluationId } = await submitEvaluation(formData);
      onSubmit(evaluationId);
    } catch (error) {
      console.error('Submission error:', error);
      alert(error instanceof Error ? error.message : 'Failed to submit evaluation. Please try again.');
      setIsSubmitting(false);
    }
  };

  const canProceedToQuestions = formData.level && formData.paper;
  const canProceedToAnswers = formData.questionImages.length > 0 && formData.questionNumber;
  const canSubmit = formData.answerImages.length > 0;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">CA Answer Evaluator</h1>
        <p className="text-gray-600">Upload your handwritten answers and get instant AI-powered feedback</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[
            { key: 'level', label: 'Level & Paper' },
            { key: 'question', label: 'Question' },
            { key: 'answer', label: 'Answer' },
            { key: 'review', label: 'Review' },
          ].map((s, index) => (
            <div key={s.key} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                    step === s.key
                      ? 'bg-primary-500 text-white'
                      : ['level', 'question', 'answer'].indexOf(step) > index
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index + 1}
                </div>
                <span className="text-xs mt-2 text-gray-600">{s.label}</span>
              </div>
              {index < 3 && (
                <div
                  className={`h-1 flex-1 mx-2 ${
                    ['level', 'question', 'answer'].indexOf(step) > index
                      ? 'bg-green-500'
                      : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Steps */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {step === 'level' && (
          <div className="space-y-6">
            <LevelPaperSelector
              level={formData.level}
              paper={formData.paper}
              onLevelChange={(level) => {
                console.log('Level changed to:', level);
                setFormData((prev) => ({ ...prev, level }));
              }}
              onPaperChange={(paper) => {
                console.log('Paper changed to:', paper);
                setFormData((prev) => ({ ...prev, paper }));
              }}
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              {!canProceedToQuestions && (
                <p className="text-sm text-gray-500">
                  Select a CA level and paper to continue.
                </p>
              )}
              <button
                onClick={() => setStep('question')}
                disabled={!canProceedToQuestions}
                className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Next: Upload Question
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'question' && (
          <div className="space-y-6">
            <QuestionImageUpload
              images={formData.questionImages}
              questionNumber={formData.questionNumber || ''}
              onImagesChange={(images) => setFormData({ ...formData, questionImages: images })}
              onQuestionNumberChange={(questionNumber) =>
                setFormData({ ...formData, questionNumber })
              }
            />
            <div className="flex justify-between">
              <button
                onClick={() => setStep('level')}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Back
              </button>
              <button
                onClick={() => setStep('answer')}
                disabled={!canProceedToAnswers}
                className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Next: Upload Answer
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'answer' && (
          <div className="space-y-6">
            <AnswerImageUpload
              images={formData.answerImages}
              onImagesChange={(images) => setFormData({ ...formData, answerImages: images })}
            />
            <div className="flex justify-between">
              <button
                onClick={() => setStep('question')}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Back
              </button>
              <button
                onClick={() => setStep('review')}
                disabled={!canSubmit}
                className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Review & Submit
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'review' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Review Your Submission</h2>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Level</p>
                  <p className="font-medium">{formData.level}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Paper</p>
                  <p className="font-medium">{formData.paper}</p>
                </div>
                {formData.questionNumber && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Question Number</p>
                    <p className="font-medium">{formData.questionNumber}</p>
                  </div>
                )}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Question Images</p>
                  <p className="font-medium">{formData.questionImages.length} image(s)</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Answer Images</p>
                  <p className="font-medium">{formData.answerImages.length} page(s)</p>
                </div>
              </div>
            </div>
            <div className="flex justify-between">
              <button
                onClick={() => setStep('answer')}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    Submit for Evaluation
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

