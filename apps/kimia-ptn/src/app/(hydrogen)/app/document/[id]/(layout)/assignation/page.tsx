"use client"

import {Title} from "rizzui";
import AssignmentDocument from "@shared//document/details/assignment.tsx";

export default function DocumentAssignationsPage({params}: { params: any }) {
    return (
        <div className="">
            <Title as="h3" className="text-base font-semibold sm:text-lg mb-1">
                Assignations
            </Title>
            <AssignmentDocument id={params.id} />
        </div>
    );
}
