
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UserPlus, UserMinus, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FollowButtonProps {
    username: string;
    initialIsFollowing?: boolean;
    onFollowChange?: (isFollowing: boolean) => void;
    className?: string;
    size?: "default" | "sm" | "lg" | "icon";
}

export function FollowButton({
    username,
    initialIsFollowing = false,
    onFollowChange,
    className,
    size = "default"
}: FollowButtonProps) {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
    const [isLoading, setIsLoading] = useState(false);

    const handleFollow = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        setIsLoading(true);
        const method = isFollowing ? "DELETE" : "POST";

        try {
            const response = await fetch(`/api/users/${username}/follow`, { method });
            if (response.ok) {
                const data = await response.json();
                const newStatus = data.isFollowing !== undefined ? data.isFollowing : !isFollowing;
                setIsFollowing(newStatus);
                onFollowChange?.(newStatus);
            }
        } catch (error) {
            console.error("Follow action failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            onClick={handleFollow}
            variant={isFollowing ? "outline" : "default"}
            size={size}
            className={cn(
                "transition-all active:scale-90",
                className
            )}
            disabled={isLoading}
        >
            {isLoading ? (
                <Loader2 className="size-4 animate-spin" />
            ) : isFollowing ? (
                <>
                    <UserMinus className={cn("size-4", size !== "icon" && "mr-2")} />
                    {size !== "icon" && "Berhenti Mengikuti"}
                </>
            ) : (
                <>
                    <UserPlus className={cn("size-4", size !== "icon" && "mr-2")} />
                    {size !== "icon" && "Ikuti"}
                </>
            )}
        </Button>
    );
}
