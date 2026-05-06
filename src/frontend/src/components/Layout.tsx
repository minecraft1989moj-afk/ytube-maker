import { Toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  sidebarSlot?: ReactNode;
  onOpenSidebar?: () => void;
}

export function Layout({
  children,
  sidebarSlot,
  onOpenSidebar,
}: Omit<LayoutProps, "sidebarCollapsed">) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-30">
        <div className="flex items-center gap-3 px-4 h-14">
          {/* Mobile sidebar toggle */}
          {onOpenSidebar && (
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-8 w-8 shrink-0"
              onClick={onOpenSidebar}
              aria-label="Open history"
              data-ocid="header.sidebar_toggle"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                role="img"
                aria-label="Menu"
              >
                <title>Menu</title>
                <rect
                  y="3"
                  width="16"
                  height="1.5"
                  rx="0.75"
                  fill="currentColor"
                />
                <rect
                  y="7.25"
                  width="16"
                  height="1.5"
                  rx="0.75"
                  fill="currentColor"
                />
                <rect
                  y="11.5"
                  width="16"
                  height="1.5"
                  rx="0.75"
                  fill="currentColor"
                />
              </svg>
            </Button>
          )}

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-primary rounded-sm flex items-center justify-center shrink-0">
              <svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                fill="none"
                role="img"
                aria-label="TubeTitle"
              >
                <title>TubeTitle</title>
                <path
                  d="M13.5 1.5C13.5 0.7 12.9 0.1 12.1 0.1C10.4 0 7 0 7 0C7 0 3.6 0 1.9 0.1C1.1 0.1 0.5 0.7 0.5 1.5C0.4 2.3 0.4 5 0.4 5C0.4 5 0.4 7.7 0.5 8.5C0.5 9.3 1.1 9.9 1.9 9.9C3.6 10 7 10 7 10C7 10 10.4 10 12.1 9.9C12.9 9.9 13.5 9.3 13.5 8.5C13.6 7.7 13.6 5 13.6 5C13.6 5 13.6 2.3 13.5 1.5Z"
                  fill="white"
                />
                <path
                  d="M5.7 7.1L9.2 5L5.7 2.9V7.1Z"
                  style={{ fill: "oklch(var(--primary))" }}
                />
              </svg>
            </div>
            <div>
              <span className="font-display font-bold text-foreground text-sm leading-none">
                TubeTitle
              </span>
              <span className="block text-[10px] text-muted-foreground leading-none mt-0.5">
                AI Creator Tools
              </span>
            </div>
          </div>

          <div className="flex-1" />

          <a
            href="https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=tubetitle"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-muted-foreground hover:text-foreground transition-smooth hidden sm:block"
          >
            Built with caffeine.ai
          </a>
        </div>
      </header>

      {/* Body: sidebar + main */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar slot */}
        {sidebarSlot}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-background">{children}</main>
      </div>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border py-3 px-4 text-center">
        <p className="text-[11px] text-muted-foreground">
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-smooth"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      <Toast />
    </div>
  );
}
