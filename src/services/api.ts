import type { EvaluationFormData, EvaluationResult } from '../types';

// Replace with your actual n8n webhook URL
const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || 'https://your-n8n-instance.com/webhook/evaluate-answer';

export async function submitEvaluation(formData: EvaluationFormData): Promise<{ evaluationId: string }> {
  // Convert images to base64 for transmission
  const questionImages = await Promise.all(
    formData.questionImages.map(async (img) => {
      const base64 = await fileToBase64(img.file);
      return {
        name: img.file.name,
        data: base64,
        type: img.file.type,
      };
    })
  );

  const answerImages = await Promise.all(
    formData.answerImages.map(async (img) => {
      const base64 = await fileToBase64(img.file);
      return {
        name: img.file.name,
        data: base64,
        type: img.file.type,
      };
    })
  );

  const payload = {
    level: formData.level,
    paper: formData.paper,
    questionNumber: formData.questionNumber || '',
    section: formData.section || '',
    attemptNumber: formData.attemptNumber || '',
    questionImages,
    answerImages,
  };

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Failed to submit evaluation' }));
    throw new Error(error.message || 'Failed to submit evaluation');
  }

  const data = await response.json();
  return { evaluationId: data.evaluation_id || data.id || 'unknown' };
}

export async function getEvaluationResult(evaluationId: string): Promise<EvaluationResult> {
  // This would typically poll the n8n workflow or use a webhook callback
  // For now, we'll simulate with a timeout
  const response = await fetch(`${N8N_WEBHOOK_URL}/result/${evaluationId}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch evaluation result');
  }

  const data = await response.json();
  return data;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
  });
}

