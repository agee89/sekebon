import { useState, useRef, useEffect } from "react";
import { Send, Loader2, MoreVertical, Phone, Video, Brain, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble } from "./message-bubble";

interface Message {
    id: string;
    content: string;
    timestamp: string;
    senderId: string;
    isRead: boolean;
}

interface User {
    username: string;
    displayName: string;
    avatar: string;
    iqScore: number;
    isIqVisible: boolean;
}

interface ChatWindowProps {
    participant: User;
    messages: Message[];
    currentUserIds: string;
    onSendMessage: (content: string) => Promise<void>;
    isLoading?: boolean;
    onBack?: () => void;
}

export function ChatWindow({ participant, messages, currentUserIds, onSendMessage, isLoading, onBack }: ChatWindowProps) {
    const [newMessage, setNewMessage] = useState("");
    const [isSending, setIsSending] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
        return () => clearTimeout(timeoutId);
    }, [messages, isSending]);

    const handleSend = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!newMessage.trim() || isSending) return;

        setIsSending(true);
        await onSendMessage(newMessage);
        setNewMessage("");
        setIsSending(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-full bg-background">
            {/* Header */}
            <div className="flex items-center justify-between p-3 md:p-4 border-b border-border bg-card/30 backdrop-blur-sm sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    {onBack && (
                        <Button variant="ghost" size="icon" className="md:hidden -ml-2 text-muted-foreground" onClick={onBack}>
                            <ArrowLeft className="size-5" />
                        </Button>
                    )}
                    <Avatar className="size-10 border border-border">
                        <AvatarImage src={participant.avatar} />
                        <AvatarFallback>{participant.displayName[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-sm">{participant.displayName}</h3>
                            {participant.isIqVisible && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
                                    <Brain className="size-3" />
                                    IQ {participant.iqScore}
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-muted-foreground">@{participant.username}</p>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="text-muted-foreground">
                        <Phone className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground">
                        <Video className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground">
                        <MoreVertical className="size-4" />
                    </Button>
                </div>
            </div>

            {/* Messages Area */}
            <ScrollArea className="flex-1 min-h-0 p-4 bg-muted/30">
                {isLoading ? (
                    <div className="flex items-center justify-center h-full">
                        <Loader2 className="size-8 text-primary animate-spin" />
                    </div>
                ) : (
                    <div className="space-y-4">
                        {messages.length === 0 ? (
                            <div className="text-center text-muted-foreground py-10">
                                <p>Belum ada pesan.</p>
                                <p className="text-sm">Kirim pesan untuk memulai obrolan dengan {participant.displayName}.</p>
                            </div>
                        ) : (
                            messages.map((msg) => (
                                <MessageBubble
                                    key={msg.id}
                                    content={msg.content}
                                    timestamp={msg.timestamp}
                                    isOwn={msg.senderId === currentUserIds}
                                    senderAvatar={participant.avatar}
                                    senderName={participant.displayName}
                                />
                            ))
                        )}
                        <div ref={bottomRef} className="h-px w-full" />
                    </div>
                )}
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 border-t border-border bg-card/30">
                <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2 w-full items-end">
                    <Textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Tulis pesan..."
                        className="flex-1 bg-background min-h-[44px] max-h-32 resize-none"
                    />
                    <Button type="submit" size="icon" className="h-11 w-11 shrink-0 mb-0.5" disabled={!newMessage.trim() || isSending}>
                        {isSending ? (
                            <Loader2 className="size-5 animate-spin" />
                        ) : (
                            <Send className="size-5" />
                        )}
                    </Button>
                </form>
            </div>
        </div>
    );
}
