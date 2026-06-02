import jsPDF from "jspdf";

export function generatePDFReport(
  result: any
) {
  const pdf = new jsPDF();

  pdf.setFontSize(20);

  pdf.text(
    "Nexus Insights Report",
    20,
    20
  );

  pdf.setFontSize(12);

  pdf.text(
    `Industry: ${result.analysis.industry}`,
    20,
    40
  );

  pdf.text(
    `Audience: ${result.analysis.audience}`,
    20,
    50
  );

  pdf.text(
    `Overall Score: ${result.scoring.scores.overallScore}`,
    20,
    60
  );

  pdf.save("nexus-report.pdf");
}