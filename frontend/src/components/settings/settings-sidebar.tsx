import { User, Lock, Eye, Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SettingsSidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const items = [
    {
        id: "profile",
        title: "Profil",
        icon: User,
    },
    {
        id: "account",
        title: "Akun",
        icon: Lock,
    },
    {
        id: "privacy",
        title: "Privasi IQ",
        icon: Eye,
    },
    {
        id: "notifications",
        title: "Notifikasi",
        icon: Bell,
    },
];

export function SettingsSidebar({ activeTab, onTabChange }: SettingsSidebarProps) {
    return (
        <div className="w-full">
            <div className="mb-4 px-3 py-2">
                <h2 className="font-bold text-2xl text-foreground">Pengaturan</h2>
            </div>
            <nav className="flex flex-col space-y-1">
                {items.map((item) => (
                    <Button
                        key={item.id}
                        variant="ghost"
                        className={cn(
                            "justify-start gap-4 px-3 py-3 h-auto text-[15px] w-full rounded-lg transition-all duration-200 relative overflow-hidden",
                            activeTab === item.id
                                ? "bg-secondary text-foreground font-bold"
                                : "text-muted-foreground font-medium hover:bg-secondary hover:text-foreground"
                        )}
                        onClick={() => onTabChange(item.id)}
                    >
                        {activeTab === item.id && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-primary rounded-r-full" />
                        )}
                        <div className={cn(
                            "p-2 rounded-full transition-colors",
                            activeTab === item.id ? "bg-primary text-white" : "bg-muted text-muted-foreground group-hover:bg-muted/80"
                        )}>
                            <item.icon className="size-5" />
                        </div>
                        <span className="flex-1 text-left">{item.title}</span>
                    </Button>
                ))}
            </nav>
        </div>
    );
}
