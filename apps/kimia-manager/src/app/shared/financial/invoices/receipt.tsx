import jsPDF from 'jspdf';

interface ReceiptProps {
  receipt: {
    id: string;
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    amount: number;
    currency: string;
    paymentMethod: string;
    createdAt: string;
    boxName: string;
    reason: string;
  };
}

export default function generateReceipt({ receipt }: ReceiptProps) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [74, 105], // Quarter of A4 size (A4: 210mm x 297mm)
  });

  // Add title
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Reçu de Paiement', 37, 10, { align: 'center' });

  // Add separator line
  doc.setDrawColor(0);
  doc.setLineWidth(0.5);
  doc.line(5, 15, 69, 15);

  // Add box details
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Caisse: ${receipt.boxName}`, 5, 20);

  // Add client details
  doc.text(`Client: ${receipt.clientName}`, 5, 30);
  doc.text(`Email: ${receipt.clientEmail || 'Non disponible'}`, 5, 35);
  doc.text(`Téléphone: ${receipt.clientPhone || 'Non disponible'}`, 5, 40);

  // Add payment details
  doc.text(`Montant: ${receipt.amount.toFixed(2)} ${receipt.currency}`, 5, 50);
  doc.text(`Méthode: ${receipt.paymentMethod}`, 5, 55);
  doc.text(`Raison: ${receipt.reason}`, 5, 60);

  // Add separator line
  doc.line(5, 65, 69, 65);

  // Add footer
  doc.setFontSize(8);
  doc.text(`Date: ${new Date(receipt.createdAt).toLocaleDateString()}`, 5, 70);
  doc.text('Merci pour votre confiance!', 37, 80, { align: 'center' });

  // Save the PDF
  doc.save(`reçu_${receipt.id}.pdf`);
}
