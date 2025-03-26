import EyeIcon from "@core/components/icons/eye";
import PencilIcon from "@core/components/icons/pencil";
import {ActionIcon, Flex, Tooltip} from "rizzui";
import Link from "next/link";
import cn from "@core/utils/class-names";

export default function TableRowActionGroup({editUrl = "#", viewUrl = "#", className}: {
    editUrl?: string;
    viewUrl?: string;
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
            <Tooltip
                size="sm"
                content="View Item"
                placement="top"
                color="invert"
            >
                <Link href={viewUrl}>
                    <ActionIcon
                        as="span"
                        size="sm"
                        variant="outline"
                        aria-label="View item"
                    >
                        <EyeIcon className="size-4"/>
                    </ActionIcon>
                </Link>
            </Tooltip>
        </Flex>
    );
}
