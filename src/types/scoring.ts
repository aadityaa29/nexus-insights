export interface StartupScores {
  marketOpportunity: number;
  competitionRisk: number;
  revenuePotential: number;
  executionDifficulty: number;
  investmentReadiness: number;
  overallScore: number;
}

export interface StartupThreat {
  title: string;
  description: string;
}

export interface StartupAction {
  title: string;
  reason: string;
}

export interface ScoringResult {
  scores: StartupScores;

  biggestThreat: StartupThreat;

  buildNext: StartupAction[];

  todaysActions: StartupAction[];
}