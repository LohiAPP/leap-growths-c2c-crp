# Product Architecture Breakdown

Analysis of the C2C-CRP Self-Analysis & Feedback Form into a scalable full-stack architecture.

## 1. Component Breakdown (React / Next.js)

We will break the monolithic HTML structure into modular, reusable components using modern UI patterns.

### Core Layout Components
- **`Header`**: Contains the title, branding ("LEAP Growths Academy"), module pills, overall progress bar, and step labels.
- **`StudentInfo`**: The top section collecting student baseline data.
- **`TabNavigation`**: Tab headers mapping to logical segments of the assessment.
- **`FormContainer`**: Manages the multi-step wizard state and navigation buttons (`Back`, `Next`, `Submit`).

### Reusable Input Components
- **`RatingScale`**: A 1–10 horizontal scale for competencies and weekly reflections.
- **`MCQGroup`**: A radio-button array for multiple-choice readiness questions.
- **`SWOTGrid`**: A styled 2x2 grid component for Strengths, Weaknesses, Opportunities, and Threats.
- **`OpenField`**: A generic textarea with character limit hints.
- **`StarRating`**: A row-based 1–5 star component for overall session feedback.

### Form Sections (Dynamic Views)
- **`PartA_SelfAnalysis`**: Baseline general competencies & reflections.
- **`Week1_Identity`**: Mindset shifts, SWOT, limiting beliefs, ownership commitments.
- **`Week2_Communication`**: PREP framework log, public speaking fear progress, STAR+ interview question.
- **`Week3_EI`**: Stress mastery logs, NVC conflict resolution frameworks, DISC identification.
- **`Week4_Discipline`**: Eisenhower matrix audit, SMART+ goals, 5 Core Habits commitment.
- **`SessionFeedback`**: Final assessments & recommendations.

## 2. State Structure (React State Management)

Using **React Hook Form** with **Zod** schema validation is recommended for multi-step scalability and easy schema tracking.

```typescript
export interface FormState {
  studentInfo: {
    fullName: string;
    college: string;
    branch: string;
    yearOfStudy: string;
    phoneNumber: string;
    emailAddress: string;
  };
  partA: {
    competencies: Record<string, number>; // e.g., { g_comm: 8, g_conf: 5 }
    readinessMCQ: Record<string, string>; // e.g., { q1: 'a', q2: 'c' }
    openReflections: {
      biggestFear: string;
      desiredHabit: string;
      holdingBack: string;
    };
  };
  weeklyReflections: {
    week1: {
      mindsetRatings: Record<string, number>;
      swot: { strengths: string; weaknesses: string; opportunities: string; threats: string; };
      limitingBeliefs: Array<{ belief: string; reframe: string }>;
      ownershipCommitment: string;
    };
    week2: {
      communicationRatings: Record<string, number>;
      prepModel: { point: string; reason: string; example: string; closingPoint: string; };
      speakingFearProgress: { relationship: string; comfortZoneMoment: string; starAnswer: string; };
    };
    week3: {
      eiRatings: Record<string, number>;
      stressToolUsed: string;
      stressScenario: string;
      nvcPractice: { observation: string; feeling: string; need: string; request: string; };
      discStyle: { primary: string; challenge: string; strategy: string; };
    };
    week4: {
      disciplineRatings: Record<string, number>;
      eisenhowerAudit: { q1: string; q2: string; q3: string; q4: string; };
      coreHabits: Array<{ habit: string; status: string; }>;
      smartGoal: string;
      priorityAction: string;
    };
  };
  feedback: {
    aspectRatings: Record<string, number>; // 1-5 scale
    needAssessment: Record<string, string>;
    openFeedback: {
      likedMost: string;
      improvements: string;
      biggestBreakthrough: string;
      teamMessage: string;
    };
  };
}
```

## 3. API Design

RESTful endpoints for storing and tracking progress.

### `POST /api/submissions`
- **Purpose**: Persist completed form answers.
- **Request Body**: Complete `FormState` object.
- **Response**: `201 Created` with a generated unique submission ID.

### `GET /api/submissions/:id` (Optional/Internal Admin)
- **Purpose**: Fetch details of a single student submission.
- **Response**: Populated submission payload.

### `POST /api/submissions/draft`
- **Purpose**: Autosave current progress per step.
- **Payload**: Partial `FormState`.

## 4. Database Schema (PostgreSQL via Prisma/SQL)

A highly robust, normalized data model tracking students, submissions, answers, and textual logs.

```mermaid
erDiagram
  STUDENTS ||--o{ SUBMISSIONS : makes
  SUBMISSIONS ||--o{ COMPETENCIES : captures
  SUBMISSIONS ||--o{ MCQ_ANSWERS : answers
  SUBMISSIONS ||--o{ TEXT_LOGS : records
  SUBMISSIONS ||--o{ WEEKLY_HABITS : commits

  STUDENTS {
    uuid id PK
    string full_name
    string email UK
    string phone
    string college
    string branch
    string year_of_study
    timestamp created_at
  }

  SUBMISSIONS {
    uuid id PK
    uuid student_id FK
    timestamp submitted_at
    boolean is_draft
  }

  COMPETENCIES {
    uuid id PK
    uuid submission_id FK
    string section_key
    string competency_key
    int score
  }

  MCQ_ANSWERS {
    uuid id PK
    uuid submission_id FK
    string section_key
    string question_key
    string selected_value
  }

  TEXT_LOGS {
    uuid id PK
    uuid submission_id FK
    string section_key
    string prompt_key
    text response_text
  }

  WEEKLY_HABITS {
    uuid id PK
    uuid submission_id FK
    int habit_order
    string description
    string status
  }
```

## 5. Data Flow Architecture

```
[UI Component] 
      ↓ (React Hook Form)
[Zod Schema Validation (Client)]
      ↓ (fetch POST /api/submissions)
[Next.js API Route handler]
      ↓ (Zod Schema Validation (Server) + Prisma)
[PostgreSQL Database]
```

## 6. Recommended Next.js App Directory Structure

```
leapgrowth-app/
├── app/
│   ├── api/
│   │   └── submissions/
│   │       ├── route.ts
│   │       └── draft/
│   │           └── route.ts
│   ├── page.tsx          # Main assessment wizard page
│   └── success/
│       └── [id]/
│           └── page.tsx  # Dynamic results & scoring screen
├── components/
│   ├── ui/               # Generic primitive wrappers (Card, Button, Input)
│   ├── forms/            # Specific section wizards
│   │   ├── PartA.tsx
│   │   ├── Week1.tsx
│   │   └── ...
│   └── shared/
│       ├── Header.tsx
│       └── Navigation.tsx
├── lib/
│   ├── prisma.ts         # Database connection client
│   └── validations.ts    # Zod schemas for forms
└── types/
    └── index.ts          # Shared TypeScript models
```
