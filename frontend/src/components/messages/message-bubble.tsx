import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface MessageBubbleProps {
    content: string;
    timestamp: string;
    isOwn: boolean;
    senderAvatar?: string;
    senderName?: string;
}

export function MessageBubble({ content, timestamp, isOwn, senderAvatar, senderName }: MessageBubbleProps) {
    return (
        <div className={cn("flex gap-3 mb-4", isOwn && "flex-row-reverse")}>
            {!isOwn && (
                <Avatar className="size-8 mt-1 border border-border">
                    <AvatarImage src={senderAvatar} alt={senderName} />
                    <AvatarFallback>{senderName?.[0]}</AvatarFallback>
                </Avatar>
            )}

            <div className={cn(
                "max-w-[70%] rounded-2xl px-4 py-2 text-sm",
                isOwn ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-accent/50 text-foreground rounded-tl-none"
            )}>
                <p>{content}</p>
                <p className={cn(
                    "text-[10px] mt-1 opacity-70",
                    isOwn ? "text-primary-foreground/80" : "text-muted-foreground"
                )}>
                    {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
            </div>
        </div>
    );
}
