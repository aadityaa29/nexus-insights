export async function extractFeatures(
  content: string
): Promise<string[]> {
  const possibleFeatures = [
    "AI Travel Planning",
    "Budget Optimization",
    "Group Planning",
    "Student Discounts",
    "Trip Collaboration",
    "Itinerary Builder",
  ];

  return possibleFeatures.filter(
    (feature) =>
      content
        .toLowerCase()
        .includes(feature.toLowerCase())
  );
}