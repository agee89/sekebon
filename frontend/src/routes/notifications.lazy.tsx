import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { RightPanel } from "@/components/right-panel";
import { Loader2, Heart, MessageCircle, UserPlus, Reply, Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";
import type { Notification, NotificationResponse } from "@/types/notification";

function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetch("/api/notifications");
        const data: NotificationResponse = await res.json();
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
      } catch (error) {
        console.error("Failed to fetch notifications", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await fetch("/api/notifications/mark-read", { method: "POST" });
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error("Failed to mark notifications as read", error);
    }
  };

  const getNotificationContent = (notif: Notification) => {
    switch (notif.type) {
      case "LIKE_POST":
        return (
          <>
            <Heart className="size-4 text-red-500 shrink-0" />
            <span>menyukai postingan Anda</span>
          </>
        );
      case "COMMENT_POST":
        return (
          <>
            <MessageCircle className="size-4 text-primary shrink-0" />
            <span>mengomentari postingan Anda</span>
          </>
        );
      case "REPLY_COMMENT":
        return (
          <>
            <Reply className="size-4 text-amber-500 shrink-0" />
            <span>membalas komentar Anda</span>
          </>
        );
      case "FOLLOW":
        return (
          <>
            <UserPlus className="size-4 text-emerald-500 shrink-0" />
            <span>mulai mengikuti Anda</span>
          </>
        );
      default:
        return <span>melakukan aksi</span>;
    }
  };

  if (isLoading) {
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
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <div className="container max-w-[1128px] mx-auto flex justify-center gap-6 pt-4 pb-16 px-4">
        {/* Left Sidebar */}
        <Sidebar className="hidden lg:block w-[240px] shrink-0" />

        {/* Center Content */}
        <div className="flex-1 min-w-0">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="bg-card rounded-lg border border-border p-4 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="size-5 text-primary" />
                  <h1 className="text-xl font-bold text-foreground">Notifikasi</h1>
                  {unreadCount > 0 && (
                    <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={handleMarkAllRead}>
                    Tandai semua dibaca
                  </Button>
                )}
              </div>
            </div>

            {/* Notifications List */}
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="size-12 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="text-muted-foreground">Belum ada notifikasi</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 hover:bg-secondary/50 transition-colors ${!notif.isRead ? "bg-primary/5" : ""
                        }`}
                    >
                      <div className="flex gap-3">
                        <Link to="/profile/$username" params={{ username: notif.actor.username }}>
                          <Avatar className="size-10 border border-border">
                            <AvatarImage src={notif.actor.avatar} />
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {notif.actor.displayName[0]}
                            </AvatarFallback>
                          </Avatar>
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap text-sm">
                            <Link
                              to="/profile/$username"
                              params={{ username: notif.actor.username }}
                              className="font-semibold text-foreground hover:underline"
                            >
                              {notif.actor.displayName}
                            </Link>
                            {notif.actor.isIqVisible && (
                              <span className="text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                                IQ {notif.actor.iqScore}
                              </span>
                            )}
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              {getNotificationContent(notif)}
                            </div>
                          </div>
                          {notif.post && (
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                              "{notif.post.content}"
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatDistanceToNow(new Date(notif.createdAt), {
                              addSuffix: true,
                              locale: id,
                            })}
                          </p>
                        </div>
                        {!notif.isRead && (
                          <div className="size-2 bg-primary rounded-full shrink-0 mt-2" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <RightPanel />
      </div>
    </div>
  );
}

export const Route = createLazyFileRoute("/notifications")({
  component: NotificationsPage,
});
