import React from "react";
import ModalButton from "@shared//modal-button.tsx";
import DocumentAssignment from "@shared/documents/details/assign.tsx";
import {PiPlusBold} from "react-icons/pi";

export default function AssignAction({action, document}: any) {
    if (action?.requirement && action.requirement !== document.status)
        return null

    return (
        <ModalButton
            label="Assigner"
            icon={<PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>}
            variant="solid"
            view={<DocumentAssignment document={document} status={action.statusToUpdate}/>}
        />
    )
}