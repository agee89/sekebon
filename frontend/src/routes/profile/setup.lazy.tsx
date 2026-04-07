import { createLazyFileRoute, useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { valibotResolver } from '@hookform/resolvers/valibot';
import * as v from 'valibot';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Loader2, Camera, User, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Navbar } from '@/components/navbar';

export const Route = createLazyFileRoute('/profile/setup')({
  component: ProfileSetup,
});

const profileSchema = v.object({
  displayName: v.pipe(
    v.string(),
    v.minLength(3, "Nama tampilan minimal 3 karakter"),
    v.maxLength(50, "Maksimal 50 karakter")
  ),
  bio: v.optional(
    v.pipe(
      v.string(),
      v.maxLength(160, "Bio maksimal 160 karakter")
    )
  ),
  avatar: v.optional(v.string()),
});

type ProfileFormValues = v.InferInput<typeof profileSchema>;

function ProfileSetup() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm<ProfileFormValues>({
    resolver: valibotResolver(profileSchema),
    defaultValues: {
      displayName: "",
      bio: "",
      avatar: "",
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (data: ProfileFormValues) => {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Gagal memperbarui profil');
      return res.json();
    },
    onSuccess: () => {
      console.log("Profile updated successfully");
      queryClient.invalidateQueries({ queryKey: ['users', 'me'] });
      navigate({ to: '/' });
    },
    onError: () => {
      alert("Gagal memperbarui profil. Silakan coba lagi.");
    },
  });

  const onSubmit = (data: ProfileFormValues) => {
    const finalData = { ...data, avatar: preview || data.avatar };
    updateProfileMutation.mutate(finalData);
  };

  const handleAvatarMockUpload = () => {
    const randomSeed = Math.floor(Math.random() * 1000);
    setPreview(`https://api.dicebear.com/7.x/avataaars/svg?seed=${randomSeed}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg border-border/60 shadow-none animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-4">
              <User className="size-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Lengkapi Profil Anda</CardTitle>
            <CardDescription>
              Bangun identitas intelektual Anda di Sekebon.
            </CardDescription>
          </CardHeader>

          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              {/* Avatar Upload */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative group cursor-pointer" onClick={handleAvatarMockUpload}>
                  <Avatar className="size-24 border-4 border-background ring-2 ring-border transition-all group-hover:ring-primary/50">
                    <AvatarImage src={preview || ""} />
                    <AvatarFallback className="text-2xl font-bold bg-secondary">
                      {form.watch("displayName")?.[0]?.toUpperCase() || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="text-white size-8" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Klik foto untuk mengganti (Simulasi)</p>
              </div>

              {/* Display Name */}
              <div className="space-y-2">
                <label
                  htmlFor="displayName"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Nama Tampilan
                </label>
                <Input
                  id="displayName"
                  placeholder="Contoh: Galileo Galilei"
                  {...form.register("displayName")}
                  className="bg-secondary/20"
                />
                {form.formState.errors.displayName && (
                  <p className="text-xs text-destructive">{form.formState.errors.displayName.message}</p>
                )}
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <label
                  htmlFor="bio"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Bio Singkat
                </label>
                <Textarea
                  id="bio"
                  placeholder="Ceritakan sedikit tentang minat intelektual Anda..."
                  {...form.register("bio")}
                  className="resize-none h-24 bg-secondary/20"
                />
                <div className="text-xs text-muted-foreground text-right w-full">
                  {form.watch("bio")?.length || 0}/160
                </div>
                {form.formState.errors.bio && (
                  <p className="text-xs text-destructive">{form.formState.errors.bio.message}</p>
                )}
              </div>

            </CardContent>

            <CardFooter className="flex justify-between border-t pt-6">
              <Button variant="ghost" type="button" onClick={() => navigate({ to: '/' })}>
                Lewati
              </Button>
              <Button type="submit" disabled={updateProfileMutation.isPending} className="gap-2">
                {updateProfileMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <>Simpan & Lanjutkan <ArrowRight className="size-4" /></>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </main>
    </div>
  );
}
