'use client';

import { useRouter } from 'next/navigation';
import { Button } from 'rizzui';
import { PiPlusBold } from 'react-icons/pi';
import cn from '@core/utils/class-names';
import { useModal } from '@/app/shared/modal-views/use-modal';
import dynamic from 'next/dynamic';
import {routes} from "@/config/routes.ts";
import { useState } from 'react';
import QuickInvoiceModal from '@shared//financial/invoices/create-edit/quick-invoice-modal.tsx';
import { useGetBoxesQuery } from '@/services/boxesQuery';

const QuickInvoiceForm = dynamic(
    () => import('@shared//financial/invoices/create-edit/quick-invoice-modal.tsx'),
    { ssr: false }
);

interface HeaderActionsProps {
    className?: string;
    create?: boolean;
    invite?: boolean;
}

export default function InvoiceHeaderActions({className, create = false, invite = false}: HeaderActionsProps) {
    const router = useRouter();
      const [openModal, setOpenModal] = useState(false);
      const { data: boxes, isLoading: isBoxesLoading } = useGetBoxesQuery({});
    
    // const { openModal } = useModal();

    return (
        <div className={cn(className, 'mt-4 flex flex-wrap items-center gap-4')}>
            {create && (
                <Button
                    className="w-full text-xs @lg:w-auto sm:text-sm"
                    onClick={() => setOpenModal(true)}
                >
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    Créer un reçu rapide
                </Button>
            )}
            {invite && (
                <Button
                    className="w-full text-xs @lg:w-auto sm:text-sm"
                    onClick={() => router.push(routes.financial.invoices.builder)}
                >
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    Créer un reçu
                </Button>
            )}
                  <QuickInvoiceModal isOpen={openModal} onClose={() => setOpenModal(false)} boxes={boxes || []} modalSize="lg"/>
            
        </div>
            );
}