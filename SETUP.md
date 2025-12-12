# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```bash
   VITE_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/evaluate-answer
   ```
   Replace with your actual n8n webhook URL.

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173`

## n8n Webhook Setup

Your n8n workflow should:

1. **Accept POST requests** with the following payload structure:
   ```json
   {
     "level": "Intermediate",
     "paper": "Accounting",
     "questionNumber": "Q1",
     "section": "",
     "attemptNumber": "",
     "questionImages": [
       {
         "name": "question.jpg",
         "data": "base64-encoded-string",
         "type": "image/jpeg"
       }
     ],
     "answerImages": [
       {
         "name": "answer-page-1.jpg",
         "data": "base64-encoded-string",
         "type": "image/jpeg"
       }
     ]
   }
   ```

2. **Return a response** with evaluation ID:
   ```json
   {
     "evaluation_id": "uuid-string",
     "status": "processing"
   }
   ```

3. **Provide evaluation results** (via polling endpoint or webhook callback):
   ```json
   {
     "id": "uuid",
     "overallScore": 72,
     "grade": "B+",
     "scores": {
       "conceptualClarity": 18,
       "structureFormat": 14,
       "technicalAccuracy": 16,
       "applicationAnalysis": 14,
       "presentation": 10
     },
     "feedback": {
       "strengths": ["..."],
       "improvements": ["..."],
       "recommendations": ["..."]
     },
     "keyPointsDetected": 8,
     "keyPointsExpected": 10,
     "missingPoints": ["..."]
   }
   ```

## Testing Without n8n

The application includes a mock evaluation result for testing. When you submit a form, it will:
1. Show processing screens
2. After ~10 seconds, display a sample evaluation result

To connect to a real n8n workflow, update the `VITE_N8N_WEBHOOK_URL` in your `.env` file.

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Check Node.js version: `node --version` (should be 18+)

### Image Upload Issues
- Check browser console for errors
- Ensure images are valid formats (JPG, PNG, PDF, HEIC)
- Check file sizes (max 10MB per question image, 50MB total for answers)

### n8n Integration Issues
- Verify webhook URL is correct in `.env`
- Check CORS settings on n8n webhook
- Verify payload format matches expected structure

