import {Button} from "rizzui";
import React from "react";
import Link from "next/link";
import {routes} from "@/config/routes.ts";

export default function UpdateAction({action, document}: any) {
    if (action?.requirement && action.requirement !== document.status)
        return null

    return (
        <Link href={routes.document.edit(document.id)}>
            <Button as="span" className="w-full @lg:w-auto cursor-pointer">
                {action.label}
            </Button>
        </Link>
    )
}