import { useState } from "react";
import Navigation from "@/components/Navigation";
import MessageBubble from "@/components/MessageBubble";
import ChatInput from "@/components/ChatInput";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  //todo: remove mock functionality
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Olá! Sou seu assistente para criar atividades de matemática. Descreva a atividade que você precisa, incluindo o ano escolar e o conteúdo.",
      timestamp: new Date(Date.now() - 300000),
    },
  ]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsGenerating(true);

    //todo: remove mock functionality - Replace with actual API call
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Entendi! Vou criar uma atividade de matemática baseada na sua solicitação. A atividade será gerada seguindo as diretrizes da BNCC e incluirá exercícios apropriados ao nível escolar especificado.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen">
      <Navigation userName="Maria Silva" userEmail="maria.silva@escola.com.br" />

      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 max-w-4xl w-full mx-auto flex flex-col p-4 gap-4 min-h-0">
          {messages.length === 1 && (
            <div className="space-y-4">
              <h1 className="text-2xl font-semibold" data-testid="text-page-title">
                Criar Nova Atividade
              </h1>
              <div className="grid gap-3 sm:grid-cols-2">
                <Card className="p-4 hover-elevate cursor-pointer" onClick={() => handleSendMessage("Crie uma atividade de adição para o 2º ano")}>
                  <p className="text-sm font-medium">Adição - 2º ano</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Operações básicas com números até 1000
                  </p>
                </Card>
                <Card className="p-4 hover-elevate cursor-pointer" onClick={() => handleSendMessage("Preciso de exercícios de geometria para 5º ano")}>
                  <p className="text-sm font-medium">Geometria - 5º ano</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Formas geométricas e medidas
                  </p>
                </Card>
              </div>
            </div>
          )}

          <ScrollArea className="flex-1">
            <div className="space-y-4 pb-4">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  timestamp={message.timestamp}
                />
              ))}
              {isGenerating && (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-foreground animate-bounce" style={{ animationDelay: "0ms" }}></div>
                      <div className="h-2 w-2 rounded-full bg-foreground animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="h-2 w-2 rounded-full bg-foreground animate-bounce" style={{ animationDelay: "300ms" }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="border-t pt-4">
            <ChatInput onSend={handleSendMessage} disabled={isGenerating} />
          </div>
        </div>
      </div>
    </div>
  );
}
