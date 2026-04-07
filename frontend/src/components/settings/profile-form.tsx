import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface User {
    username: string;
    displayName: string;
    bio?: string;
    avatar: string;
}

export function ProfileForm() {
    const queryClient = useQueryClient();
    const [formData, setFormData] = useState<Partial<User>>({});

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
            setFormData({
                displayName: user.displayName,
                bio: user.bio,
                avatar: user.avatar,
            });
        }
    }, [user]);

    const mutation = useMutation({
        mutationFn: async (updates: Partial<User>) => {
            const res = await fetch("/api/users/me", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updates),
            });
            if (!res.ok) throw new Error("Failed to update profile");
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["currentUser"] });
            alert("Profil berhasil diperbarui");
        },
        onError: () => {
            alert("Gagal memperbarui profil");
        },
    });

    if (isLoading) {
        return (
            <div className="flex justify-center p-8">
                <Loader2 className="size-8 text-primary animate-spin" />
            </div>
        );
    }

    const handleChange = (field: keyof User, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        mutation.mutate(formData);
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-foreground">Pengaturan Umum Profil</h2>
                <p className="text-sm text-muted-foreground mt-1">Kelola informasi profil publik Anda.</p>
            </div>

            <div className="space-y-4">
                {/* Avatar Card */}
                <div className="flex flex-col sm:flex-row gap-6 sm:items-center justify-between p-6 bg-card border border-border rounded-xl">
                    <div className="flex items-center gap-4">
                        <div className="relative group/avatar cursor-pointer">
                            <Avatar className="size-16 border border-border">
                                <AvatarImage src={formData.avatar || user?.avatar} />
                                <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                                <Upload className="size-5 text-white" />
                            </div>
                        </div>
                        <div>
                            <p className="font-semibold text-base">Foto Profil</p>
                            <p className="text-xs text-muted-foreground">Disarankan 400x400px</p>
                        </div>
                    </div>
                    <Button variant="link" className="text-primary font-medium p-0 h-auto">Ubah Foto</Button>
                </div>

                {/* Name Card */}
                <div className="flex flex-col sm:flex-row gap-6 sm:items-center justify-between p-6 bg-card border border-border rounded-xl">
                    <div className="flex-1 space-y-1">
                        <label className="font-semibold text-base block">Nama Lengkap</label>
                        <Input
                            value={formData.displayName || ""}
                            onChange={(e) => handleChange("displayName", e.target.value)}
                            className="max-w-md bg-transparent border-border hover:border-primary focus:border-primary transition-colors"
                            placeholder="Nama Anda"
                        />
                        <p className="text-xs text-muted-foreground">Nama yang akan dilihat oleh pengguna lain.</p>
                    </div>
                </div>

                {/* Username Card (Static) */}
                <div className="flex flex-col sm:flex-row gap-6 sm:items-center justify-between p-6 bg-card border border-border/60 rounded-xl">
                    <div className="space-y-1">
                        <label className="font-semibold text-base block text-muted-foreground">Username</label>
                        <p className="text-base font-medium">@{user?.username}</p>
                    </div>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">Permanen</span>
                </div>

                {/* Bio Card */}
                <div className="p-6 bg-card border border-border rounded-xl space-y-3">
                    <div className="flex justify-between items-baseline">
                        <label className="font-semibold text-base block">Bio</label>
                        <span className="text-xs text-muted-foreground">{formData.bio?.length || 0}/160</span>
                    </div>
                    <Textarea
                        value={formData.bio || ""}
                        onChange={(e) => handleChange("bio", e.target.value)}
                        className="min-h-[100px] border-border bg-background focus:border-primary resize-none"
                        placeholder="Ceritakan sedikit tentang dirimu..."
                    />
                </div>

                {/* Footer Action */}
                <div className="flex justify-end pt-2">
                    <Button onClick={handleSave} disabled={mutation.isPending} className="bg-primary px-8 shadow-none">
                        {mutation.isPending && <Loader2 className="size-4 mr-2 animate-spin" />}
                        Simpan Perubahan
                    </Button>
                </div>
            </div>
        </div>
    );
}
