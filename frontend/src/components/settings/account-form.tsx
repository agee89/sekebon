import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, AlertTriangle } from "lucide-react";

export function AccountForm() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-foreground">Akun & Keamanan</h2>
                <p className="text-sm text-muted-foreground mt-1">Kelola kredensial masuk dan keamanan akun.</p>
            </div>

            <div className="space-y-4">
                {/* Username / Email (Read Only Group) */}
                <div className="p-6 bg-card border border-border/60 rounded-xl space-y-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                        <Lock className="size-3" /> Kredensial Login
                    </h3>

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium block">Username</label>
                            <Input value="billie64" disabled className="bg-muted/50 border-dashed" />
                            <p className="text-[10px] text-muted-foreground">Permanen</p>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium block">Email</label>
                            <div className="relative">
                                <Input value="billie@example.com" disabled className="bg-muted/50 border-dashed pr-8" />
                            </div>
                            <p className="text-[10px] text-muted-foreground">Hubungi admin untuk ubah</p>
                        </div>
                    </div>

                    <div className="pt-2 border-t border-dashed border-border/50">
                        <Button variant="outline" size="sm" className="w-full sm:w-auto font-medium shadow-none bg-background">
                            Ubah Password
                        </Button>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="p-6 bg-card border border-destructive/20 rounded-xl flex items-start gap-4">
                    <div className="p-2 bg-destructive/10 rounded-full shrink-0">
                        <AlertTriangle className="size-5 text-destructive" />
                    </div>
                    <div className="space-y-2 flex-1">
                        <div>
                            <h4 className="font-bold text-destructive text-base">Zona Bahaya</h4>
                            <p className="text-sm text-muted-foreground">
                                Tindakan ini bersifat permanen. Menghapus akun akan menghapus semua data postingan dan skor IQ Anda.
                            </p>
                        </div>
                        <Button variant="destructive" className="font-semibold shadow-none">
                            Hapus Akun Permanen
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
