import PencilIcon from "@core/components/icons/pencil";
import {Flex, Tooltip} from "rizzui";
import cn from "@core/utils/class-names";
import ModalButton from "@shared//modal-button.tsx";
import Create from "@shared/members/profile/create/create.tsx";

export default function TableRowActionGroup({item = {}, className}: {
    item?: any;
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
                    view={<Create id={item?.id} item={item}/>}
                    size="sm"
                    customSize="900px"
                    variant="outline"
                    aria-label="Modifier"
                />
            </Tooltip>
        </Flex>
    );
}
