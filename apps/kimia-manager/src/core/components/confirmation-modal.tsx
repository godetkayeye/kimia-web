'use client';

import { Modal, Button, Text, Title } from 'rizzui';
import { PiWarningCircle } from 'react-icons/pi';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  variant?: 'danger' | 'warning' | 'info';
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirmer',
  cancelText = 'Annuler',
  isLoading = false,
  variant = 'danger'
}: ConfirmationModalProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'danger':
        return {
          iconColor: 'text-red-500',
          confirmButtonColor: 'danger'
        };
      case 'warning':
        return {
          iconColor: 'text-amber-500',
          confirmButtonColor: 'warning'
        };
      case 'info':
        return {
          iconColor: 'text-blue-500',
          confirmButtonColor: 'info'
        };
      default:
        return {
          iconColor: 'text-red-500',
          confirmButtonColor: 'danger'
        };
    }
  };

  const { iconColor, confirmButtonColor } = getVariantStyles();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      overlayClassName="dark:bg-opacity-40 dark:backdrop-blur-lg"
      containerClassName="dark:bg-gray-100"
    >
      <div className="p-6 text-center">
        <PiWarningCircle className={`mx-auto mb-4 h-14 w-14 ${iconColor}`} />
        <Title as="h3" className="mb-2 text-lg font-medium text-gray-900">
          {title}
        </Title>
        <Text className="mb-6 text-sm text-gray-500">
          {description}
        </Text>
        <div className="flex justify-center gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full sm:w-auto"
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button
            variant="solid"
            color={confirmButtonColor as any}
            onClick={onConfirm}
            isLoading={isLoading}
            className="w-full sm:w-auto"
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}