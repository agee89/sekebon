import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useIQTestStore } from "@/stores/iqTestStore";
import { Button } from "@/components/ui/button";
import { Brain, ChevronLeft, ChevronRight, Loader2, Clock } from "lucide-react";
import type { IQTestSession, IQTestResult } from "@/types/iq-test";

function IQTestPage() {
  const navigate = useNavigate();
  const {
    session,
    currentIndex,
    answers,
    isLoading,
    error,
    setSession,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    setResult,
    setLoading,
    setError,
  } = useIQTestStore();

  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    if (!session) return;

    const startTime = new Date(session.startedAt).getTime();

    // Initial sync
    const updateTime = () => {
      const now = Date.now();
      const diffInSeconds = Math.floor((now - startTime) / 1000);
      setTimeElapsed(diffInSeconds);
    };

    updateTime(); // Run immediately

    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [session]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const startTest = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/iq-test/start", { method: "POST" });
        if (!response.ok) throw new Error("Failed to start test");
        const data: IQTestSession = await response.json();
        setSession(data);
      } catch (err) {
        setError("Gagal memulai tes. Silakan coba lagi.");
      } finally {
        setLoading(false);
      }
    };

    if (!session) {
      startTest();
    }
  }, [session, setSession, setLoading, setError]);

  const handleSubmit = async () => {
    if (!session) return;

    const unanswered = answers.filter((a) => a === null).length;
    if (unanswered > 0) {
      setError(`Masih ada ${unanswered} soal yang belum dijawab`);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/iq-test/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: session.id,
          answers: answers,
        }),
      });
      if (!response.ok) throw new Error("Failed to submit test");
      const result: IQTestResult = await response.json();
      setResult(result);
      navigate({ to: "/test/result" });
    } catch (err) {
      setError("Gagal mengirim jawaban. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading && !session) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-background">
        <Loader2 className="size-10 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground">Mempersiapkan tes...</p>
      </div>
    );
  }

  if (error && !session) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-background px-4">
        <Brain className="size-12 text-destructive mb-4" />
        <h1 className="text-lg font-bold text-foreground mb-2">Terjadi Kesalahan</h1>
        <p className="text-muted-foreground mb-4 text-sm">{error}</p>
        <Button onClick={() => window.location.reload()} size="sm">Coba Lagi</Button>
      </div>
    );
  }

  if (!session) return null;

  const currentQuestion = session.questions[currentIndex];
  const isLastQuestion = currentIndex === session.totalQuestions - 1;
  const currentAnswer = answers[currentIndex];
  const answeredCount = answers.filter((a) => a !== null).length;

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <header className="shrink-0 bg-card border-b border-border">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="size-5 text-primary" />
            <span className="font-semibold text-foreground">Tes IQ</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
            <Clock className="size-4" />
            <span className="font-mono">{formatTime(timeElapsed)}</span>
          </div>
        </div>
      </header>

      <div className="shrink-0 bg-card border-b border-border py-3 px-4">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-center gap-1 mb-2">
            {answers.map((answer, index) => (
              <div
                key={index}
                className={`rounded-full transition-all ${index === currentIndex
                  ? "size-2.5 bg-primary"
                  : answer !== null
                    ? "size-2 bg-primary/50"
                    : "size-2 bg-border"
                  }`}
              />
            ))}
          </div>
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>{answeredCount} dijawab</span>
            <span className="font-medium text-foreground">{currentIndex + 1} / {session.totalQuestions}</span>
            <span>{session.totalQuestions - answeredCount} tersisa</span>
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6">
        <div className="w-full max-w-lg">
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div key={currentQuestion.id} className="animate-in fade-in duration-150">
              <div className="p-8 flex items-center justify-center">
                <div className="bg-secondary/50 rounded-2xl p-6">
                  <img
                    src={currentQuestion.imageUrl}
                    alt={`Soal ${currentIndex + 1}`}
                    className="h-40 rounded-xl"
                  />
                </div>
              </div>

              <div className="p-6 bg-secondary/30">
                <p className="text-xs font-medium text-muted-foreground text-center mb-4">
                  Pilih jawaban yang tepat:
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => selectAnswer(currentIndex, index)}
                      className={`relative aspect-square rounded-xl p-2 transition-all border-2 ${currentAnswer === index
                        ? "border-primary bg-primary/10 shadow-[0_0_0_3px] shadow-primary/20"
                        : "border-border bg-card hover:border-primary/50"
                        }`}
                    >
                      <img
                        src={option}
                        alt={`Opsi ${index + 1}`}
                        className="w-full h-full object-contain rounded-lg"
                      />
                      {currentAnswer === index && (
                        <div className="absolute -top-1.5 -right-1.5 size-5 bg-primary rounded-full flex items-center justify-center">
                          <svg className="size-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && (
              <div className="px-6 py-3 bg-destructive/10 border-t border-destructive/20">
                <p className="text-xs text-destructive text-center">{error}</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mt-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={previousQuestion}
              disabled={currentIndex === 0}
              className="gap-1"
            >
              <ChevronLeft className="size-4" />
              Sebelumnya
            </Button>

            {isLastQuestion ? (
              <Button
                size="sm"
                onClick={handleSubmit}
                disabled={isLoading || answeredCount < session.totalQuestions}
              >
                {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Selesai"}
              </Button>
            ) : (
              <Button size="sm" onClick={nextQuestion} className="gap-1">
                Selanjutnya
                <ChevronRight className="size-4" />
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export const Route = createLazyFileRoute("/test/")({
  component: IQTestPage,
});
