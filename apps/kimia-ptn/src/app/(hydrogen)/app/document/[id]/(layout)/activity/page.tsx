"use client"

import ActivityDocument from "@shared//document/details/activity.tsx";
import {Title} from "rizzui";

export default function DocumentActivityPage({params}: { params: any }) {
    return (
        <div className="w-full">
            <Title as="h3" className="text-base font-semibold sm:text-lg mb-1">
                Activités
            </Title>
            <ActivityDocument id={params.id} />
        </div>
    );
}
