import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain } from "lucide-react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { object, string, email, minLength, pipe, type InferInput } from "valibot";


const loginSchema = object({
    email: pipe(string(), email("Format email tidak valid")),
    password: pipe(string(), minLength(1, "Password tidak boleh kosong")),
});

type LoginFormData = InferInput<typeof loginSchema>;

function LoginPage() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: valibotResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        // TODO: Implement MSW handler for login
        console.log("Login data:", data);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        // Navigate to home on success
        navigate({ to: "/home" });
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary items-center justify-center p-12">
                <div className="max-w-md text-white">
                    <Brain className="w-16 h-16 mb-8" />
                    <h1 className="text-4xl font-bold mb-4">
                        Selamat datang kembali
                    </h1>
                    <p className="text-lg text-white/80">
                        Masuk untuk melanjutkan diskusi cerdas dengan komunitas profesional intelektual.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center bg-background p-6">
                <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-300">
                    {/* Mobile Logo */}
                    <div className="flex justify-center mb-8 lg:hidden">
                        <Link to="/" className="flex items-center gap-2">
                            <Brain className="w-10 h-10 text-primary" />
                            <span className="text-2xl font-bold text-foreground">
                                Sekebon
                            </span>
                        </Link>
                    </div>

                    <div className="bg-card rounded-lg border border-border p-8">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold text-foreground">Masuk</h2>
                            <p className="text-sm text-muted-foreground mt-1">
                                Gunakan email dan password Anda
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <Input
                                label="Email"
                                type="email"
                                placeholder="nama@email.com"
                                error={errors.email?.message}
                                {...register("email")}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="Masukkan password"
                                error={errors.password?.message}
                                {...register("password")}
                            />

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="rounded border-border" />
                                    <span className="text-muted-foreground">Ingat saya</span>
                                </label>
                                <a href="#" className="text-primary font-medium hover:underline">
                                    Lupa password?
                                </a>
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-11 rounded-3xl text-base font-semibold"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Memproses..." : "Masuk"}
                            </Button>
                        </form>

                        <div className="mt-6 pt-6 border-t border-border text-center">
                            <p className="text-sm text-muted-foreground">
                                Belum punya akun?{" "}
                                <Link
                                    to="/register"
                                    className="text-primary font-semibold hover:underline"
                                >
                                    Bergabung sekarang
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export const Route = createFileRoute("/login")({
    component: LoginPage,
});
