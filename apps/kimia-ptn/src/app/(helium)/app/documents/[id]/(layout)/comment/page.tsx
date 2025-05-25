"use client"

import {useGetDocumentCommentsQuery} from "@/services/documentQuery.ts";
import {ActionIcon, Text, Title, Tooltip} from "rizzui";
import {PiCheckCircle, PiGitCommit} from "react-icons/pi";
import AvatarCard from "@core/ui/avatar-card.tsx";
import {formatDate} from "@core/utils/format-date.ts";
import SimpleBar from "simplebar-react";
import {useSession} from "next-auth/react";

export default function DocumentCommentPage({params}: { params: any }) {
    const {data = [], isLoading} = useGetDocumentCommentsQuery({id: params.id})
    const {data: session} = useSession()

    return (<>
        <div className="space-y-6">
            <Title as="h3" className="text-base font-semibold sm:text-lg mb-2">
                Commentaires
            </Title>
        </div>
        <SimpleBar className="relative -my-2 h-full w-full max-h-[calc(100vh-450px)] pb-5">
            <div className="grow divide-y space-y-4 pb-6">
                {data.length < 1 && (
                    <div className="text-center pt-6">
                        <Text className="text-2xl text-gray-300">
                            <PiGitCommit className="size-20 mx-auto"/>
                        </Text>
                        <Text className="text-2xl text-gray-300">Pas de commentaire</Text>
                    </div>
                )}
                {data?.map((c: any) => (
                    <div
                        key={c.id}
                        className="pt-4 group"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <AvatarCard
                                avatarProps={{
                                    size: "sm",
                                    name: c?.writtenBy?.displayName || "",
                                }}
                                name={c?.writtenBy?.displayName || ""}
                                src={c?.writtenBy?.displayName || ""}
                                description={formatDate(c?.updatedAt, 'DD/MM/YYYY à HH:mm')}
                            />
                            {c.scope.some((item: { type: string, ids: string[] }) =>
                                (item.type === 'office' && item.ids.includes(session?.user?.office?.id)) ||
                                (item.type === 'user' && item.ids.includes(session?.user?.id))
                            ) && (
                                <Tooltip
                                    placement="left"
                                    content="Marquer comme lu"
                                >
                                    <ActionIcon
                                        size="sm"
                                        variant="text"
                                        className="hover:bg-gray-200 hidden group-hover:flex"
                                    >
                                        <PiCheckCircle className="size-[18px]"/>
                                    </ActionIcon>
                                </Tooltip>
                            )}
                        </div>
                        <Text className="text-xs">{c.message}</Text>
                    </div>
                ))}
            </div>
        </SimpleBar>
    </>);
}
