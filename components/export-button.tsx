import { generatePDFReport }
from "@/src/services/report-generator";

interface Props {
  result: any;
}

export default function ExportButton({
  result,
}: Props) {
  return (
    <button
      onClick={() =>
        generatePDFReport(result)
      }
      className="
      px-5
      py-3
      rounded-xl
      bg-violet-600
      hover:bg-violet-500
      "
    >
      Export PDF
    </button>
  );
}