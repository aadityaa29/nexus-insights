import { scrapeWebsite } from "../scraping/website-scraper";
import { extractFeatures } from "../scraping/feature-extractor";

import { Competitor } from "@/src/types/competitor";

export async function enrichCompetitor(
  competitor: Competitor
): Promise<Competitor> {
  const website =
    await scrapeWebsite(
      competitor.website
    );

  const features =
    await extractFeatures(
      website.content
    );

  console.log(
    "Competitor:",
    competitor.name
  );

  console.log(
    "Website:",
    competitor.website
  );

  console.log(
    "Extracted Features:",
    features
  );

  return {
    ...competitor,
    features,
  };
}