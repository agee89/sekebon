import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

function ErrorPage() {
    const handleRetry = () => {
        window.location.reload();
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-background)] px-4">
            <div className="text-center">
                <div className="flex justify-center mb-6">
                    <AlertTriangle className="w-16 h-16 text-[var(--color-danger)]" />
                </div>
                <h1 className="text-6xl font-bold text-[var(--color-text)] mb-4">500</h1>
                <p className="text-xl text-[var(--color-text-secondary)] mb-2">
                    Terjadi Kesalahan
                </p>
                <p className="text-[var(--color-text-secondary)] mb-8 max-w-md">
                    Maaf, terjadi kesalahan pada server kami. Tim kami sedang bekerja
                    untuk memperbaikinya.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button onClick={handleRetry} className="gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Coba Lagi
                    </Button>
                    <Link to="/">
                        <Button variant="secondary">Kembali ke Beranda</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export const Route = createFileRoute("/error")({
    component: ErrorPage,
});
