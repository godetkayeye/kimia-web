'use client';

import { useRouter } from 'next/navigation';
import { Button } from 'rizzui';
import { PiPlusBold, PiDownloadBold } from 'react-icons/pi';
import cn from '@core/utils/class-names';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import QuickInvoiceModal from '@shared//financial/invoices/create-edit/quick-invoice-modal.tsx';
import { useGetBoxesQuery } from '@/services/boxesQuery';
import { useGetBoxOperationsQuery } from '@/services/boxOperationsQuery';
import { exportToCSV } from '@core/utils/export-to-csv.ts';

const QuickInvoiceForm = dynamic(
  () => import('@shared//financial/invoices/create-edit/quick-invoice-modal.tsx'),
  { ssr: false }
);

interface HeaderActionsProps {
  className?: string;
  create?: boolean;
  invite?: boolean;
}

export default function InvoiceHeaderActions({ className, create = false, invite = false }: HeaderActionsProps) {
  const router = useRouter();
  const [openModal, setOpenModal] = useState(false);
  const { data: boxes, isLoading: isBoxesLoading } = useGetBoxesQuery({});
  const { data: operations, isLoading: isOperationsLoading } = useGetBoxOperationsQuery({});

  function handleExportDailyReceipts() {
    const currentDate = new Date().toLocaleDateString('fr-CA'); // Format: YYYY-MM-DD
    const dailyReceipts = operations?.filter((operation) => {
      const operationDate = new Date(operation.createdAt).toLocaleDateString('fr-CA');
      return operationDate === currentDate;
    });

    exportToCSV(
      dailyReceipts || [],
      'ID,Caisse,Type,Montant,Date,Créé par,Description',
      `reçus_journaliers_${currentDate}`,
      (item) => ({
        ID: item.id,
        Caisse: item.box.name,
        Type: item.type,
        Montant: `${item.amount} ${item.currency.code}`,
        Date: new Date(item.createdAt).toLocaleDateString(),
        'Créé par': item.createdBy.user?.fullName,
        Description: item.description || '-',
      })
    );
  }

  return (
    <div className={cn(className, 'mt-4 flex flex-wrap items-center gap-4')}>
      {create && (
        <Button
          className="w-full text-xs @lg:w-auto sm:text-sm"
          onClick={() => setOpenModal(true)}
        >
          <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
          Créer un reçu
        </Button>
      )}
      <Button
        as="span"
        className="w-full @lg:w-auto bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm cursor-pointer"
        onClick={handleExportDailyReceipts}
        disabled={isOperationsLoading}
      >
        <PiDownloadBold className="me-1.5 h-[17px] w-[17px]" />
        Exporter reçus du jour
      </Button>
      <QuickInvoiceModal isOpen={openModal} onClose={() => setOpenModal(false)} boxes={boxes || []} modalSize="lg" />
    </div>
  );
}