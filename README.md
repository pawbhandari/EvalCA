# CA Answer Evaluator (EvalCA)

A web-based application that enables CA students to evaluate the quality of their exam answers by uploading images of handwritten responses. The platform uses OCR (Optical Character Recognition) and AI-powered evaluation against ICAI official marking schemes to provide instant, detailed feedback on answer quality.

## Features

### ✅ Core Features (MVP)

1. **Multi-Page Image Upload**
   - Question images (max 2 images, 10MB each)
   - Answer images (max 5 pages, 50MB total)
   - Drag-and-drop interface
   - Image preview with reordering capability
   - Client-side image compression

2. **Level & Paper Selection**
   - CA Foundation, Intermediate, and Final levels
   - Dynamic paper selection based on level
   - Optional question number, section, and attempt number inputs

3. **AI-Powered Evaluation**
   - Integration with n8n workflow for processing
   - OCR text extraction from handwritten answers
   - Evaluation against 5 criteria:
     - Conceptual Clarity (20 points)
     - Structure & Format (20 points)
     - Technical Accuracy (20 points)
     - Application & Analysis (20 points)
     - Presentation (10 points)

4. **Detailed Results Display**
   - Overall score with grade (A+, A, B+, B, C, D)
   - Criterion breakdown with visual progress bars
   - Strengths, improvements, and recommendations
   - Key points detection and missing points
   - Word count analysis

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Backend Integration**: n8n webhook

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- n8n workflow configured (for evaluation processing)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd EvalCA
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your n8n webhook URL:
```
VITE_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/evaluate-answer
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # React components
│   ├── AnswerImageUpload.tsx
│   ├── QuestionImageUpload.tsx
│   ├── LevelPaperSelector.tsx
│   ├── EvaluationForm.tsx
│   ├── EvaluationResults.tsx
│   └── ProcessingScreen.tsx
├── services/           # API services
│   └── api.ts          # n8n webhook integration
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── constants.ts
│   └── imageUtils.ts
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## n8n Workflow Integration

The application expects an n8n webhook endpoint that:

1. **Receives** a POST request with:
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
         "data": "base64-encoded-image",
         "type": "image/jpeg"
       }
     ],
     "answerImages": [
       {
         "name": "answer-page-1.jpg",
         "data": "base64-encoded-image",
         "type": "image/jpeg"
       }
     ]
   }
   ```

2. **Returns** a response with:
   ```json
   {
     "evaluation_id": "uuid-string",
     "status": "processing"
   }
   ```

3. **Evaluation Result** should be accessible via polling or webhook callback with:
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

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## User Flow

1. **Select Level & Paper**: Choose CA level (Foundation/Intermediate/Final) and paper
2. **Upload Question**: Upload question images (max 2) and specify question number
3. **Upload Answer**: Upload answer pages (max 5 pages, 50MB total) with drag-drop reordering
4. **Review & Submit**: Review all information and submit for evaluation
5. **Processing**: View real-time processing status
6. **Results**: View detailed evaluation with scores, feedback, and recommendations

## Features in Detail

### Image Upload
- Supports JPG, PNG, PDF, and iPhone images (HEIC/HEIF)
- Automatic compression for images > 2MB
- Real-time file size validation
- Thumbnail preview with delete functionality
- Drag-drop reordering for answer pages

### Evaluation Criteria
- **Conceptual Clarity** (25% weight): Understanding of concepts, logical flow
- **Structure & Format** (20% weight): Organization, headings, professional presentation
- **Technical Accuracy** (25% weight): Correct terminology, ICAI formats, calculations
- **Application & Analysis** (20% weight): Problem-solving, case linking, assumptions
- **Presentation** (10% weight): Neatness, readability, conciseness

### Results Display
- Circular progress indicator for overall score
- Color-coded grade badges
- Horizontal bar charts for each criterion
- Organized feedback sections (Strengths, Improvements, Recommendations)
- Key points coverage analysis
- Word count comparison

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Support

For issues and questions, please contact the development team.
