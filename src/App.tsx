import { useState } from 'react';
import type { EvaluationStatus, EvaluationResult } from './types';
import EvaluationForm from './components/EvaluationForm';
import ProcessingScreen from './components/ProcessingScreen';
import EvaluationResults from './components/EvaluationResults';

type AppState = 'form' | 'processing' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('form');
  const [evaluationStatus, setEvaluationStatus] = useState<EvaluationStatus>({
    status: 'idle',
  });
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);

  const handleFormSubmit = async (id: string) => {
    setEvaluationStatus({ status: 'uploading', message: 'Uploading images...' });
    setAppState('processing');

    // Simulate processing stages
    setTimeout(() => {
      setEvaluationStatus({ status: 'processing', message: 'Extracting text from images...' });
    }, 2000);

    setTimeout(() => {
      setEvaluationStatus({ status: 'processing', message: 'Analyzing answer quality...' });
    }, 5000);

    setTimeout(() => {
      setEvaluationStatus({ status: 'processing', message: 'Generating detailed feedback...' });
    }, 8000);

    // Poll for results (in real app, this would be webhook or polling)
    setTimeout(async () => {
      try {
        // For demo purposes, we'll use a mock result
        // In production, this would fetch from n8n webhook
        const mockResult: EvaluationResult = {
          id: id,
          overallScore: 72,
          grade: 'B+',
          scores: {
            conceptualClarity: 18,
            structureFormat: 14,
            technicalAccuracy: 16,
            applicationAnalysis: 14,
            presentation: 10,
          },
          feedback: {
            strengths: [
              'Excellent understanding of Ind AS 115',
              'Proper case linking with logical reasoning',
              'Clear definitions and explanations',
            ],
            improvements: [
              'Missing proper section reference format',
              'Could be more concise - avoid repetition',
              'Some calculations could be presented in table format',
            ],
            recommendations: [
              'Next time: Always start with definition → link to case → conclude',
              "Use 'However' and 'But' instead of repetitive phrases",
              'Add calculations in table format for clarity',
            ],
          },
          keyPointsDetected: 8,
          keyPointsExpected: 10,
          missingPoints: [
            'Mention performance obligations explicitly',
            'Include transaction price breakdown',
          ],
          wordCount: 450,
          idealWordCount: '300-400 words',
          comparison: 'This is 8 points above average for this paper',
        };
        setEvaluationResult(mockResult);
        setAppState('results');
      } catch (error) {
        console.error('Error fetching result:', error);
        setEvaluationStatus({
          status: 'error',
          message: 'Failed to fetch evaluation result. Please try again.',
        });
        setAppState('form');
      }
    }, 10000);
  };

  const handleNewEvaluation = () => {
    setAppState('form');
    setEvaluationStatus({ status: 'idle' });
    setEvaluationResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {appState === 'form' && <EvaluationForm onSubmit={handleFormSubmit} />}
      {appState === 'processing' && (
        <ProcessingScreen
          status={
            evaluationStatus.status === 'uploading'
              ? 'uploading'
              : evaluationStatus.message?.includes('Analyzing') || evaluationStatus.message?.includes('Generating')
              ? 'analyzing'
              : 'processing'
          }
          message={evaluationStatus.message}
        />
      )}
      {appState === 'results' && evaluationResult && (
        <EvaluationResults result={evaluationResult} onNewEvaluation={handleNewEvaluation} />
      )}
      </div>
  );
}

export default App;
