import { createLazyFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import { ConversationList } from "@/components/messages/conversation-list";
import { ChatWindow } from "@/components/messages/chat-window";
import { Loader2 } from "lucide-react";

interface User {
    username: string;
    displayName: string;
    avatar: string;
    iqScore: number;
    isIqVisible: boolean;
}

interface Message {
    id: string;
    content: string;
    timestamp: string;
    senderId: string;
    isRead: boolean;
}

interface Conversation {
    id: string;
    participant: User;
    lastMessage: Message;
    unreadCount: number;
}

function MessagesPage() {
    const currentUserId = "user-1";

    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);

    const [isLoadingList, setIsLoadingList] = useState(true);
    const [isLoadingChat, setIsLoadingChat] = useState(false);

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const res = await fetch("/api/conversations");
                const data = await res.json();
                setConversations(data.conversations || []);
                if (data.conversations?.length > 0 && !selectedId) {
                    setSelectedId(data.conversations[0].id);
                }
            } catch (error) {
                console.error("Failed to fetch conversations", error);
            } finally {
                setIsLoadingList(false);
            }
        };
        fetchConversations();
    }, []);

    useEffect(() => {
        if (!selectedId) return;

        const fetchMessages = async () => {
            setIsLoadingChat(true);
            try {
                const res = await fetch(`/api/conversations/${selectedId}`);
                const data = await res.json();
                setMessages(data.messages || []);
            } catch (error) {
                console.error("Failed to fetch messages", error);
            } finally {
                setIsLoadingChat(false);
            }
        };
        fetchMessages();
    }, [selectedId]);

    const handleSendMessage = async (content: string) => {
        if (!selectedId) return;

        const tempId = Date.now().toString();
        const optimisticMessage: Message = {
            id: tempId,
            content,
            senderId: currentUserId,
            timestamp: new Date().toISOString(),
            isRead: true
        };

        setMessages(prev => [...prev, optimisticMessage]);
        setConversations(prev => prev.map(c =>
            c.id === selectedId
                ? { ...c, lastMessage: optimisticMessage }
                : c
        ));

        try {
            const res = await fetch(`/api/conversations/${selectedId}/messages`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content })
            });

            if (res.ok) {
                const data = await res.json();
                setMessages(prev => prev.map(m => m.id === tempId ? data.message : m));
            }
        } catch (error) {
            console.error("Failed to send message", error);
        }
    };

    const activeConversation = conversations.find(c => c.id === selectedId);

    if (isLoadingList) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="size-8 text-primary animate-spin" />
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen bg-background flex flex-col overflow-hidden font-sans">
            <Navbar />

            <div className="flex-1 flex overflow-hidden max-w-5xl mx-auto w-full border-x border-border">
                <div className="w-80 shrink-0 h-full overflow-hidden hidden md:block">
                    <ConversationList
                        conversations={conversations}
                        selectedId={selectedId || undefined}
                        onSelect={setSelectedId}
                    />
                </div>

                <div className="flex-1 h-full min-w-0 flex flex-col">
                    {activeConversation ? (
                        <ChatWindow
                            participant={activeConversation.participant}
                            messages={messages}
                            currentUserIds={currentUserId}
                            onSendMessage={handleSendMessage}
                            isLoading={isLoadingChat}
                        />
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-muted-foreground">
                            Pilih percakapan untuk memulai
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export const Route = createLazyFileRoute("/messages")({
    component: MessagesPage,
});
