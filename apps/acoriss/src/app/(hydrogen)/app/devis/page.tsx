import {metaObject} from '@/config/site.config.tsx';
import Link from "next/link";
import {Button} from "rizzui";
import {PiArrowLineDownBold, PiPlusBold} from "react-icons/pi";
import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import UploadButton from '@/app/shared/upload-button';
import dynamic from "next/dynamic";
import QuotationListTable from "@shared//quotation/list/table.tsx";
import UploadQuotation from "@shared//quotation/upload.tsx";
import ModalButton from "@shared//modal-button.tsx";

const FileUpload = dynamic(() => import('@/app/shared/file-upload'), {
    ssr: false,
});

export const metadata = {
    ...metaObject('Dévis'),
}

const pageHeader = {
    title: 'Dévis',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Dévis',
        }
    ],
}

export default function DevisPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                    <ModalButton
                        label="Importer un dévis"
                        icon={<PiArrowLineDownBold className="me-1.5 h-[17px] w-[17px]"/>}
                        variant="outline"
                        view={<UploadQuotation/>}
                    />
                    <Link
                        href={routes.devis.create}
                        className="w-full @lg:w-auto"
                    >
                        <Button as="span" className="w-full @lg:w-auto">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                            Enregistrer un dévis
                        </Button>
                    </Link>
                </div>
            </PageHeader>
            <div className="flex flex-col gap-10">
                <QuotationListTable/>
            </div>
        </>
    )
}
