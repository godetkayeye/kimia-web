import EyeIcon from "@core/components/icons/eye";
import PencilIcon from "@core/components/icons/pencil";
import {ActionIcon, Flex, Tooltip} from "rizzui";
import Link from "next/link";
import cn from "@core/utils/class-names";
import {useModal} from "@shared//modal-views/use-modal.ts";

export default function TableRowActionGroup({viewModal, editUrl = "#", className}: {
    viewModal?: any;
    editUrl?: string;
    className?: string;
}) {
    const {openModal} = useModal();

    return (
        <Flex
            align="center"
            justify="end"
            gap="3"
            className={cn("pe-3", className)}
        >
            <Tooltip
                size="sm"
                content="View Item"
                placement="top"
                color="invert"
            >
                <ActionIcon
                    as="span"
                    size="sm"
                    variant="outline"
                    aria-label="View item"
                    onClick={() =>
                        openModal({
                            view: viewModal,
                            customSize: '900px',
                        })
                    }
                >
                    <EyeIcon className="size-4"/>
                </ActionIcon>
            </Tooltip>
            <Tooltip
                size="sm"
                content="Edit Item"
                placement="top"
                color="invert"
            >
                <Link href={editUrl}>
                    <ActionIcon
                        as="span"
                        size="sm"
                        variant="outline"
                        aria-label="Edit Item"
                    >
                        <PencilIcon className="size-4"/>
                    </ActionIcon>
                </Link>
            </Tooltip>
        </Flex>
    );
}
