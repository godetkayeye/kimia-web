'use client';

import { useChat } from './chat-context';
import { ActionIcon } from 'rizzui';
import { PiChatCircleTextBold } from 'react-icons/pi';
import cn from '@core/utils/class-names';
import { useDraggable } from '@/hooks/use-draggable';

interface AIChatButtonProps {
  className?: string;
}

// Clé pour le localStorage
const CHAT_BUTTON_POSITION_KEY = 'kimia-chat-button-position';

export default function ChatButton({ className }: AIChatButtonProps) {
  const { toggleChat, isOpen } = useChat();
  
  const {
    position,
    isDragging,
    handleMouseDown,
    handleTouchStart,
    handleClick
  } = useDraggable({
    storageKey: CHAT_BUTTON_POSITION_KEY,
    defaultPosition: { bottom: 20, right: 6 }
  });

  // Ne pas rendre le bouton si le chat est ouvert
  if (isOpen) {
    return null;
  }

  return (
    <ActionIcon
      aria-label="AI Chat"
      variant="solid"
      className={cn(
        'fixed z-50 h-12 w-12 rounded-full shadow-lg',
        isDragging ? 'cursor-grabbing' : 'cursor-grab',
        className
      )}
      style={{
        bottom: `${position.bottom}vh`,
        right: `${position.right}vw`,
      }}
      onClick={handleClick(toggleChat)}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      <PiChatCircleTextBold className="h-6 w-6" />
    </ActionIcon>
  );
}