'use client';

import {
    ActionIcon,
    Flex,
    Tooltip,
} from 'rizzui';
import Link from "next/link";
import EyeIcon from "@core/components/icons/eye.tsx";
import {TeamMember} from "@/types";

export function InvitationTableActions({row, viewUrl = "", className}: {
    row?: TeamMember;
    viewUrl?: string;
    className?: string;
}) {
    return (
        <Flex align="center" justify="end" gap="3" className="pe-4">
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
