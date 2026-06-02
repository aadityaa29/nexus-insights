export interface DecisionMaker {
  company: string;

  role: string;

  reason: string;

  outreachMessage: string;
}

export interface DecisionMakerResult {
  decisionMakers: DecisionMaker[];
}