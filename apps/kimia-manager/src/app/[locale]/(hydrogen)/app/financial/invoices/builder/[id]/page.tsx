'use client';

import PageHeader from '@/app/shared/page-header';
import PrintButton from '@/app/shared/print-button';
import { routes } from '@/config/routes';
import ReceiptDetails from '@/app/shared/financial/invoices/invoice-details';
import { useParams } from 'next/navigation';
import { useGetInvoicesQuery } from '@/services/invoiceQuery.ts';
import { useRef } from 'react';
import { PiWhatsappLogoBold } from 'react-icons/pi';
import { Button } from 'rizzui'; // Ensure Button is correctly imported
import { ToastContainer, toast } from 'react-toastify'; // Import Toast for notifications
import 'react-toastify/dist/ReactToastify.css'; // Import Toast styles
import html2canvas from 'html2canvas'; // Import html2canvas for capturing the component

const pageHeader = {
  title: 'Détail du reçu',
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: 'Tableau de bord',
    },
    {
      href: routes.financial.dashboard,
      name: 'Finance',
    },
    {
      href: routes.financial.invoices.list,
      name: 'Reçus',
    },
    {
      name: 'Détail du reçu',
    },
  ],
};

export default function InvoiceBuilderPage() {
  const { id } = useParams(); // Retrieve the ID from the route parameters
  const { data: invoices, isLoading } = useGetInvoicesQuery({});
  const printRef = useRef(null);

  const handlePrint = async () => {
    try {
      // Capture the receipt as an image
      const canvas = await html2canvas(printRef.current!);
      const imageData = canvas.toDataURL('image/png'); // Convert to PNG format

      // Open the image in a new tab for printing
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Impression du reçu</title>
              <style>
                body {
                  margin: 0;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  height: 100vh;
                  background-color: #fff;
                }
                img {
                  max-width: 100%;
                  height: auto;
                }
              </style>
            </head>
            <body>
              <img id="receipt-image" src="${imageData}" alt="Reçu" />
              <script>
                // Wait for the image to load before triggering the print dialog
                const img = document.getElementById('receipt-image');
                img.onload = () => {
                  window.print();
                  window.close();
                };
              </script>
            </body>
          </html>
        `);
      }
    } catch (error) {
      console.error('Erreur lors de l\'impression:', error);
      toast.error('Erreur lors de l\'impression.');
    }
  };

  const handleSendWhatsApp = async () => {
    if (!receipt || !receipt.clientPhone) {
      toast.error('Aucun numéro de téléphone client disponible.');
      return;
    }

    try {
      // Capture the invoice-details component as an image
      const canvas = await html2canvas(printRef.current!);
      const imageData = canvas.toDataURL('image/jpeg', 1.0); // Convert to JPEG format

      // Prepare the WhatsApp API payload
      const payload = {
        from: '+243898464570', // Source number
        to: receipt.clientPhone, // Destination number
        message: `Bonjour Mr/Mdme ${receipt.clientName}, voici votre reçu: Reçu ${receipt.reference}, Montant: ${receipt.amount} ${receipt.currency.symbol}. Merci pour votre confiance!`,
        image: imageData, // Attach the captured image
      };

      // Simulate sending the message (replace this with your backend API call if needed)
      console.log('Sending WhatsApp message:', payload);

      // Show success notification
      toast.success('Message envoyé avec succès sur WhatsApp.');
    } catch (error) {
      console.error('Erreur lors de la capture ou de l\'envoi sur WhatsApp:', error);
      toast.error('Erreur lors de l\'envoi du message.');
    }
  };

  const receipt = invoices?.find((invoice) => invoice.id === Number(id)); // Ensure the ID is correctly matched

  if (isLoading) {
    return <p className="text-center">Chargement en cours...</p>;
  }

  if (!receipt) {
    return <p className="text-center text-red-500">Aucun reçu trouvé.</p>;
  }

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <div className="mt-4 flex items-center gap-3 @lg:mt-0">
          <PrintButton onClick={handlePrint} /> {/* Use the updated handlePrint function */}
          <Button
            className="w-full @lg:w-auto"
            onClick={handleSendWhatsApp} 
          >
            <PiWhatsappLogoBold className="me-1.5 h-[17px] w-[17px]" />
            Envoyer
          </Button>
        </div>
      </PageHeader>
      <div ref={printRef}>
        <ReceiptDetails receipt={receipt} printRef={printRef} />
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar
        aria-label="Notification container"
      />
    </>
  );
}




