import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Switch } from "@/components/ui/switch";
import { Loader2 } from "lucide-react";

interface User {
    isIqVisible: boolean;
}

export function PrivacyForm() {
    const queryClient = useQueryClient();
    const [isIqVisible, setIsIqVisible] = useState(true);

    const { data: user, isLoading } = useQuery({
        queryKey: ["currentUser"],
        queryFn: async () => {
            const res = await fetch("/api/users/me");
            if (!res.ok) throw new Error("Failed to fetch user");
            return res.json() as Promise<User>;
        },
    });

    useEffect(() => {
        if (user) {
            setIsIqVisible(user.isIqVisible);
        }
    }, [user]);

    const mutation = useMutation({
        mutationFn: async (visible: boolean) => {
            await new Promise(resolve => setTimeout(resolve, 500)); // Fake delay
            // Ideally call API, but we'll optimistic update or mock it if API supports it
            const res = await fetch("/api/users/me", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isIqVisible: visible }),
            });
            if (!res.ok) throw new Error("Failed to update privacy");
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["currentUser"] });
        },
    });

    const handleToggle = (checked: boolean) => {
        setIsIqVisible(checked);
        mutation.mutate(checked);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center p-8">
                <Loader2 className="size-8 text-primary animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-foreground">Privasi & IQ</h2>
                <p className="text-sm text-muted-foreground mt-1">
                    Atur siapa yang bisa melihat skor IQ dan aktivitas tes Anda.
                </p>
            </div>

            <div className="space-y-4">
                {/* IQ Visibility Card */}
                <div className="flex items-center justify-between p-6 bg-card border border-border rounded-xl">
                    <div className="space-y-1">
                        <p className="font-semibold text-base">Tampilkan Skor IQ di Profil</p>
                        <p className="text-sm text-muted-foreground max-w-lg">
                            Jika dimatikan, badge IQ akan disembunyikan dari profil publik dan postingan Anda.
                        </p>
                    </div>
                    <Switch
                        checked={isIqVisible}
                        onCheckedChange={handleToggle}
                        disabled={mutation.isPending}
                        className="data-[state=checked]:bg-primary"
                    />
                </div>

                {/* Test History Card (Coming Soon) */}
                <div className="flex items-center justify-between p-6 bg-card border border-border/60 rounded-xl opacity-75">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <p className="font-semibold text-base text-muted-foreground">Izinkan Orang Melihat Riwayat Tes</p>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-muted text-muted-foreground uppercase tracking-wide">
                                Coming Soon
                            </span>
                        </div>
                        <p className="text-sm text-muted-foreground max-w-lg">
                            Fitur ini sedang dalam pengembangan.
                        </p>
                    </div>
                    <Switch disabled />
                </div>
            </div>
        </div>
    );
}
