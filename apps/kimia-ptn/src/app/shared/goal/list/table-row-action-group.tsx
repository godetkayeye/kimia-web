import PencilIcon from "@core/components/icons/pencil";
import {ActionIcon, Flex, Tooltip} from "rizzui";
import Link from "next/link";
import cn from "@core/utils/class-names";

export default function TableRowActionGroup({editUrl = "#", className}: {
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
                <Link href={editUrl}>
                    <ActionIcon
                        as="span"
                        size="sm"
                        variant="outline"
                        aria-label="Modifier"
                    >
                        <PencilIcon className="size-4"/>
                    </ActionIcon>
                </Link>
            </Tooltip>
        </Flex>
    );
}
