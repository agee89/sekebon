import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useIQTestStore } from "@/stores/iqTestStore";
import { Button } from "@/components/ui/button";
import { Brain, Trophy, Clock, Target, ArrowRight, Share2, RefreshCw } from "lucide-react";

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

function getScoreCategory(score: number): {
  label: string;
  color: string;
  bgColor: string;
  title: string;
  message: string;
} {
  if (score >= 130) {
    return {
      label: "Superior",
      color: "text-violet-600",
      bgColor: "bg-violet-100",
      title: "Luar Biasa!",
      message: "Kamu memiliki kecerdasan di atas rata-rata. Hanya 2% populasi yang mencapai skor ini.",
    };
  }
  if (score >= 115) {
    return {
      label: "Di Atas Rata-rata",
      color: "text-primary",
      bgColor: "bg-primary/10",
      title: "Sangat Bagus!",
      message: "Kemampuan analitis dan logismu sangat kuat. Kamu berada di top 16% populasi.",
    };
  }
  if (score >= 100) {
    return {
      label: "Rata-rata",
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      title: "Bagus!",
      message: "Kamu memiliki kecerdasan rata-rata yang sehat. Terus asah kemampuanmu!",
    };
  }
  return {
    label: "Perlu Latihan",
    color: "text-amber-600",
    bgColor: "bg-amber-100",
    title: "Terus Berkembang!",
    message: "Ingat, skor IQ bisa ditingkatkan dengan latihan dan pembelajaran berkelanjutan.",
  };
}

function IQResultPage() {
  const navigate = useNavigate();
  const { result, reset } = useIQTestStore();

  useEffect(() => {
    if (!result) {
      navigate({ to: "/test" });
    }
  }, [result, navigate]);

  if (!result) return null;

  const category = getScoreCategory(result.score);

  const handleContinue = async () => {
    // Optimization: In real app, this might be handled by the server automatically on submit,
    // but here we ensure the client session is updated or explicitly sync.
    try {
      await fetch("/api/users/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ iqScore: result.score, iqTestDate: new Date().toISOString() }),
      });
    } catch (e) {
      // Ignore error
    }

    reset();
    navigate({ to: "/home" });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center animate-in zoom-in duration-300">
              <Trophy className="size-10 text-primary" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-1">
            Tes Selesai!
          </h1>
          <p className="text-muted-foreground">
            Berikut adalah hasil tes IQ kamu
          </p>
        </div>

        <div className="bg-card rounded-lg border border-border overflow-hidden mb-4">
          <div className="p-6 text-center border-b border-border">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">
              Skor IQ
            </p>
            <div className="animate-in zoom-in duration-300 delay-100">
              <span className="text-6xl font-bold text-primary">
                {result.score}
              </span>
            </div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-3 ${category.bgColor} ${category.color}`}>
              {category.label}
            </div>
          </div>
          <div className="p-4 bg-secondary/30">
            <p className="text-lg font-semibold text-foreground text-center">
              {category.title}
            </p>
            <p className="text-sm text-muted-foreground text-center mt-1">
              {category.message}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card rounded-lg border border-border p-4 text-center">
            <Target className="size-5 text-emerald-600 mx-auto mb-2" />
            <p className="text-xl font-bold text-foreground">
              {result.correctCount}
            </p>
            <p className="text-xs text-muted-foreground">Benar</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4 text-center">
            <Brain className="size-5 text-primary mx-auto mb-2" />
            <p className="text-xl font-bold text-foreground">
              Top {100 - result.percentile}%
            </p>
            <p className="text-xs text-muted-foreground">Peringkat</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4 text-center">
            <Clock className="size-5 text-amber-600 mx-auto mb-2" />
            <p className="text-xl font-bold text-foreground">
              {formatTime(result.timeTaken)}
            </p>
            <p className="text-xs text-muted-foreground">Waktu</p>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={handleContinue}
            className="w-full h-11 rounded-3xl text-base font-semibold gap-2"
          >
            Lanjutkan ke Beranda
            <ArrowRight className="size-4" />
          </Button>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 gap-2"
              onClick={() => { }}
            >
              <Share2 className="size-4" />
              Bagikan
            </Button>
            <Button
              variant="outline"
              className="flex-1 gap-2"
              disabled
            >
              <RefreshCw className="size-4" />
              Ulangi (6 bulan)
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Tes IQ bisa diulang setiap 6 bulan sekali untuk memantau perkembangan
          </p>
        </div>
      </div>
    </div>
  );
}

export const Route = createLazyFileRoute("/test/result")({
  component: IQResultPage,
});
