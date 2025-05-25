import PencilIcon from "@core/components/icons/pencil";
import {Flex, Tooltip} from "rizzui";
import cn from "@core/utils/class-names";
import ModalButton from "@shared/modal-button";
import Create from "@shared/members/create/create";

export default function TableRowActionGroup({user, viewUrl = "#", editUrl = "#", className}: {
    user: any;
    viewUrl?: string;
    editUrl?: string;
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
                    view={<Create id={user.id} item={user}/>}
                    customSize="600px"
                    variant="outline"
                    className="mt-0 w-full @lg:w-auto"
                />
            </Tooltip>
        </Flex>
    );
}
