export interface Competitor {
  name: string;
  website: string;

  source?: string;

  description: string;

  targetAudience: string;

  pricing: string;

  strengths: string[];

  weaknesses: string[];

  features: string[];
}
export interface CompetitorDiscoveryResult {
  competitors: Competitor[];
}