import { SearchResult } from "./search-service";

export async function searchCompetitors(
  industry: string,
  keywords: string[]
): Promise<SearchResult[]> {
  return [
    {
      title: "TripAdvisor",
      website: "https://tripadvisor.com",
      description:
        "Travel reviews and planning platform",
    },

    {
      title: "Hopper",
      website: "https://hopper.com",
      description:
        "AI powered travel booking platform",
    },

    {
      title: "Wanderlog",
      website: "https://wanderlog.com",
      description:
        "Collaborative trip planning",
    },
  ];
}