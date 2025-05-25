import React from "react";
import UpdateAction from "@shared/documents/actions/update.tsx";
import UploadAction from "@shared/documents/actions/upload.tsx";
import AssignAction from "@shared/documents/actions/assign.tsx";
import ExecuteAction from "@shared/documents/actions/action.tsx";

const TYPE_COMPONENTS = {
    U: UpdateAction,
    AS: AssignAction,
    UP: UploadAction,
};

interface HeaderActionProps {
    action: any;
    document: any;
}

export function HeaderAction({action, document}: HeaderActionProps) {
    let Component = TYPE_COMPONENTS[action.type]

    if (!Component)
        Component = ExecuteAction;

    return <Component action={action} document={document}/>
}
