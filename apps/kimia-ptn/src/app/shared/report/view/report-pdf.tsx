import { jsPDF } from "jspdf";
import { Button } from "rizzui";
import { PiFilePdf } from "react-icons/pi";
import autoTable from "jspdf-autotable";

const DownloadReportPDF = ({ report, reportData }: { report: any, reportData: any[] }) => {
    const generatePDF = () => {
        const doc = new jsPDF("l", "mm", "a4");  // Mode paysage et format A4

        doc.setFontSize(22);
        doc.setFont("helvetica", "bold");
        doc.text(`Rapport de gestion de courrier`, 20, 20, { align: "left" });

        doc.setFontSize(14);
        doc.setFont("helvetica", "normal");
        doc.text(`Rapport ID: ${report?.id || "Non spécifié"}`, 20, 40);
        doc.text(`Généré par: ${report?.generatedBy?.displayName || "Inconnu"}`, 20, 50);
        doc.text(`Date de création: ${new Date(report.createdAt).toLocaleDateString()}`, 20, 60);

        doc.line(20, 65, 270, 65);

        let yPosition = 75;

        const tableHeaders = reportData[0];
        const tableData = reportData.slice(1).map((row) => row);

        autoTable(doc, {
            startY: yPosition,
            head: [tableHeaders],
            body: tableData,
            theme: "grid",
            styles: { font: "helvetica", fontSize: 10 },
            headStyles: { fillColor: [29, 65, 175], textColor: [255, 255, 255] },
            margin: { left: 20, right: 20 },
        });

        // @ts-ignore
        yPosition = doc.lastAutoTable.finalY + 15;

        doc.save(`rapport_${new Date(report.createdAt).toLocaleDateString()}.pdf`);
    };

    return (
        <Button onClick={generatePDF} className="space-x-2">
            <PiFilePdf size="18" />
            Télécharger en PDF
        </Button>
    );
};

export default DownloadReportPDF;
