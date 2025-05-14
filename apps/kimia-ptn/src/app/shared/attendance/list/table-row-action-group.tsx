import PencilIcon from "@core/components/icons/pencil";
import {Flex, Tooltip} from "rizzui";
import cn from "@core/utils/class-names";
import ModalButton from "@shared//modal-button.tsx";
import CreatePresence from "@shared//attendance/create/create-presence.tsx";

export default function TableRowActionGroup({attendance, className}: {
    attendance: any;
    className?: string;
}) {
    return (
        <Flex
            align="center"
            justify="end"
            gap="3"
            className={cn("pe-3", className)}
        >
            <Tooltip
                size="sm"
                content="Modifier"
                placement="top"
                color="invert"
            >
                <ModalButton
                    icon={<PencilIcon className="size-4"/>}
                    view={<CreatePresence id={attendance.id} item={attendance}/>}
                    customSize="600px"
                    variant="outline"
                    className="mt-0 w-full @lg:w-auto"
                />
            </Tooltip>
        </Flex>
    );
}
