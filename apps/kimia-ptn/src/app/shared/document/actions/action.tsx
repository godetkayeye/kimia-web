import {Button} from "rizzui";
import React from "react";
import toast from "react-hot-toast";
import {
    PiArchiveBold, PiArrowCircleUpBold, PiArrowRightBold, PiArrowUpRightBold, PiBellBold,
    PiChatCenteredDotsBold,
    PiCheckBold, PiClipboardTextBold,
    PiFileTextBold, PiFlagCheckeredBold, PiPauseBold,
    PiPencilBold, PiPlayBold, PiPrinterBold,
    PiQrCodeBold, PiQuestionBold, PiRepeatBold,
    PiSignpostBold,
    PiThumbsUpBold,
    PiTrashBold, PiUploadBold, PiUserPlusBold, PiUserSwitchBold, PiXBold
} from "react-icons/pi";
import {useExecuteActionMutation} from "@/services/documentQuery.ts";
import {useSession} from "next-auth/react";
import {useRouter} from "next/navigation";
import {routes} from "@/config/routes.ts";

const activityIcons = {
    C: <PiFileTextBold className="h-[17px] w-[17px]"/>, // Création
    P: <PiClipboardTextBold className="h-[17px] w-[17px]"/>, // Traité
    U: <PiPencilBold className="h-[17px] w-[17px]"/>, // Mise à jour
    RC: <PiQrCodeBold className="h-[17px] w-[17px]"/>, // Reçu
    D: <PiTrashBold className="h-[17px] w-[17px]"/>, // Suppression
    A: <PiThumbsUpBold className="h-[17px] w-[17px]"/>, // Approbation
    O: <PiSignpostBold className="h-[17px] w-[17px]"/>, // Orientation
    V: <PiCheckBold className="h-[17px] w-[17px]"/>, // Validation
    R: <PiXBold className="h-[17px] w-[17px]"/>, // Rejet
    AS: <PiUserPlusBold className="h-[17px] w-[17px]"/>, // Assignation
    CM: <PiChatCenteredDotsBold className="h-[17px] w-[17px]"/>, // Commentaire
    UP: <PiUploadBold className="h-[17px] w-[17px]"/>, // Téléversement
    AR: <PiArchiveBold className="h-[17px] w-[17px]"/>, // Archive
    TF: <PiArrowRightBold className="h-[17px] w-[17px]"/>, // Transférer
    NT: <PiBellBold className="h-[17px] w-[17px]"/>, // Notifier
    RI: <PiQuestionBold className="h-[17px] w-[17px]"/>, // Demander des informations complémentaires
    SP: <PiPauseBold className="h-[17px] w-[17px]"/>, // Suspendre
    RS: <PiPlayBold className="h-[17px] w-[17px]"/>, // Reprendre
    CP: <PiFlagCheckeredBold className="h-[17px] w-[17px]"/>, // Terminer
    FU: <PiArrowCircleUpBold className="h-[17px] w-[17px]"/>, // Suivi
    RO: <PiRepeatBold className="h-[17px] w-[17px]"/>, // Ré-ouvrir
    ES: <PiArrowUpRightBold className="h-[17px] w-[17px]"/>, // Escalader
    CN: <PiXBold className="h-[17px] w-[17px]"/>, // Annuler
    RA: <PiUserSwitchBold className="h-[17px] w-[17px]"/>, // Réassigner
    PR: <PiPrinterBold className="h-[17px] w-[17px]"/>, // Imprimer
};

export default function ExecuteAction({action, document}: any) {
    const [executeAction, {isLoading}] = useExecuteActionMutation()
    const {data: session} = useSession()
    const router = useRouter()

    if (action?.requirement && action.requirement !== document.status)
        return null

    if (session?.user?.office?.id !== document?.office?.id)
        return null

    const onSubmit = async () => {
        try {
            await executeAction({action: `api/actions/${action.id}`, document: `api/documents/${document.id}`}).unwrap()
            toast.success(`Action exécuté avec succès`)
            if (action.type === "O" || action.type === "D")
                router.push(routes.document.list)
        } catch (error) {
            toast.error(`Erreur lors de l'envoi`)
        }
    }

    return (
        <Button
            variant="solid" className="w-full @lg:w-auto cursor-pointer flex items-center space-x-2"
            onClick={onSubmit}
            isLoading={isLoading}
        >
            <span>
                {activityIcons[action.type]}
            </span>
            <span>
                {action.label}
            </span>
        </Button>
    )
}