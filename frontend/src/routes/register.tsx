import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { object, string, email, minLength, maxLength, regex, pipe, type InferInput } from "valibot";


const registerSchema = object({
    email: pipe(string(), email("Format email tidak valid")),
    username: pipe(
        string(),
        minLength(3, "Username minimal 3 karakter"),
        maxLength(20, "Username maksimal 20 karakter"),
        regex(/^[a-zA-Z0-9_]+$/, "Username hanya boleh huruf, angka, dan underscore")
    ),
    password: pipe(string(), minLength(8, "Password minimal 8 karakter")),
});

type RegisterFormData = InferInput<typeof registerSchema>;

const benefits = [
    "Diskusi dengan konteks intelektual",
    "Skor IQ terverifikasi",
    "Komunitas profesional",
    "Pengembangan diri berkelanjutan",
];

function RegisterPage() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormData>({
        resolver: valibotResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormData) => {
        // TODO: Implement MSW handler for register
        console.log("Register data:", data);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        // Navigate to IQ test on success
        navigate({ to: "/test" });
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary items-center justify-center p-12">
                <div className="max-w-md text-white">
                    <Brain className="w-16 h-16 mb-8" />
                    <h1 className="text-4xl font-bold mb-4">
                        Jadilah bagian dari komunitas intelektual
                    </h1>
                    <p className="text-lg text-white/80 mb-8">
                        Bergabung dengan Sekebon dan mulai diskusi berkualitas dengan transparansi intelektual.
                    </p>
                    <ul className="space-y-3">
                        {benefits.map((benefit) => (
                            <li key={benefit} className="flex items-center gap-3">
                                <CheckCircle className="size-5 text-white/80" />
                                <span className="text-white/90">{benefit}</span>
                            </li>
                        ))}
                    </ul>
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
                            <h2 className="text-2xl font-bold text-foreground">Buat Akun</h2>
                            <p className="text-sm text-muted-foreground mt-1">
                                Bergabung dengan komunitas Sekebon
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
                                label="Username"
                                type="text"
                                placeholder="namapengguna"
                                error={errors.username?.message}
                                {...register("username")}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="Minimal 8 karakter"
                                error={errors.password?.message}
                                {...register("password")}
                            />

                            <p className="text-xs text-muted-foreground">
                                Dengan mendaftar, Anda menyetujui{" "}
                                <a href="#" className="text-primary hover:underline">Ketentuan Layanan</a>
                                {" "}dan{" "}
                                <a href="#" className="text-primary hover:underline">Kebijakan Privasi</a>
                                {" "}Sekebon.
                            </p>

                            <Button
                                type="submit"
                                className="w-full h-11 rounded-3xl text-base font-semibold"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Memproses..." : "Daftar & Mulai Tes IQ"}
                            </Button>
                        </form>

                        <div className="mt-6 pt-6 border-t border-border text-center">
                            <p className="text-sm text-muted-foreground">
                                Sudah punya akun?{" "}
                                <Link
                                    to="/login"
                                    className="text-primary font-semibold hover:underline"
                                >
                                    Masuk di sini
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export const Route = createFileRoute("/register")({
    component: RegisterPage,
});
