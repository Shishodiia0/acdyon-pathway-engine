export type Qualification =
  | 'high_school'
  | 'diploma'
  | 'bachelors'
  | 'masters'
  | 'phd'
  | 'other';

export type Recommendation =
  | 'Certification Program'
  | 'DBA'
  | 'PhD'
  | 'Honorary Doctorate';

export interface ProfileInput {
  fullName: string;
  email: string;
  highestQualification: Qualification;
  yearsExperience: number;
  currentProfession: string;
  careerGoal: string;
}

export interface RecommendationOutput {
  recommendation: Recommendation;
  reason: string;
  nextSteps: string[];
  badge: string;
  color: string;
}

const QUALIFICATION_WEIGHT: Record<Qualification, number> = {
  high_school: 1,
  diploma: 2,
  bachelors: 3,
  masters: 4,
  phd: 5,
  other: 2,
};

const RESEARCH_KEYWORDS = [
  'research', 'academia', 'academic', 'professor', 'scientist',
  'scholar', 'publication', 'phd', 'doctorate', 'teaching', 'faculty',
];

const LEADERSHIP_KEYWORDS = [
  'ceo', 'cto', 'coo', 'cxo', 'executive', 'director', 'vp', 'president',
  'founder', 'entrepreneur', 'leader', 'impact', 'legacy', 'honorary',
  'recognition', 'award', 'distinguished', 'pioneer',
];

const BUSINESS_KEYWORDS = [
  'business', 'management', 'strategy', 'consulting', 'finance',
  'marketing', 'operations', 'mba', 'corporate', 'enterprise',
  'startup', 'product', 'growth',
];

function containsKeywords(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase();
  return keywords.some((kw) => lower.includes(kw));
}

export function generateRecommendation(profile: ProfileInput): RecommendationOutput {
  const { highestQualification, yearsExperience, careerGoal, currentProfession } = profile;
  const qualWeight = QUALIFICATION_WEIGHT[highestQualification];
  const combinedText = `${careerGoal} ${currentProfession}`;

  const wantsResearch = containsKeywords(combinedText, RESEARCH_KEYWORDS);
  const wantsLeadership = containsKeywords(combinedText, LEADERSHIP_KEYWORDS);
  const wantsBusiness = containsKeywords(combinedText, BUSINESS_KEYWORDS);

  // --- Decision Matrix ---

  // Honorary Doctorate: 10+ years, leadership/impact goal OR senior executive
  if (
    yearsExperience >= 10 &&
    (wantsLeadership || qualWeight >= 4)
  ) {
    return {
      recommendation: 'Honorary Doctorate',
      reason: `With ${yearsExperience}+ years of professional experience and a ${highestQualification.replace('_', ' ')} background, you have demonstrated the depth of impact and leadership that honorary doctorate recognition celebrates. Your career goal around "${careerGoal.slice(0, 60)}..." aligns perfectly with this distinguished pathway.`,
      nextSteps: [
        'Document your key industry contributions and publications',
        'Build relationships with university boards and industry bodies',
        'Compile a portfolio of your community and professional impact',
        'Engage with professional associations in your field',
      ],
      badge: '🎓',
      color: '#f59e0b',
    };
  }

  // PhD: Research-oriented OR strong academics with 3+ years
  if (
    wantsResearch ||
    (qualWeight >= 4 && yearsExperience >= 3)
  ) {
    return {
      recommendation: 'PhD',
      reason: `Your academic background (${highestQualification.replace('_', ' ')}) and career aspirations point strongly toward doctoral research. A PhD will give you the academic credibility, research methodology, and deep expertise needed to achieve your goal: "${careerGoal.slice(0, 60)}...". With ${yearsExperience} years of practical experience, you bring valuable real-world insight to research.`,
      nextSteps: [
        'Identify 3–5 universities with strong programs in your field',
        'Connect with potential research supervisors',
        'Prepare a compelling research proposal',
        'Explore funded PhD positions and scholarships',
      ],
      badge: '🔬',
      color: '#8b5cf6',
    };
  }

  // DBA: Business/management focus, 2+ years experience, bachelor's+
  if (
    (wantsBusiness || yearsExperience >= 5) &&
    qualWeight >= 3
  ) {
    return {
      recommendation: 'DBA',
      reason: `A Doctor of Business Administration (DBA) is the ideal next step for a professional like you. With ${yearsExperience} years in ${currentProfession} and a ${highestQualification.replace('_', ' ')} degree, the DBA bridges academic rigor with real-world application — helping you achieve your goal of "${careerGoal.slice(0, 60)}...". It's the practitioner's doctorate.`,
      nextSteps: [
        'Research accredited DBA programs (UK, US, Australia)',
        'Identify a business problem you want to research for your thesis',
        'Prepare your professional portfolio and references',
        'Apply for part-time or executive DBA tracks',
      ],
      badge: '💼',
      color: '#0ea5e9',
    };
  }

  // Default: Certification Program
  return {
    recommendation: 'Certification Program',
    reason: `Based on your current experience of ${yearsExperience} year(s) and your ${highestQualification.replace('_', ' ')} qualification, the most impactful next step is a targeted certification program. This will rapidly upskill you, boost your credibility, and directly accelerate your progress toward "${careerGoal.slice(0, 60)}...". Certifications offer the best ROI at this stage of your career.`,
    nextSteps: [
      'Identify top certifications in your industry (e.g., PMP, AWS, CFA, CPA)',
      'Enroll in an online course on Coursera, edX, or LinkedIn Learning',
      'Join professional communities and networking groups',
      'Plan your learning roadmap for the next 12 months',
    ],
    badge: '📜',
    color: '#10b981',
  };
}
