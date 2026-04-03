"use client";

export default function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-border/10">
      <div className="container flex flex-col items-center justify-center px-4 md:px-6 mx-auto">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">
          © {new Date().getFullYear()} Nishant Nayan • Built with intention
        </p>
      </div>
    </footer>
  );
}