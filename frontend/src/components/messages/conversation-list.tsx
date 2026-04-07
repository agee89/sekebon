import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Brain } from "lucide-react";

interface Conversation {
    id: string;
    participant: {
        username: string;
        displayName: string;
        avatar: string;
        iqScore: number;
        isIqVisible: boolean;
    };
    lastMessage: {
        content: string;
        timestamp: string;
        isRead: boolean;
    };
    unreadCount: number;
}

interface ConversationListProps {
    conversations: Conversation[];
    selectedId?: string;
    onSelect: (id: string) => void;
}

export function ConversationList({ conversations, selectedId, onSelect }: ConversationListProps) {
    return (
        <div className="flex flex-col h-full border-r border-border bg-card/50">
            <div className="p-4 border-b border-border">
                <h2 className="font-bold text-lg mb-4">Pesan</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                        placeholder="Cari pesan..."
                        className="pl-9 h-9 bg-background/50"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {conversations.map((conv) => (
                    <div
                        key={conv.id}
                        onClick={() => onSelect(conv.id)}
                        className={cn(
                            "flex items-center gap-3 p-4 cursor-pointer hover:bg-accent/50 transition-colors border-l-4 border-transparent",
                            selectedId === conv.id && "bg-accent/50 border-primary"
                        )}
                    >
                        <Avatar className="size-12 border border-border">
                            <AvatarImage src={conv.participant.avatar} />
                            <AvatarFallback>{conv.participant.displayName[0]}</AvatarFallback>
                        </Avatar>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-0.5">
                                <div className="flex items-center gap-1.5">
                                    <span className="font-semibold text-sm truncate">
                                        {conv.participant.displayName}
                                    </span>
                                    {conv.participant.isIqVisible && (
                                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-primary bg-primary/10 px-1 rounded">
                                            <Brain className="size-2.5" />
                                            {conv.participant.iqScore}
                                        </span>
                                    )}
                                </div>
                                <span className={cn(
                                    "text-xs",
                                    !conv.lastMessage.isRead ? "text-primary font-bold" : "text-muted-foreground"
                                )}>
                                    {new Date(conv.lastMessage.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                                <p className={cn(
                                    "text-sm truncate",
                                    !conv.lastMessage.isRead ? "text-foreground font-medium" : "text-muted-foreground"
                                )}>
                                    {conv.lastMessage.content}
                                </p>
                                {conv.unreadCount > 0 && (
                                    <span className="size-5 shrink-0 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                                        {conv.unreadCount}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
