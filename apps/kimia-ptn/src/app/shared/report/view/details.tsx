import DownloadReportPDF from "./report-pdf.tsx";
import {useModal} from "@shared//modal-views/use-modal.ts";
import {ActionIcon, Button, Title} from "rizzui";
import {PiBriefcase, PiFilePdf, PiMicrosoftExcelLogo, PiUsers, PiXBold} from "react-icons/pi";
import {MdInfoOutline} from "react-icons/md";
import cn from "@core/utils/class-names.ts";
import CreateReport from "@shared//report/create/create.tsx";
import {useSession} from "next-auth/react";
import {exportToExcel} from "@shared//report/select-options.ts";

const ReportPage = ({report}) => {
    const {data: session} = useSession();
    const {openModal, closeModal} = useModal();

    function handleEditModal() {
        closeModal()
        openModal({
            view: <CreateReport id={report.id} report={report}/>,
            customSize: '650px',
        });
    }

    const exportExcel = () => {
        exportToExcel(report.content)
    }

    return (
        <div className="m-auto p-4 md:px-7 md:pb-10 md:pt-6">
            <div className="mb-6 flex items-center justify-between">
                <Title as="h3" className="text-xl xl:text-2xl">
                    Détails du rapport
                </Title>
                <ActionIcon
                    size="sm"
                    variant="text"
                    onClick={() => closeModal()}
                    className="p-0 text-gray-500 hover:!text-gray-900"
                >
                    <PiXBold className="h-[18px] w-[18px]"/>
                </ActionIcon>
            </div>
            <div>
                <ul className="mt-7 flex flex-col gap-[18px] text-gray-600">
                    <li className="flex gap-2">
                        <MdInfoOutline className="h-5 w-5"/>
                        <span>Nom :</span>
                        <span className="font-medium text-gray-1000">
                          {report.label}
                        </span>
                    </li>
                    <li className="flex gap-2">
                        <PiBriefcase className="h-5 w-5"/>
                        <span>Département :</span>
                        <span className="font-medium text-gray-1000">
                          {report.office.label}
                        </span>
                    </li>
                    <li className="flex gap-2">
                        <PiUsers className="h-5 w-5"/>
                        <span>Généré par :</span>
                        <span className="font-medium text-gray-1000">
                          {report.generatedBy.displayName}
                        </span>
                    </li>
                </ul>
                <div className={cn('grid grid-cols-2 gap-4 pt-5')}>
                    {session?.user?.roles?.includes("ROLE_REPORT_CREATE") && (
                        <Button onClick={handleEditModal} variant="outline">Modifier</Button>
                    )}
                    <Button onClick={exportExcel} className="space-x-2">
                        <PiMicrosoftExcelLogo size="18"/>
                        Télécharger en Excel
                    </Button>
                    <DownloadReportPDF report={report} reportData={report.content}/>
                </div>
            </div>
        </div>
    );
};

export default ReportPage;
