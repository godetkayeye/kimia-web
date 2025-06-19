'use client';

import { useState, useRef, useEffect } from 'react';
import { Button, Input, Avatar, Title, Text } from 'rizzui';
import { PiPaperPlaneTiltBold, PiXBold } from 'react-icons/pi';
import { useDrawer } from '@/app/shared/drawer-views/use-drawer';
import SimpleBar from '@core/ui/simplebar';

type Message = {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
};

export default function AIChat() {
  const { closeDrawer } = useDrawer();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Bonjour ! Comment puis-je vous aider aujourd\'hui ?',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fonction pour générer un ID unique
  const generateId = () => Math.random().toString(36).substring(2, 9);

  // Fonction pour envoyer un message
  const sendMessage = async () => {
    if (!input.trim()) return;

    // Ajouter le message de l'utilisateur
    const userMessage: Message = {
      id: generateId(),
      content: input,
      sender: 'user',
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simuler une réponse de l'IA (à remplacer par un appel API réel)
    setTimeout(() => {
      const aiResponse: Message = {
        id: generateId(),
        content: `Je comprends votre question sur "${input}". Je travaille sur une réponse pertinente.`,
        sender: 'ai',
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000);
  };

  // Faire défiler vers le bas lorsque de nouveaux messages arrivent
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex h-full flex-col">
      {/* En-tête */}
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-2">
          <Avatar 
            src="/images/ai-avatar.png" 
            name="AI Assistant" 
            className="h-8 w-8"
          />
          <Title as="h5" className="font-semibold">
            Assistant IA
          </Title>
        </div>
        <Button
          variant="text"
          size="sm"
          onClick={closeDrawer}
          className="h-8 w-8 p-0"
        >
          <PiXBold className="h-5 w-5" />
        </Button>
      </div>

      {/* Zone de messages */}
      <SimpleBar className="flex-grow p-4">
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.sender === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 dark:bg-gray-800'
                }`}
              >
                <Text>{message.content}</Text>
                <Text className="mt-1 text-xs opacity-70">
                  {message.timestamp.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </Text>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </SimpleBar>

      {/* Zone de saisie */}
      <div className="border-t p-4">
        <div className="flex gap-2">
          <Input
            placeholder="Posez votre question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            className="flex-grow"
          />
          <Button
            variant="solid"
            size="sm"
            onClick={sendMessage}
            isLoading={isLoading}
            disabled={isLoading || !input.trim()}
          >
            <PiPaperPlaneTiltBold className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}