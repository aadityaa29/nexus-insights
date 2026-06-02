export interface RoadmapPhase {
  title: string;
  tasks: string[];
}

export interface Roadmap {
  month1: RoadmapPhase;
  month2: RoadmapPhase;
  month3: RoadmapPhase;
}