'use client';

import { ActionIcon } from 'rizzui';
import { PiChatCircleTextBold } from 'react-icons/pi';
import { useChat } from './chat-context';
import cn from '@core/utils/class-names';

interface AIChatButtonProps {
  className?: string;
}

export default function ChatButton({ className }: AIChatButtonProps) {
  const { toggleChat, isOpen } = useChat();

  // Ne pas rendre le bouton si le chat est ouvert
  if (isOpen) {
    return null;
  }

  return (
    <ActionIcon
      aria-label="AI Chat"
      variant="solid"
      className={cn(
        'fixed bottom-20 right-6 z-50 h-12 w-12 rounded-full shadow-lg',
        className
      )}
      onClick={toggleChat}
    >
      <PiChatCircleTextBold className="h-6 w-6" />
    </ActionIcon>
  );
}