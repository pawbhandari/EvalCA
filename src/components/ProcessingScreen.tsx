import { Loader2, FileText, Brain, Sparkles } from 'lucide-react';

interface ProcessingScreenProps {
  status: 'uploading' | 'processing' | 'analyzing';
  message?: string;
}

export default function ProcessingScreen({ status, message }: ProcessingScreenProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'uploading':
        return {
          icon: FileText,
          title: 'Uploading Images...',
          description: 'Your images are being uploaded securely',
          color: 'text-blue-500',
        };
      case 'processing':
        return {
          icon: Brain,
          title: 'Processing Images...',
          description: 'Extracting text from your handwritten answers',
          color: 'text-purple-500',
        };
      case 'analyzing':
        return {
          icon: Sparkles,
          title: 'Analyzing Answer...',
          description: 'Generating detailed feedback based on ICAI marking schemes',
          color: 'text-green-500',
        };
      default:
        return {
          icon: Loader2,
          title: 'Processing...',
          description: 'Please wait',
          color: 'text-gray-500',
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg border border-gray-200 p-8 text-center">
        <div className="flex justify-center mb-6">
          <Icon className={`h-16 w-16 ${config.color} animate-pulse`} />
        </div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">{config.title}</h2>
        <p className="text-gray-600 mb-6">{message || config.description}</p>
        <div className="flex justify-center">
          <Loader2 className="h-8 w-8 text-primary-500 animate-spin" />
        </div>
        <p className="text-sm text-gray-500 mt-6">This should take ~30 seconds</p>
        <div className="mt-6 space-y-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

