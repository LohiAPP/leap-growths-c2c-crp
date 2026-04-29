export interface StudentInfoState {
  fullName: string;
  college: string;
  branch: string;
  yearOfStudy: string;
  phoneNumber: string;
  emailAddress: string;
}

export interface FormState {
  studentInfo: StudentInfoState;
  
  // Part A
  generalRatings: Record<string, number>;
  generalMCQs: Record<string, string>;
  generalOpen: {
    biggestFear: string;
    desiredHabit: string;
    holdingBack: string;
  };

  // Week 1
  w1_ratings: Record<string, number>;
  swot: { strengths: string; weaknesses: string; opportunities: string; threats: string; };
  limitingBeliefs: { b1: string; r1: string; b2: string; r2: string; };
  ownership: string;

  // Week 2
  w2_ratings: Record<string, number>;
  prep: { point: string; reason: string; example: string; closing: string; };
  fearProgress: string;
  comfortZone: string;
  starAnswer: string;

  // Week 3
  w3_ratings: Record<string, number>;
  stressTool: string;
  stressScenario: string;
  nvc: { observation: string; feeling: string; need: string; request: string; };
  discPrimary: string;
  discChallenge: string;

  // Week 4
  w4_ratings: Record<string, number>;
  eisenhower: { q1: string; q2: string; q3: string; q4: string; };
  habits: Array<{ habit: string; status: string; }>;
  smartGoal: string;
  priorityAction: string;

  // Feedback
  fb_stars: Record<string, number>;
  fb_readiness: string;
  fb_impact: string;
  fb_recommend: string;
  fb_liked: string;
  fb_better: string;
  fb_breakthrough: string;
  fb_suggest: string;
}
