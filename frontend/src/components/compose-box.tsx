import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Image, Smile, Calendar, BarChart3, Globe, X, HelpCircle, AlertCircle } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/post";

interface ComposeBoxProps {
    onSubmit: (content: string) => Promise<void>;
    placeholder?: string;
    quotedPost?: Post | null;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export function ComposeBox({
    onSubmit,
    placeholder = "Apa yang ingin Anda bagikan?",
    quotedPost,
    open: externalOpen,
    onOpenChange: externalOnOpenChange,
}: ComposeBoxProps) {
    const [content, setContent] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [internalOpen, setInternalOpen] = useState(false);
    const [postMode, setPostMode] = useState("post"); // 'post' val 'question'

    // Handle controlled vs uncontrolled open state
    const isOpen = externalOpen !== undefined ? externalOpen : internalOpen;
    const setIsOpen = (newOpen: boolean) => {
        if (externalOpen === undefined) {
            setInternalOpen(newOpen);
        }
        if (externalOnOpenChange) {
            externalOnOpenChange(newOpen);
        }
    };

    // Automatically switch to 'post' mode if quoting
    useEffect(() => {
        if (quotedPost) {
            setPostMode("post");
        }
    }, [quotedPost]);

    const handleSubmit = async () => {
        if (!content.trim() || isSubmitting) return;
        setIsSubmitting(true);
        try {
            await onSubmit(content);
            setContent("");
            setIsOpen(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {/* Trigger only visible if not controlled externally (or if explicitly desired, but standard usage is either/or) */}
            {externalOpen === undefined && (
                <div className="sekebon-card p-4 mb-2">
                    <div className="flex gap-3 items-center">
                        <Avatar className="size-12 border border-border/50">
                            <AvatarFallback className="bg-primary/10 text-primary font-semibold">U</AvatarFallback>
                        </Avatar>

                        <div
                            className="flex-1 rounded-3xl px-5 py-3 bg-muted/40 hover:bg-muted/60 cursor-text transition-colors text-muted-foreground/80 font-medium"
                            onClick={() => setIsOpen(true)}
                        >
                            {placeholder}
                        </div>
                    </div>

                    <div className="flex justify-between mt-3 px-2">
                        <Button variant="ghost" size="sm" className="flex-1 gap-2 text-muted-foreground font-normal hover:bg-secondary/50 rounded-lg" onClick={() => { setPostMode("post"); setIsOpen(true); }}>
                            <Image className="size-5 text-blue-500" />
                            <span>Foto</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="flex-1 gap-2 text-muted-foreground font-normal hover:bg-secondary/50 rounded-lg" onClick={() => { setPostMode("question"); setIsOpen(true); }}>
                            <HelpCircle className="size-5 text-orange-500" />
                            <span>Tanya</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="flex-1 gap-2 text-muted-foreground font-normal hover:bg-secondary/50 rounded-lg" onClick={() => { setPostMode("post"); setIsOpen(true); }}>
                            <BarChart3 className="size-5 text-red-500" />
                            <span>Polling</span>
                        </Button>
                    </div>
                </div>
            )}

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="sm:w-[600px] gap-0 p-0 overflow-hidden sm:rounded-lg border-border shadow-lg bg-card">
                    <Tabs value={postMode} onValueChange={setPostMode} className="w-full flex flex-col h-full">
                        {/* Header: Clean, Minimal */}
                        <DialogHeader className="px-6 py-4 flex flex-row items-center justify-between space-y-0">
                            <DialogTitle className="text-xl font-semibold text-foreground/90 hidden">Buat Posting</DialogTitle>
                            <TabsList className="bg-transparent p-0 h-auto gap-6">
                                <TabsTrigger
                                    value="post"
                                    className="rounded-none border-b-2 border-transparent px-1 pb-2 pt-0 font-semibold text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none bg-transparent hover:text-foreground transition-all"
                                >
                                    Buat Postingan
                                </TabsTrigger>
                                <TabsTrigger
                                    value="question"
                                    className="rounded-none border-b-2 border-transparent px-1 pb-2 pt-0 font-semibold text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none bg-transparent hover:text-foreground transition-all"
                                    disabled={!!quotedPost} // Disable Question mode if quoting
                                >
                                    Ajukan Pertanyaan
                                </TabsTrigger>
                            </TabsList>

                            <DialogClose className="text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full p-2 transition-colors -mr-2">
                                <X className="size-5" />
                            </DialogClose>
                        </DialogHeader>

                        <div className="px-6 space-y-4 flex-1 overflow-y-auto max-h-[60vh]">
                            <div className="flex items-center gap-3">
                                <Avatar className="size-10 border border-border">
                                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">U</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h4 className="font-semibold text-sm text-foreground">User Name</h4>
                                    <Button variant="ghost" size="sm" className="h-5 gap-1 rounded-full text-[11px] px-2 bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground mt-0.5">
                                        <Globe className="size-3" />
                                        Publik
                                    </Button>
                                </div>
                            </div>

                            <TabsContent value="question" className="mt-2 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="bg-blue-50/50 dark:bg-blue-900/10 rounded-lg p-4 text-sm">
                                    <h4 className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-medium mb-2">
                                        <AlertCircle className="size-4" />
                                        Tips bertanya yang baik
                                    </h4>
                                    <ul className="text-muted-foreground/80 dark:text-blue-200/70 space-y-1 list-disc pl-4 leading-relaxed">
                                        <li>Cek pertanyaan serupa.</li>
                                        <li>Singkat dan jelas.</li>
                                        <li>Perhatikan ejaan.</li>
                                        <li>Gunakan 5W1H.</li>
                                    </ul>
                                </div>

                                <Textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder='Mulai pertanyaan dengan "Apa", "Bagaimana", "Mengapa"...'
                                    className="min-h-[150px] border-none focus-visible:ring-0 resize-none text-2xl font-medium p-0 placeholder:text-muted-foreground/30 bg-transparent leading-relaxed"
                                    autoFocus
                                />
                            </TabsContent>

                            <TabsContent value="post" className="mt-2 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <Textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder={quotedPost ? "Tambahkan pemikiran Anda..." : placeholder}
                                    className="min-h-[120px] border-none focus-visible:ring-0 resize-none text-xl p-0 placeholder:text-muted-foreground/30 bg-transparent leading-relaxed"
                                    autoFocus
                                />

                                {quotedPost && (
                                    <div className="sekebon-card p-3 bg-muted/30 mt-2">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Avatar className="size-6">
                                                <AvatarImage src={quotedPost.author.avatar} />
                                                <AvatarFallback>{quotedPost.author.displayName[0]}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-semibold text-sm">{quotedPost.author.displayName}</span>
                                            <span className="text-xs text-muted-foreground">@{quotedPost.author.username}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground line-clamp-3">
                                            {quotedPost.content}
                                        </p>
                                    </div>
                                )}
                            </TabsContent>
                        </div>

                        {/* Footer: Clean, No Border */}
                        <div className="p-4 px-6 flex items-center justify-between">
                            {/* Left Actions (Media) */}
                            {postMode === 'post' ? (
                                <div className="flex gap-1 -ml-2">
                                    <Button variant="ghost" size="icon" className="size-10 rounded-full text-muted-foreground/70 hover:bg-secondary hover:text-foreground transition-colors">
                                        <Image className="size-5" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="size-10 rounded-full text-muted-foreground/70 hover:bg-secondary hover:text-foreground transition-colors">
                                        <Calendar className="size-5" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="size-10 rounded-full text-muted-foreground/70 hover:bg-secondary hover:text-foreground transition-colors">
                                        <BarChart3 className="size-5" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="size-10 rounded-full text-muted-foreground/70 hover:bg-secondary hover:text-foreground transition-colors">
                                        <Smile className="size-5" />
                                    </Button>
                                </div>
                            ) : <div />}

                            {/* Right Action (Post) */}
                            <div className="flex gap-3">
                                <Button
                                    onClick={handleSubmit}
                                    disabled={!content.trim() || isSubmitting}
                                    className={cn(
                                        "rounded-3xl px-6 font-semibold shadow-none transition-all h-9",
                                        postMode === 'question' ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-primary hover:bg-primary-hover text-primary-foreground"
                                    )}
                                >
                                    {isSubmitting ? "Memproses..." : postMode === 'question' ? "Ajukan" : "Posting"}
                                </Button>
                            </div>
                        </div>
                    </Tabs>
                </DialogContent>
            </Dialog>
        </>
    );
}
