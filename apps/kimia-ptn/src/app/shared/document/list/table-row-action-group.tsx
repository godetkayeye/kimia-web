import EyeIcon from "@core/components/icons/eye";
import {ActionIcon, Flex, Tooltip} from "rizzui";
import Link from "next/link";
import cn from "@core/utils/class-names";

export default function TableRowActionGroup({viewUrl = "#", className}: {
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
                content="Voir"
                placement="top"
                color="invert"
            >
                <Link href={viewUrl}>
                    <ActionIcon
                        as="span"
                        size="sm"
                        variant="outline"
                        aria-label="Voir"
                    >
                        <EyeIcon className="size-4"/>
                    </ActionIcon>
                </Link>
            </Tooltip>
        </Flex>
    );
}
