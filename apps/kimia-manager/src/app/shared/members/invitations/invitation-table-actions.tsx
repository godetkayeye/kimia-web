'use client';

import {
    ActionIcon,
    Flex,
    Tooltip,
    Modal,
    Button,
} from 'rizzui';
import Link from "next/link";
import EyeIcon from "@core/components/icons/eye";
import TrashIcon from "@core/components/icons/trash";
import {MemberInvitation} from "@core/types/member";
import {useState} from "react";
import {useDeleteInvitationMutation, useResendInvitationMutation} from "@core/services/invitationQuery";
import cn from "@core/utils/class-names";
import {HiRefresh} from "react-icons/hi";

export function InvitationTableActions({row, viewUrl = "", className}: {
    row: MemberInvitation;
    viewUrl?: string;
    className?: string;
}) {
    const [deleteInvitation] = useDeleteInvitationMutation();
    const [resendInvitation] = useResendInvitationMutation();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isResendModalOpen, setIsResendModalOpen] = useState(false);

    const handleDelete = async () => {
        try {
            await deleteInvitation(row.id);
            setIsDeleteModalOpen(false);
        } catch (error) {
            console.error('Failed to delete invitation:', error);
        }
    };

    const handleResend = async () => {
        try {
            await resendInvitation(row.id);
            setIsResendModalOpen(false);
        } catch (error) {
            console.error('Failed to resend invitation:', error);
        }
    };

    return (
        <>
            <Flex align="center" justify="end" gap="3" className={cn("pe-4", className)}>
                {row.status === 'invited' && (
                    <Tooltip
                        size="sm"
                        content="Renvoyer l'invitation"
                        placement="top"
                        color="invert"
                    >
                        <ActionIcon
                            size="sm"
                            variant="outline"
                            onClick={() => setIsResendModalOpen(true)}
                            className="hover:!border-gray-900 hover:text-gray-700"
                        >
                            <HiRefresh className="h-4 w-4"/>
                        </ActionIcon>
                    </Tooltip>
                )}
                
                <Tooltip
                    size="sm"
                    content="Voir les détails"
                    placement="top"
                    color="invert"
                >
                    <Link href={viewUrl}>
                        <ActionIcon
                            size="sm"
                            variant="outline"
                            className="hover:!border-gray-900 hover:text-gray-700"
                        >
                            <EyeIcon className="h-4 w-4"/>
                        </ActionIcon>
                    </Link>
                </Tooltip>

                <Tooltip
                    size="sm"
                    content="Supprimer l'invitation"
                    placement="top"
                    color="invert"
                >
                    <ActionIcon
                        size="sm"
                        variant="outline"
                        onClick={() => setIsDeleteModalOpen(true)}
                        className="hover:!border-danger hover:text-danger"
                    >
                        <TrashIcon className="h-4 w-4"/>
                    </ActionIcon>
                </Tooltip>
            </Flex>

            <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)}>
                <div className="p-5">
                    <h3 className="mb-4 text-lg font-medium">Confirmer la suppression</h3>
                    <p className="mb-6">
                        Êtes-vous sûr de vouloir supprimer l'invitation pour {row.email} ?
                    </p>
                    <Flex justify="end" gap="3">
                        <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
                            Annuler
                        </Button>
                        <Button variant="solid" color="danger" onClick={handleDelete}>
                            Supprimer
                        </Button>
                    </Flex>
                </div>
            </Modal>

            <Modal isOpen={isResendModalOpen} onClose={() => setIsResendModalOpen(false)}>
                <div className="p-5">
                    <h3 className="mb-4 text-lg font-medium">Confirmer le renvoi</h3>
                    <p className="mb-6">
                        Voulez-vous renvoyer l'invitation à {row.email} ?
                    </p>
                    <Flex justify="end" gap="3">
                        <Button variant="outline" onClick={() => setIsResendModalOpen(false)}>
                            Annuler
                        </Button>
                        <Button variant="solid" color="primary" onClick={handleResend}>
                            Renvoyer
                        </Button>
                    </Flex>
                </div>
            </Modal>
        </>
    );
}