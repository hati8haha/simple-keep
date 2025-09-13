import { StickyNote } from "lucide-react";

export function Header() {
    return (
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 h-14 flex items-center">
                <div className="flex items-center gap-2">
                    <StickyNote className="h-6 w-6 text-foreground" />
                    <h1 className="text-2xl text-foreground translate-y-0.5 font-handwriting">Simple Keep</h1>
                </div>
            </div>
        </header>
    );
}