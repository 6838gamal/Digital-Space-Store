"use client";

import { useState } from 'react';
import { CornerDownLeft, Loader, MessageCircle, Mic, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { aiChatbotAnswersQueries } from '@/ai/flows/ai-chatbot-answers-queries';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: 'Hello! How can I help you with our digital products today?',
      sender: 'ai',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: input,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const { answer } = await aiChatbotAnswersQueries({ query: input });
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        text: answer,
        sender: 'ai',
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: `ai-error-${Date.now()}`,
        text: 'Sorry, I am having trouble connecting. Please try again later.',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.error('Chatbot error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 h-16 w-16 rounded-full shadow-lg"
        aria-label="Open chatbot"
      >
        <MessageCircle size={32} />
      </Button>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle className="font-headline flex items-center gap-2">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/ai-avatar/40/40" data-ai-hint="robot face" />
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
              Digital Assistant
            </SheetTitle>
          </SheetHeader>
          <ScrollArea className="flex-1 -mx-6 px-6 mt-4">
            <div className="space-y-4 pr-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex items-end gap-2',
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.sender === 'ai' && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src="https://picsum.photos/seed/ai-avatar/40/40" data-ai-hint="robot face" />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-xs rounded-lg px-4 py-2 text-sm md:max-w-md',
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-end gap-2 justify-start">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="https://picsum.photos/seed/ai-avatar/40/40" data-ai-hint="robot face"/>
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div className="max-w-xs rounded-lg px-4 py-2 text-sm bg-muted flex items-center">
                        <Loader className="h-4 w-4 animate-spin" />
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <SheetFooter className="mt-4">
            <form onSubmit={handleSubmit} className="relative w-full">
              <Input
                value={input}
                onChange={handleInputChange}
                placeholder="Ask about products, features..."
                className="pr-20"
                disabled={isLoading}
              />
              <div className="absolute inset-y-0 right-0 flex items-center">
                 <Button variant="ghost" size="icon" type="button" aria-label="Use voice" disabled={isLoading}>
                    <Mic className="h-4 w-4"/>
                 </Button>
                 <Button variant="ghost" size="icon" type="submit" aria-label="Send message" disabled={isLoading}>
                    <CornerDownLeft className="h-4 w-4"/>
                 </Button>
              </div>
            </form>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
