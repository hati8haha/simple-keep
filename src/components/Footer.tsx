
export function Footer() {
    return (
        <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-auto">
            <div className="container mx-auto px-4 py-6 flex flex-col items-center justify-center space-y-2 text-center">
                <p className="text-xs text-muted-foreground font-handwriting">
                    © {new Date().getFullYear()} Simple Keep. A minimal note-taking app.
                </p>
            </div>
        </footer>
    );
}