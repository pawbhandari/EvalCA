import type { EvaluationResult } from '../types';
import { GRADE_COLORS, CRITERION_COLORS } from '../utils/constants';
import { CheckCircle, AlertTriangle, Lightbulb, TrendingUp, Download } from 'lucide-react';

interface EvaluationResultsProps {
  result: EvaluationResult;
  onNewEvaluation: () => void;
}

export default function EvaluationResults({ result, onNewEvaluation }: EvaluationResultsProps) {
  const getCriterionColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return CRITERION_COLORS.excellent;
    if (percentage >= 60) return CRITERION_COLORS.good;
    return CRITERION_COLORS.needsImprovement;
  };

  const getCriterionPercentage = (score: number, maxScore: number) => {
    return Math.round((score / maxScore) * 100);
  };

  const getEncouragingMessage = (score: number) => {
    if (score >= 90) return "Outstanding work! You're excelling!";
    if (score >= 80) return "Excellent performance! Keep it up!";
    if (score >= 70) return "Good work! You're on the right track.";
    if (score >= 60) return "Not bad! There's room for improvement.";
    if (score >= 50) return "Keep practicing! You can do better.";
    return "Don't give up! Review the feedback and try again.";
  };

  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (result.overallScore / 100) * circumference;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      {/* Overall Score Card */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-32">
            <svg className="transform -rotate-90 w-32 h-32">
              <circle
                cx="64"
                cy="64"
                r="45"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-200"
              />
              <circle
                cx="64"
                cy="64"
                r="45"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                className={`transition-all duration-1000 ${
                  result.overallScore >= 80
                    ? 'text-green-500'
                    : result.overallScore >= 60
                    ? 'text-yellow-500'
                    : 'text-red-500'
                }`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold">{result.overallScore}</span>
              <span className="text-sm text-gray-500">/ 100</span>
            </div>
          </div>
        </div>
        <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-2 ${GRADE_COLORS[result.grade]}`}>
          Grade: {result.grade}
        </div>
        <p className="text-lg text-gray-700 mt-4">{getEncouragingMessage(result.overallScore)}</p>
        {result.comparison && (
          <p className="text-sm text-gray-600 mt-2">{result.comparison}</p>
        )}
      </div>

      {/* Criterion Breakdown */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-6">Score Breakdown</h2>
        <div className="space-y-4">
          {[
            { name: 'Conceptual Clarity', score: result.scores.conceptualClarity, max: 20 },
            { name: 'Structure & Format', score: result.scores.structureFormat, max: 20 },
            { name: 'Technical Accuracy', score: result.scores.technicalAccuracy, max: 20 },
            { name: 'Application & Analysis', score: result.scores.applicationAnalysis, max: 20 },
            { name: 'Presentation', score: result.scores.presentation, max: 10 },
          ].map((criterion) => {
            const percentage = getCriterionPercentage(criterion.score, criterion.max);
            const color = getCriterionColor(criterion.score, criterion.max);
            return (
              <div key={criterion.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{criterion.name}</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {criterion.score}/{criterion.max} ({percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${color}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Feedback */}
      <div className="space-y-4">
        {result.feedback.strengths.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <h3 className="text-lg font-semibold text-green-900">Strengths</h3>
            </div>
            <ul className="space-y-2">
              {result.feedback.strengths.map((strength, index) => (
                <li key={index} className="flex items-start gap-2 text-green-800">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.feedback.improvements.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <h3 className="text-lg font-semibold text-yellow-900">Areas for Improvement</h3>
            </div>
            <ul className="space-y-2">
              {result.feedback.improvements.map((improvement, index) => (
                <li key={index} className="flex items-start gap-2 text-yellow-800">
                  <span className="text-yellow-600 mt-1">⚠</span>
                  <span>{improvement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.feedback.recommendations.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-blue-900">Specific Recommendations</h3>
            </div>
            <ul className="space-y-2">
              {result.feedback.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-2 text-blue-800">
                  <span className="text-blue-600 mt-1">→</span>
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Answer Quality Insights */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4">Answer Quality Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Key Points Detected</p>
            <p className="text-2xl font-bold text-gray-900">
              {result.keyPointsDetected}/{result.keyPointsExpected}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {Math.round((result.keyPointsDetected / result.keyPointsExpected) * 100)}% coverage
            </p>
          </div>
          {result.missingPoints.length > 0 && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Missing Points</p>
              <p className="text-2xl font-bold text-red-600">{result.missingPoints.length}</p>
            </div>
          )}
          {result.wordCount && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Word Count</p>
              <p className="text-2xl font-bold text-gray-900">{result.wordCount}</p>
              {result.idealWordCount && (
                <p className="text-xs text-gray-500 mt-1">Ideal: {result.idealWordCount}</p>
              )}
            </div>
          )}
        </div>
        {result.missingPoints.length > 0 && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm font-medium text-red-900 mb-2">Missing Key Points:</p>
            <ul className="list-disc list-inside space-y-1">
              {result.missingPoints.map((point, index) => (
                <li key={index} className="text-sm text-red-800">{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onNewEvaluation}
          className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 flex items-center justify-center gap-2"
        >
          <TrendingUp className="h-5 w-5" />
          Evaluate Another Answer
        </button>
        <button
          onClick={() => window.print()}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2"
        >
          <Download className="h-5 w-5" />
          Download Report
        </button>
      </div>
    </div>
  );
}

