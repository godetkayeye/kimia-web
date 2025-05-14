import React from "react";
import ModalButton from "@shared//modal-button.tsx";
import UploadDocument from "@shared//document/details/upload.tsx";
import {PiArrowLineDownBold} from "react-icons/pi";

export default function UploadAction({action, document}: any) {
    if (action?.requirement && action.requirement !== document.status)
        return null

    return (
        <ModalButton
            label="Importer un fichier"
            icon={<PiArrowLineDownBold className="me-1.5 h-[17px] w-[17px]" />}
            variant="outline"
            view={<UploadDocument document={document}/>}
        />
    )
}