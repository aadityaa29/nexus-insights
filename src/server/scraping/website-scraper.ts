import axios from "axios";
import * as cheerio from "cheerio";

export interface WebsiteContent {
  url: string;
  content: string;
}

export async function scrapeWebsite(
  website: string
): Promise<WebsiteContent> {
  try {
    const response = await axios.get(
      website,
      {
        timeout: 10000,
        headers: {
          "User-Agent":
            "Mozilla/5.0",
        },
      }
    );

    const $ = cheerio.load(
      response.data
    );

    const content = $("body")
      .text()
      .replace(/\s+/g, " ")
      .trim();

    return {
      url: website,
      content,
    };
  } catch (error) {
    console.error(
      `Failed to scrape ${website}`,
      error
    );

    return {
      url: website,
      content: "",
    };
  }
}