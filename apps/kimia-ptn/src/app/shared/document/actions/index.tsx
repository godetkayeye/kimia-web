import React from "react";
import UpdateAction from "@shared//document/actions/update.tsx";
import UploadAction from "@shared//document/actions/upload.tsx";
import AssignAction from "@shared//document/actions/assign.tsx";
import ExecuteAction from "@shared//document/actions/action.tsx";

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
