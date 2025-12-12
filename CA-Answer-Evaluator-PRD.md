# Product Requirements Document (PRD)
## CA Answer Quality Evaluator - ICAI-Based Assessment Platform

**Product Name:** CA Answer Checker (Tentative: "AnswerCheck" or "EvalCA")  
**Version:** 1.0 (MVP)  
**Created:** December 12, 2025  
**Target Users:** CA Foundation, Intermediate & Final Students  
**Status:** Development Planning Phase

---

## 1. Executive Summary

**Product Overview:**
A web-based application that enables CA students to evaluate the quality of their exam answers by uploading images of handwritten responses. The platform uses OCR (Optical Character Recognition) and AI-powered evaluation against ICAI official marking schemes to provide instant, detailed feedback on answer quality.

**Problem Statement:**
- CA students struggle to self-assess their answer quality against ICAI evaluation standards
- Manual evaluation is time-consuming and inconsistent
- Limited access to expert feedback before exams
- Students often receive feedback only after exam results (too late to improve)
- No standardized rubric-based tool exists for CA answer evaluation

**Solution:**
An intelligent answer evaluation platform that:
1. Extracts text from handwritten answer images (multi-page support)
2. Maps answers to ICAI marking schemes
3. Provides AI-powered evaluation scores
4. Generates actionable feedback
5. Tracks progress over time

**Target Market:** 
- 300k+ CA students across Foundation, Intermediate, and Final levels
- EdTech platforms offering CA coaching
- Individual students preparing for ICAI exams

**Business Model:** (To be finalized)
- Freemium: 3 free evaluations/month
- Premium: ₹499/month or ₹4,999/year (unlimited evaluations)
- B2B: Integration with coaching platforms (bulk licensing)

---

## 2. Product Vision & Goals

### Vision
"Empower CA students with instant, ICAI-aligned feedback to master answer-writing excellence and improve exam performance."

### Primary Goals (6 months)
1. **Accuracy:** Achieve 85%+ accuracy in answer evaluation vs. manual expert evaluation
2. **Adoption:** 10,000+ student sign-ups in first 3 months
3. **Retention:** 40%+ monthly active users (students returning for multiple evaluations)
4. **Quality:** 4.5+ stars rating on app stores (if launched as mobile app)
5. **Revenue:** ₹50,000+ MRR from premium subscriptions by month 6

### Secondary Goals
1. Build comprehensive marking scheme database for all CA papers
2. Create sample answer library (200+ answers across all levels/papers)
3. Establish partnerships with coaching platforms
4. Generate insights on common student mistakes (for content creation)

---

## 3. Target Users & Personas

### Primary Users

**Persona 1: "Struggling Student" - Priya**
- 22-year-old CA Intermediate student
- Appears for exams but gets 45-55% marks
- Knows concepts but weak in answer writing
- Needs frequent practice and feedback
- Pain Points: No guidance on structure, formatting, key points
- Motivation: Wants to improve from 50% to 65%+

**Persona 2: "Consistent Performer" - Arjun**
- 24-year-old CA Final student
- Consistently gets 60-70% marks
- Good at calculations but weak in theory answers
- Wants to push for 75%+ in next attempt
- Pain Points: Doesn't know what's holding him back from 80%+
- Motivation: Wants to score consistently high

**Persona 3: "Perfectionist" - Divya**
- 21-year-old CA Foundation student
- Ambitious, wants to be in top 1% of toppers
- Gets 80%+ but wants detailed feedback for improvement
- Plans ahead and practices consistently
- Pain Points: Limited access to expert feedback; wants micro-level improvements
- Motivation: Wants to score 90%+ in every paper

### Secondary Users
- **Coaching Platform Managers:** Need to track student progress, identify weak areas
- **YouTube Content Creators:** Need data on common mistakes (like you!)
- **Parents/Guardians:** Want to track student's exam prep progress

---

## 4. Core Product Features

#### 4.1 Image Upload & Processing

**Feature Name:** Multi-Page question & Answer Image Uploader  
**User Story:** As a student, I want to upload multiple photos of my handwritten answers AND QUESTION  so that I can evaluate all pages of my response.


**Functional Requirements:**
A. for Question upload 
- maximum 2 images 
- Drag-and-drop interface for image upload 
- should be able to select the question number
- Support for multiple file formats: JPG, PNG, PDF, and iphone images
Image preview carousel (thumbnail view of all uploaded pages) select question number option in the preview
- max size 10 Mb
B.  move to the answers uploading stage
- Drag-and-drop interface for image upload 
- Support for multiple file formats: JPG, PNG, PDF, and iphone images
- Maximum 5 pages per upload
- Maximum 50MB total file size
- Image preview carousel (thumbnail view of all uploaded pages)
- Ability to reorder pages (drag-drop)
- Ability to remove individual pages
- Real-time file size validation
- Progress bar showing upload percentage

**Technical Requirements:**
- Browser: Support for File API, FileReader API
- Image compression on client-side (reduce quality to 80% if > 2MB per image)
- Support for both camera capture and file selection
- Error handling for unsupported formats
- Optimistic UI updates

**UI/UX Details:**
- "Drag images here or click to select" placeholder
- Show "Processing..." state during compression
- Display image count: "5 pages selected"
- Clear thumbnail grid layout
- Delete button on hover for each thumbnail
- "Upload" button enabled only when 1+ images selected

---

#### 4.2 Subject & Level Selection

**Feature Name:** Exam Context Selector  
**User Story:** As a student, I want to specify which CA exam level and paper my answer belongs to so that the evaluation uses the correct marking scheme.

**Functional Requirements:**

**Level Selection (Radio buttons):**
- CA Foundation
- CA Intermediate
- CA Final

**Paper/Subject Selection (Dropdown - changes based on level):**

*Foundation Papers:*
- Accounting
- Business Laws
- Quantitative Aptitude
- Business Economics & Commercial Knowledge

*Intermediate (Group 1):*
- Accounting
- Corporate & Other Laws
- Finance

*Intermediate (Group 2):*
- Advanced Accounting
- Taxation
- Management Accounting

*Final (Group 1):*
- Financial Reporting
- Advanced Financial Management
- Advanced Auditing & Professional Ethics

*Final (Group 2):*
- Direct Tax Laws
- Indirect Tax Laws
- Integrated Business Solutions

**Additional Inputs (Optional):**
- Question Number (text input: "Q1", "Q2a", etc.)
- Section (for structured papers with multiple sections)
- Attempt Number (if same question is retaken)

**Technical Requirements:**
- Dynamic dropdown population based on level selection
- Client-side validation (all fields required except question number)
- Store selection in form state

**UI/UX Details:**
- Clean card layout with clear labeling
- Level selection on same screen as paper selection
- Logical flow: Level → Paper → Optional Inputs
- Help icon with tooltip: "Not sure which paper? Check your exam admit card"

---

#### 4.3 Answer Processing & Evaluation

**Feature Name:** AI-Powered Answer Evaluation Engine  
**User Story:** As a student, I want to submit my answers and receive instant evaluation with detailed feedback so that I know my answer quality score.

**Functional Requirements:**

**Processing Pipeline:**
1. **OCR Extraction** (Google Vision API)
   - Input: 1-30 images per Question and answer
   - Output: Combined text from all pages question - answer
   - Fallback: Manual text input if OCR confidence < 70%
   - Processing time: ~10-15 seconds for 5 pages

2. **Marking Scheme Retrieval** (Supabase)
   - Query: Select marking scheme by [Level, Paper, Question Number]
   - Return: Evaluation rubric, key points, common mistakes, ideal length

3. **AI Evaluation** (Google Gemini API)
   - Input: Extracted text + marking scheme
   - Processing: Multi-step evaluation against 5 criteria
   - Output: Structured JSON with scores and feedback

4. **Score Calculation**
   - Weighted scoring algorithm (see section 4.3.1)
   - Normalize to 100-point scale
   - Add grade letter (A+, A, B+, B, C, D)

5. **Result Storage** (Supabase)
   - Save evaluation record with all metadata
   - Link to user profile for history tracking

**Technical Requirements:**
- Queue system for processing (handle concurrent requests)
- Timeout: 60 seconds max per evaluation
- Error handling: Retry logic, fallback responses
- Logging for debugging & analytics

**User-Facing Requirements:**
- Show status updates: "Processing images...", "Analyzing answer...", "Generating feedback..."
- Display loading animation during processing
- Estimated time: "This should take ~30 seconds"
- Error messaging: Clear, actionable errors if processing fails

---

#### 4.3.1 Scoring Algorithm & Evaluation Criteria

**Evaluation Criteria Breakdown (5 Components):**

| Criterion | Description | Max Score | Weight | Key Assessment Points |
|-----------|-------------|-----------|--------|----------------------|
| **Conceptual Clarity** | Understanding of concepts vs. mechanical reproduction | 20 | 25% | Correct definitions, concept linking, logical flow, no misconceptions |
| **Structure & Format** | Organization, headings, professional presentation | 20 | 20% | Intro-Body-Conclusion flow, proper headings, section numbers, logical sequence |
| **Technical Accuracy** | Correct terminology, ICAI-specific formats, standards | 20 | 25% | Precise wording, correct Ind AS/Acts/Sections, calculation accuracy, prescribed formats |
| **Application & Analysis** | Problem-solving approach, case linking, assumptions | 20 | 20% | Real-world application, step-by-step methodology, justified assumptions, linkage to case facts |
| **Presentation** | Neatness, readability, professional communication | 10 | 10% | Bullet points usage, clarity of language, conciseness, no repetition |

**Total Score Calculation:**
```
Overall Score = 
  (Conceptual_Clarity × 0.25) + 
  (Structure_Format × 0.20) + 
  (Technical_Accuracy × 0.25) + 
  (Application_Analysis × 0.20) + 
  (Presentation × 0.10)
```

**Grade Mapping:**
- A+ (Excellent): 90-100
- A (Very Good): 80-89
- B+ (Good): 70-79
- B (Satisfactory): 60-69
- C (Needs Improvement): 50-59
- D (Poor): < 50

**Scoring Rubric Per Criterion:**

**Conceptual Clarity (20 points):**
- 18-20: Deep understanding, excellent conceptual links, no misconceptions
- 15-17: Strong understanding, good linking, minor gaps
- 12-14: Adequate understanding, some linking, minor errors
- 9-11: Basic understanding, weak linking, some confusion
- 6-8: Limited understanding, poor linking, significant gaps
- 3-5: Weak understanding, missing key concepts, major errors
- 0-2: No understanding or completely off-topic

**Structure & Format (20 points):**
- 18-20: Perfect structure (Intro-Body-Conclusion), clear headings, professional format
- 15-17: Good structure with minor gaps, mostly clear headings, mostly professional
- 12-14: Adequate structure, some organization issues, partially clear
- 9-11: Basic structure present, organization could improve, somewhat unclear
- 6-8: Weak structure, confusing organization, unclear presentation
- 3-5: Poor structure, very confusing, hard to follow
- 0-2: No structure, completely disorganized

**Technical Accuracy (20 points):**
- 18-20: All terminology correct, all standards/Acts cited correctly, 100% calculation accuracy
- 15-17: Most terminology correct, most standards cited, 95%+ accuracy
- 12-14: Good terminology, some standards correct, 85-95% accuracy
- 9-11: Adequate terminology, missing some standards, 70-85% accuracy
- 6-8: Some errors in terminology, major standards missing, 50-70% accuracy
- 3-5: Multiple errors, incorrect standards, 30-50% accuracy
- 0-2: Mostly incorrect or absent, < 30% accuracy

**Application & Analysis (20 points):**
- 18-20: Excellent real-world application, logical assumptions, detailed analysis, strong case linking
- 15-17: Good application, reasonable assumptions, decent analysis, clear linking
- 12-14: Adequate application, some assumptions, basic analysis, partial linking
- 9-11: Limited application, weak assumptions, minimal analysis, loose linking
- 6-8: Poor application, unreasonable assumptions, very basic analysis, weak linking
- 3-5: Weak or generic application, questionable assumptions, little analysis
- 0-2: No application or analysis, or completely irrelevant

**Presentation (10 points):**
- 9-10: Excellent readability, concise, proper bullet usage, polished language
- 8: Very good readability, mostly concise, good bullet usage, good language
- 6-7: Good readability, somewhat concise, adequate bullet usage, clear language
- 5: Acceptable readability, could be more concise, some bullet usage
- 3-4: Poor readability, verbose, minimal bullets, unclear language
- 1-2: Very poor readability, repetitive, no formatting, confusing
- 0: Illegible or incomprehensible

---

#### 4.4 Results Display & Feedback

**Feature Name:** Detailed Evaluation Report with Actionable Feedback  
**User Story:** As a student, I want to see my score breakdown and specific feedback so that I understand my strengths and areas for improvement.

**Functional Requirements:**

**Results Screen Layout:**

1. **Overall Score Card (Top)**
   - Circular progress indicator: 72/100 (large, centered)
   - Grade badge: "B+" with color coding (green for A+, yellow for B, red for C)
   - Encouraging message: "Good work! You're on the right track."
   - Comparison: "This is 8 points above average for this paper"

2. **Criterion Breakdown (Middle)**
   - Horizontal bar chart for each criterion
   - Show: [Criterion Name] [Score/20] [% Achieved] [Status Icon]
   - Example: "Conceptual Clarity: 18/20 (90%) ✓"
   - Color coding: Green (>80%), Yellow (60-80%), Red (<60%)
   - Sortable: Show highest scores first or by weight

3. **Detailed Feedback (Bottom)**
   - **Strengths Section (Green background)**
     - Bullet points of what was done well
     - Example: "✓ Excellent understanding of Ind AS 115"
     - Example: "✓ Proper case linking with logical reasoning"
   
   - **Areas for Improvement (Yellow background)**
     - Bullet points of what needs work
     - Example: "⚠ Missing proper section reference format"
     - Example: "⚠ Could be more concise - avoid repetition"
   
   - **Specific Recommendations (Blue background)**
     - Actionable tips to improve next time
     - Example: "→ Next time: Always start with definition → link to case → conclude"
     - Example: "→ Use 'However' and 'But' instead of repetitive phrases"
     - Example: "→ Add calculations in table format for clarity"

4. **Answer Quality Insights**
   - "Key Points Detected: 8/10" - Shows how many expected points were covered
   - "Missing Points: 2" - Lists specific points that were missed
   - "Word Count Analysis: 450 words (ideal: 300-400 words)" - Conciseness indicator

5. **Compare & Track**
   - Link: "View your 5 previous evaluations for this paper"
   - Mini chart: Score trend over time
   - Button: "Compare with Topper Answer" (if available)

**Technical Requirements:**
- Responsive design (mobile & desktop)
- Animated transitions for score reveal
- Print/Share functionality (generate shareable link)
- PDF download of evaluation report

**UI/UX Details:**
- Celebratory animation when score > 70
- Encouraging tone throughout
- Color psychology: Green (positive), Red (needs work), Blue (tips)
- Mobile-first design with touch-optimized buttons

---

#### 4.5 User Authentication & Profile

**Feature Name:** Student Authentication & Profile Management  
**User Story:** As a student, I want to create an account and track my evaluation history so that I can monitor my progress over time.

**Functional Requirements:**

**Authentication:**
- Sign-up with email + password
- OAuth integration (Google, Microsoft)
- Email verification required
- Password reset via email
- Session timeout: 7 days

**User Profile:**
- Profile picture (optional)
- Name, Email, Phone
- CA Level (Foundation/Intermediate/Final)
- Current Paper (if applicable)
- Coaching Institute (optional, for analytics)

**Preferences:**
- Notification preferences (email evaluation results)
- Language: English/Hindi
- Theme: Light/Dark mode
- Privacy: Public/Private profile (for leaderboards, if added)

**Technical Requirements:**
- JWT-based authentication
- Secure password hashing (bcrypt)
- Rate limiting: 10 login attempts per 15 minutes
- GDPR compliance: Data export, deletion

---

#### 4.6 Evaluation History & Progress Tracking

**Feature Name:** Student Evaluation Dashboard  
**User Story:** As a student, I want to see all my past evaluations and track my improvement so that I can see my progress.

**Functional Requirements:**

**History Page:**
- Table/List view of all evaluations
- Columns: Date, Paper, Level, Question #, Score, Grade, Status
- Sorting: By date (newest first), by score, by paper
- Filtering: By level, by paper, by date range, by score range
- Search: By paper name or question number

**Each Evaluation Card Shows:**
- Date submitted
- Paper name + question number
- Overall score (large)
- Grade (A+, B, etc.)
- 5-second preview: "Your answer showed good conceptual clarity but needs structural work"
- Quick actions: "View Full Report", "Delete"

**Progress Dashboard:**
- **Line chart:** Score trend over past 20 evaluations (X-axis: Date, Y-axis: Score)
- **Paper-wise Stats:** Average score per paper + number of evaluations
- **Level-wise Stats:** Average score per level (Foundation/Inter/Final)
- **Insights:** "You've improved by 12 points in Tax over last month"

**Technical Requirements:**
- Efficient database queries (pagination for large history)
- Caching for dashboard stats
- Export to CSV/Excel

---

### Phase 2 (Enhanced) - Weeks 7-10

#### 4.7 Keyword Highlighting & Point Detection

**Feature Name:** Answer Comprehensiveness Analyzer  
**User Story:** As a student, I want to see which key points I covered and which I missed so that I know exactly what to include next time.

**Functional Requirements:**
- Highlight extracted text showing:
  - ✓ Key points detected (green highlight)
  - ✗ Key points missed (red sidebar note)
  - ⚠ Partially addressed points (yellow highlight)
- Show side-by-side: Your answer vs. Expected points
- Coverage meter: "You covered 8/10 expected points (80%)"
- Missing points list with descriptions

---

#### 4.8 Comparison with Topper Answers

**Feature Name:** Topper Answer Comparison  
**User Story:** As a student, I want to compare my answer with a topper's answer so that I can understand the quality difference and learn from it.

**Functional Requirements:**
- Link: "See how a topper answered this question"
- Side-by-side comparison: Your answer vs. Topper answer
- Highlight differences:
  - Structure differences (color-coded)
  - Additional points included by topper
  - Formatting/presentation differences
- Topper's score for reference
- Analysis: "Topper included 2 additional points you missed..."

---

#### 4.9 Subject-Specific Templates & Guidelines

**Feature Name:** Answer Writing Guide Library  
**User Story:** As a student, I want to access guidelines for different question types so that I write answers in the correct format from the start.

**Functional Requirements:**
- Library of answer templates for different question types:
  - **Accounting:** "How to prepare a Balance Sheet", "Format for Journal Entries"
  - **Tax:** "How to structure a tax opinion", "Case linking format"
  - **Audit:** "Standard points for audit procedures", "Working paper format"
- Each template includes:
  - Ideal structure
  - Key points to cover (checklist)
  - Sample answer excerpt
  - Common mistakes to avoid
  - ICAI guidelines reference

---

#### 4.10 PDF Report Download

**Feature Name:** Shareable Evaluation Report  
**User Story:** As a student, I want to download my evaluation report as PDF so that I can share it with my mentor or save it for records.

**Functional Requirements:**
- Download button on results page
- PDF includes:
  - Overall score + grade
  - 5-criterion breakdown with scores
  - Detailed feedback (strengths, areas for improvement, recommendations)
  - Answer preview (first 1 page of uploaded images)
  - Date & student info
  - Disclaimer: "This is an automated evaluation based on AI analysis"

---

## 5. Technical Architecture

### Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | v0/Lovable (React) | Web UI with drag-drop, forms, results display |
| **Image Processing** | Google Cloud Vision API | OCR for text extraction from handwritten answers |
| **Backend Functions** | Google Cloud Functions (Python) | Process images, call APIs, orchestrate evaluation |
| **AI Evaluation** | Google Gemini API 1.5 | Analyze extracted text against rubrics |
| **Workflow Automation** | n8n (self-hosted or cloud) | Orchestrate: upload → OCR → evaluation → storage |
| **Database** | Supabase (PostgreSQL) | User profiles, evaluations, marking schemes |
| **File Storage** | Supabase Storage (S3) | Store uploaded images & extracted text |
| **Authentication** | Supabase Auth + JWT | User login, session management |
| **API Gateway** | n8n webhooks | Expose endpoints for frontend |
| **Monitoring** | Google Cloud Logging + Sentry | Error tracking, performance monitoring |

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (v0/Lovable)                     │
│  ┌─────────────┐ ┌──────────────┐ ┌──────────────┐          │
│  │   Upload    │ │   Selector   │ │   Results    │          │
│  │  Component  │ │   Component  │ │  Component   │          │
│  └──────┬──────┘ └──────┬───────┘ └──────┬───────┘          │
└─────────┼────────────────┼────────────────┼────────────────┘
          │                │                │
          └────────────────┼────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
    ┌────────────┐  ┌────────────┐  ┌────────────┐
    │   n8n      │  │ Supabase   │  │  Google    │
    │  Webhook   │  │  Auth      │  │   Cloud    │
    └─────┬──────┘  └────────────┘  │  Logging   │
          │                          └────────────┘
          │
    ┌─────┴─────────────────────────────────┐
    │                                       │
    ▼                                       ▼
┌─────────────────┐              ┌──────────────────┐
│  Google Cloud   │              │   Google Cloud   │
│   Functions     │              │   Vision API     │
│   (Evaluation)  │              │    (OCR)         │
└────────┬────────┘              └────────┬─────────┘
         │                                │
         └────────────┬────────────────────┘
                      │
            ┌─────────┴──────────┐
            │                    │
            ▼                    ▼
    ┌──────────────────┐  ┌──────────────────┐
    │  Google Gemini   │  │   Supabase DB    │
    │  API (Eval)      │  │  (Store Results) │
    └──────────────────┘  └──────────────────┘
```

### Data Flow

```
1. User uploads images + selects level/paper
   └─> Frontend validates, compresses images
   └─> Triggers n8n webhook with form data

2. n8n orchestrates workflow
   └─> Step 1: Call Google Vision API with images
      └─> Output: OCR text (all pages combined)
   
   └─> Step 2: Query Supabase for marking scheme
      └─> Output: Rubric + key points for this paper
   
   └─> Step 3: Call Google Cloud Function (evaluation)
      └─> Input: OCR text + rubric
      └─> Calls Google Gemini API with structured prompt
      └─> Output: Scores (5 criteria) + feedback
   
   └─> Step 4: Save to Supabase (evaluations table)
      └─> Store: user_id, paper, scores, feedback, images
   
   └─> Step 5: Return results to frontend
      └─> Display results page with score + feedback

3. Frontend shows results
   └─> User sees score card, criterion breakdown, feedback
   └─> Option to view history or download report
```

### Database Schema (Supabase)

```sql
- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  phone VARCHAR(20),
  password_hash VARCHAR(255),
  profile_picture_url TEXT,
  ca_level VARCHAR(50), -- Foundation, Intermediate, Final
  current_paper VARCHAR(100),
  coaching_institute VARCHAR(255),
  preferences JSONB, -- language, theme, notifications
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Evaluations table
CREATE TABLE evaluations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  level VARCHAR(50), -- Foundation, Intermediate, Final
  paper VARCHAR(100), -- Accounting, Tax, etc.
  question_number VARCHAR(20),
  section VARCHAR(100),
  
  -- Extracted content
  extracted_text TEXT,
  image_urls TEXT[], -- array of image URLs in Supabase Storage
  image_count INT,
  
  -- Scores (5 criteria) with validation constraints
  conceptual_clarity_score INT CHECK (conceptual_clarity_score >= 0 AND conceptual_clarity_score <= 20),
  structure_format_score INT CHECK (structure_format_score >= 0 AND structure_format_score <= 20),
  technical_accuracy_score INT CHECK (technical_accuracy_score >= 0 AND technical_accuracy_score <= 20),
  application_analysis_score INT CHECK (application_analysis_score >= 0 AND application_analysis_score <= 20),
  presentation_score INT CHECK (presentation_score >= 0 AND presentation_score <= 10),
  
  -- Overall
  overall_score INT CHECK (overall_score >= 0 AND overall_score <= 100),
  grade VARCHAR(5), -- A+, A, B+, B, C, D
  
  -- Feedback
  strengths TEXT[],
  improvements TEXT[],
  recommendations TEXT[],
  key_points_detected INT,
  key_points_expected INT,
  missing_points TEXT[],
  
  -- Metadata
  ocr_confidence DECIMAL,
  processing_time_ms INT,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Marking schemes table (populated by you)
CREATE TABLE marking_schemes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level VARCHAR(50), -- Foundation, Intermediate, Final
  paper VARCHAR(100), -- Accounting, Tax, etc.
  question_number VARCHAR(20),
  
  -- Rubric
  evaluation_criteria JSONB, -- structured rubric for 5 criteria
  key_points TEXT[], -- array of expected key points
  common_mistakes TEXT[], -- array of common mistakes
  ideal_length VARCHAR(50), -- e.g., "2-3 pages"
  
  -- References
  icai_marking_scheme_url TEXT,
  reference_standards TEXT[], -- e.g., ["Ind AS 115", "AS 28"]
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Sample answers table
CREATE TABLE sample_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level VARCHAR(50),
  paper VARCHAR(100),
  question_number VARCHAR(20),
  
  answer_text TEXT,
  answer_images TEXT[], -- array of image URLs
  answer_score INT CHECK (answer_score >= 0 AND answer_score <= 100),
  grade VARCHAR(5),
  
  -- Metadata
  is_topper_answer BOOLEAN,
  source VARCHAR(255), -- e.g., "ICAI Official", "Student Submission"
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- User progress summary (for dashboard analytics)
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Stats
  total_evaluations INT DEFAULT 0,
  average_score DECIMAL,
  highest_score INT,
  lowest_score INT,
  
  -- By level
  foundation_avg DECIMAL,
  intermediate_avg DECIMAL,
  final_avg DECIMAL,
  
  -- By paper (stored as JSONB for flexibility)
  scores_by_paper JSONB, -- e.g., {"Accounting": 72, "Tax": 65}
  
  last_evaluation_date TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Feedback from users (for product improvement)
CREATE TABLE user_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  evaluation_id UUID REFERENCES evaluations(id),
  
  feedback_type VARCHAR(50), -- accurate, inaccurate, helpful, not_helpful
  comments TEXT,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 6. API Endpoints & Integrations

### Internal APIs (n8n Webhooks)

**Endpoint 1: Upload Answer for Evaluation**
```
POST /api/v1/evaluate-answer
Request:
{
  "user_id": "uuid",
  "images": [file1, file2, ...],
  "level": "Intermediate",
  "paper": "Accounting",
  "question_number": "Q1"
}
Response:
{
  "evaluation_id": "uuid",
  "status": "processing",
  "estimated_time_seconds": 30
}
```

**Endpoint 2: Get Evaluation Results**
```
GET /api/v1/evaluations/{evaluation_id}
Response:
{
  "id": "uuid",
  "overall_score": 72,
  "grade": "B+",
  "scores": {
    "conceptual_clarity": 18,
    "structure_format": 14,
    "technical_accuracy": 16,
    "application_analysis": 14,
    "presentation": 10
  },
  "feedback": {
    "strengths": ["Good understanding of concepts", ...],
    "improvements": ["Missing proper formatting", ...],
    "recommendations": ["Use subheadings", ...]
  },
  "key_points_detected": 8,
  "key_points_expected": 10,
  "missing_points": ["Mention Ind AS 115", ...]
}
```

**Endpoint 3: Get User Evaluation History**
```
GET /api/v1/users/{user_id}/evaluations?limit=20&offset=0
Response:
{
  "evaluations": [
    {
      "id": "uuid",
      "date": "2025-12-12",
      "paper": "Accounting",
      "score": 72,
      "grade": "B+"
    },
    ...
  ],
  "total": 45
}
```

### External API Integrations

**1. Google Cloud Vision API**
- Used for: OCR (Optical Character Recognition)
- Auth: Service account credentials
- Rate limit: 600 requests/minute
- Cost: ~₹0.60 per 1000 images

**2. Google Gemini API (1.5 Pro)**
- Used for: Answer evaluation & feedback generation
- Auth: API key
- Rate limit: 2 million tokens/minute (free tier)
- Cost: Input ₹0.075/million tokens, Output ₹0.30/million tokens
- Model: gemini-1.5-pro

**3. Supabase API**
- Used for: Database, authentication, file storage
- Auth: API key (public/private)
- Rate limits: Generous on free tier

---

## 7. Content & Data Requirements

### Marking Schemes Database

**You need to create:**
1. **ICAI Marking Scheme Extracts** - for each paper/level
   - Expected key points (5-15 per question)
   - Proper format/structure requirements
   - Applicable standards/Acts/Provisions
   - Common mistakes

2. **Sample Answers** (Minimum 5 per paper, ideally 10)
   - Topper-level answers (80-100 marks)
   - Good answers (70-79 marks)
   - Average answers (60-69 marks)
   - Annotated with key points covered

3. **Answer Templates** (for Phase 2)
   - Structure templates for different question types
   - Checklists for each paper
   - Format guidelines

### Data Specifications

**Marking Scheme Entry Format:**
```json
{
  "level": "Intermediate",
  "paper": "Accounting",
  "question_number": "Q1",
  "marking_scheme": {
    "key_points": [
      {"point": "Definition of Revenue per Ind AS 115", "weightage": 2},
      {"point": "Mention performance obligations", "weightage": 2},
      {"point": "Discuss transaction price", "weightage": 2},
      {"point": "Explain timing of revenue recognition", "weightage": 3},
      {"point": "Proper journal entry format", "weightage": 1}
    ],
    "ideal_length": "2-3 pages",
    "structure": {
      "introduction": "Define revenue and context",
      "body": ["Explain Ind AS 115 requirements", "Link to case facts"],
      "conclusion": "Summary with journal entries"
    },
    "common_mistakes": [
      "Forgetting to mention performance obligations",
      "Incorrect journal entry format",
      "Missing transaction price discussion"
    ],
    "formatting_requirements": {
      "use_headings": true,
      "use_bullet_points": true,
      "show_calculations": "in table/format"
    }
  }
}
```

**Sample Answer Entry Format:**
```json
{
  "level": "Intermediate",
  "paper": "Accounting",
  "question_number": "Q1",
  "answer_text": "[Full text of topper's answer]",
  "answer_score": 95,
  "key_points_covered": 14,
  "analysis": {
    "strengths": ["Perfect structure", "All key points covered", "Excellent formatting"],
    "learning_points": ["Use of examples", "Clear linking to Ind AS", "Professional presentation"]
  }
}
```

---

## 8. User Experience Flow

### Core User Journey

```
User Visits App
      ↓
[First Time?] → Sign up / Login
      ↓
Dashboard / Upload Page
      ↓
Select: Foundation / Inter / Final
      ↓
Select: Paper (Accounting, Tax, etc.)
      ↓
Upload Images (Drag-drop)
      ↓
Click "Evaluate My Answer"
      ↓
[Processing Screen]
"Extracting text..." → "Analyzing..." → "Generating feedback..."
      ↓
[Results Page]
Overall Score 72/100 Grade: B+
   ↓
   ├─ View Criterion Breakdown
   ├─ Read Feedback (Strengths/Improvements)
   ├─ See Missing Key Points
   ├─ Compare with Topper Answer [Phase 2]
   ├─ Download PDF Report [Phase 2]
   └─ View Evaluation History
```

### Key Interactions

1. **Upload Experience**
   - Smooth drag-drop with visual feedback
   - Image preview before submitting
   - One-click reordering

2. **Loading Experience**
   - Progress updates: "Page 1 of 5...", "Analyzing content..."
   - Estimated time: "About 30 seconds"
   - Option to wait or come back later

3. **Results Experience**
   - Celebratory animation if score > 70
   - Encouraging tone throughout
   - Clear call-to-action: "Try another answer" or "View history"

4. **History Experience**
   - Easy browsing of past evaluations
   - Quick re-evaluation of same paper
   - Visual progress chart

---

## 9. Success Metrics & KPIs

### Phase 1 (MVP) - Success Criteria

| Metric | Target | Measurement |
|--------|--------|-------------|
| **User Acquisition** | 5,000 sign-ups in Month 1 | Google Analytics, Supabase Auth logs |
| **Evaluation Accuracy** | 85%+ match with expert evaluation | Manual validation: 100 evaluations |
| **Processing Speed** | < 45 seconds average | Google Cloud Logging |
| **Uptime** | 99.5% | Monitoring dashboard |
| **User Retention** | 30% DAU (Daily Active Users) | Supabase analytics |
| **Conversion to Premium** | 5-10% premium adoption | Supabase user table |
| **User Rating** | 4.0+ stars (if mobile app) | App store ratings |
| **Evaluation Quality Feedback** | < 5% mark as inaccurate | Feedback table data |

### Phase 2 (Enhanced) - Additional KPIs

| Metric | Target |
|--------|--------|
| **Monthly Evaluations per User** | 15+ (repeat usage) |
| **Comparison Feature Usage** | 40%+ of users use topper comparison |
| **Report Download Rate** | 25%+ of users download PDF |
| **B2B Partnerships** | 5+ coaching platforms integrated |
| **Content Completeness** | 100+ marking schemes, 500+ sample answers |

---

## 10. Go-to-Market Strategy

### Target Audience (Phase 1)

**Primary:** CA Intermediate students (largest segment, 50,000+ annually)  
**Secondary:** CA Final students (15,000+ annually)  
**Tertiary:** CA Foundation students (20,000+ annually)

### Marketing Channels

1. **Your YouTube Channel (Highest ROI)**
   - Video: "New tool I built for CA students - Free answer evaluation"
   - Community post: "Try our new answer evaluator"
   - Expected reach: 50k+ impressions, 2-5% CTR = 1,000-2,500 visits

2. **YouTube Partnerships**
   - Collaborate with other CA educators
   - Mention tool in their videos
   - Target: 20-30 CA YouTubers with 50k+ subscribers each

3. **WhatsApp/Telegram Communities**
   - Join CA student groups
   - Share tool link (not spammy)
   - Offer free evaluations for first 100 users

4. **Coaching Platforms**
   - Reach out to LawsikhoCA, CiscoCA, AVADA, DrCAStudyGroups
   - B2B integration: Embed tool in their platform
   - Revenue share model

5. **Social Media**
   - Instagram reels: "This CA answer got 95/100"
   - Twitter: Thread on common answer mistakes
   - LinkedIn: Thought leadership content

6. **Reddit & Forums**
   - Participate in r/ca, r/CAstudies
   - Answer questions, mention tool naturally

### Pricing Strategy

**Phase 1 (Bootstrap):**
- Completely FREE for MVP (first 3 months)
- Build user base & get feedback
- Collect testimonials

**Phase 2 (Freemium Model):**
- Free tier: 5 evaluations/month, basic feedback
- Premium tier: ₹499/month (unlimited evaluations, full feedback, PDF downloads)
- Annual plan: ₹4,999/year (20% discount)

**B2B Pricing:**
- Per-student pricing: ₹50-100 per student/month
- Bulk discount for 100+ students
- Revenue share model (70-30): 70% to you

---

## 11. Development Roadmap

### Timeline: 12-Week Development Cycle

**Week 1-2: Scoping & Setup**
- [ ] Finalize app name & branding
- [ ] Set up Google Cloud project (Vision API + Cloud Functions)
- [ ] Create Supabase project & schema
- [ ] Design UI mockups in Figma

**Week 3-4: Frontend Development (v0/Lovable)**
- [ ] Image upload component (drag-drop)
- [ ] Level/paper selector
- [ ] Results display page
- [ ] Basic responsive layout
- [ ] User authentication UI

**Week 5-6: Backend Development**
- [ ] Google Cloud Functions setup (OCR pipeline)
- [ ] n8n workflow configuration
- [ ] Gemini API integration for evaluation
- [ ] Database schema & initial data

**Week 7-8: Integration & Testing**
- [ ] Connect frontend to backend
- [ ] Test OCR with 50+ sample images
- [ ] Test evaluation accuracy (compare vs. manual)
- [ ] Populate marking schemes (you + 1 content person)
- [ ] Load testing (simulate 100+ concurrent users)

**Week 9-10: Polish & Launch Prep**
- [ ] UI/UX refinement based on testing
- [ ] Performance optimization
- [ ] Security audit
- [ ] User documentation
- [ ] Create marketing materials

**Week 11: Soft Launch**
- [ ] Internal testing with team
- [ ] Soft launch to YouTube channel
- [ ] Collect feedback from 100 beta users
- [ ] Fix critical issues

**Week 12: Official Launch**
- [ ] Full marketing push
- [ ] YouTube video announcement
- [ ] Social media campaign
- [ ] Monitor support tickets

### Post-Launch (Phase 2 - Months 4-6)

**Month 4:**
- [ ] Implement keyword highlighting
- [ ] Add topper answer comparison
- [ ] Build evaluation history dashboard

**Month 5:**
- [ ] Subject-specific answer templates
- [ ] PDF report generation
- [ ] B2B integration APIs

**Month 6:**
- [ ] Mobile app development (React Native/Flutter)
- [ ] Coaching platform integrations
- [ ] Analytics & insights dashboard

---

## 12. Risk Analysis & Mitigation

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|-----------|
| **Low OCR accuracy (<70%)** | Users distrust tool | Medium | Use high-quality image guidelines, add manual text input option, test extensively |
| **Inaccurate AI evaluation** | Users give negative feedback | High | Combine AI with rule-based scoring, have domain experts validate, collect feedback loops |
| **High API costs** | Profitability hurt | Low | Optimize API calls, cache results, batch processing, negotiate with providers |
| **Low user adoption** | Slow growth | Medium | Strong YouTube promotion, free tier, partnerships with coaching platforms |
| **Data privacy concerns** | User retention hit | Low | GDPR compliance, clear privacy policy, no data selling, secure infrastructure |
| **Competitors copy idea** | Market share loss | Medium | Build strong brand, focus on unique content (topper answers), B2B partnerships |
| **Server downtime** | Revenue loss + reputation | Low | 99.5% uptime SLA, redundancy, monitoring alerts, backup systems |

---

## 13. Success Factors & Critical Dependencies

### Internal Success Factors
1. **Content Quality:** Comprehensive, accurate marking schemes for all papers
2. **Sample Answers:** Access to topper-level answers for comparison
3. **User Feedback Loop:** Regular collection & iteration based on student feedback
4. **YouTube Promotion:** Leverage your channel for user acquisition

### External Dependencies
1. **Google Cloud APIs:** OCR & Gemini availability
2. **Supabase Stability:** Database uptime
3. **Market Timing:** CA exam cycles (Jan & May/June)
4. **Regulatory:** ICAI policy changes (unlikely, but possible)

---

## 14. Appendix: Glossary & Definitions

- **ICAI:** Institute of Chartered Accountants of India
- **CA Foundation/Intermediate/Final:** Three levels of CA exam qualification
- **OCR:** Optical Character Recognition (technology to extract text from images)
- **Gemini API:** Google's AI model for text analysis
- **Supabase:** Open-source Firebase alternative (database + auth + storage)
- **n8n:** Workflow automation platform for connecting APIs
- **Marking Scheme:** ICAI's official rubric for evaluating answers
- **Rubric:** Evaluation criteria with scoring guidelines
- **Topper:** Student who scores 90%+ marks
- **CAT:** Common Admission Test (not related; mentioned for clarity)
- **Ind AS:** Indian Accounting Standards

---

## 15. Contact & Approval

**Document Owner:** [Your Name]  
**Last Updated:** December 12, 2025  
**Next Review Date:** January 15, 2026  

**Approved By:**
- Product Manager: _____________
- Technical Lead: _____________
- Business Lead: _____________

---

**END OF PRD**
