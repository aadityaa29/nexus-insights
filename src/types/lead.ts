export interface Lead {
  name: string;
  website: string;
  category: string;
  reason: string;
  outreachMessage: string;
}

export interface LeadGenerationResult {
  leads: Lead[];
}