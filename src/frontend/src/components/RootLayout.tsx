import { Layout } from "@/components/Layout";
import { Sidebar } from "@/components/Sidebar";
import { HistoryProvider, useHistoryContext } from "@/contexts/HistoryContext";
import { useIsMobile } from "@/hooks/use-mobile";
import type { HistoryEntry } from "@/types";
import { Outlet } from "@tanstack/react-router";
import { useState } from "react";

function RootLayoutInner() {
  const { history, removeEntry, clearHistory, selectedId, setSelectedId } =
    useHistoryContext();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const isMobile = useIsMobile();

  function handleSelect(entry: HistoryEntry) {
    setSelectedId(entry.id);
    if (isMobile) setMobileSidebarOpen(false);
  }

  return (
    <Layout
      sidebarSlot={
        <Sidebar
          history={history}
          selectedId={selectedId}
          onSelect={handleSelect}
          onRemove={removeEntry}
          onClear={clearHistory}
          collapsed={isMobile ? !mobileSidebarOpen : sidebarCollapsed}
          onToggle={() =>
            isMobile
              ? setMobileSidebarOpen(false)
              : setSidebarCollapsed((p) => !p)
          }
          isMobile={isMobile}
        />
      }
      onOpenSidebar={() => setMobileSidebarOpen(true)}
    >
      <Outlet />
    </Layout>
  );
}

export function RootLayout() {
  return (
    <HistoryProvider>
      <RootLayoutInner />
    </HistoryProvider>
  );
}
