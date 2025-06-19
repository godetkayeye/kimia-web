'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { ContactType } from '@core/config/enums';

// Types
type Message = {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
};

export type Contact = {
  id: string;
  name: string;
  type: ContactType;
  avatar?: string;
  status?: 'online' | 'offline' | 'away';
  profile?: string;
};

// Clés pour le localStorage
const CHAT_IS_OPEN_KEY = 'kimia-chat-is-open';
const CHAT_WIDTH_KEY = 'kimia-chat-width';

interface AIChatContextProps {
  isOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  toggleChat: () => void;
  width: number;
  setWidth: (width: number) => void;
  activeContact: Contact | null;
  setActiveContact: (contact: Contact) => void;
  contacts: Contact[];
  setContacts: (contacts: Contact[]) => void;
}

const ChatContext = createContext<AIChatContextProps | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  // Initialiser les états avec les valeurs du localStorage si disponibles
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [width, setWidth] = useState<number>(400);
  const [activeContact, setActiveContact] = useState<Contact | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Charger les valeurs depuis localStorage au montage du composant
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        // Récupérer isOpen depuis localStorage
        const savedIsOpen = localStorage.getItem(CHAT_IS_OPEN_KEY);
        if (savedIsOpen !== null) {
          setIsOpen(JSON.parse(savedIsOpen));
        }

        // Récupérer width depuis localStorage
        const savedWidth = localStorage.getItem(CHAT_WIDTH_KEY);
        if (savedWidth !== null) {
          setWidth(JSON.parse(savedWidth));
        }

        setIsInitialized(true);
      } catch (error) {
        console.error('Error loading chat state from localStorage:', error);
        setIsInitialized(true);
      }
    }
  }, []);

  // Sauvegarder isOpen dans localStorage à chaque changement
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      try {
        localStorage.setItem(CHAT_IS_OPEN_KEY, JSON.stringify(isOpen));
      } catch (error) {
        console.error('Error saving chat isOpen state to localStorage:', error);
      }
    }
  }, [isOpen, isInitialized]);

  // Sauvegarder width dans localStorage à chaque changement
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      try {
        localStorage.setItem(CHAT_WIDTH_KEY, JSON.stringify(width));
      } catch (error) {
        console.error('Error saving chat width to localStorage:', error);
      }
    }
  }, [width, isInitialized]);

  const openChat = () => setIsOpen(true);
  const closeChat = () => setIsOpen(false);
  const toggleChat = () => setIsOpen((prev) => !prev);

  // Fonction personnalisée pour mettre à jour la largeur
  const handleSetWidth = (newWidth: number) => {
    setWidth(newWidth);
  };

  return (
    <ChatContext.Provider
      value={{
        isOpen,
        openChat,
        closeChat,
        toggleChat,
        width,
        setWidth: handleSetWidth,
        activeContact,
        setActiveContact,
        contacts,
        setContacts
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within an ChatProvider');
  }
  return context;
}