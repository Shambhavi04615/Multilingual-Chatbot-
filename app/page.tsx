"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ChatFeature from "@/components/ChatFeature";
import { UiLang } from "@/lib/i18n";

export default function Home() {
  const [uiLang, setUiLang] = useState<UiLang>("en");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Track which feature page is active: "chat", "history", "voice", "uploader"
  const [activePage, setActivePage] = useState<"chat" | "voice" >("chat");

  return (
    <div className="min-h-screen flex bg-background text-foreground overflow-hidden">
      <Sidebar
        open={sidebarOpen}
        toggle={() => setSidebarOpen((v) => !v)}
        activePage={activePage}
        setActivePage={setActivePage}
      />
      {/* Main content area */}
      <div className="flex flex-col flex-1 items-center justify-start p-8 relative">
        {/* Page title centered and outside sidebar */}
        <h1 className="fixed top-6 left-1/2 -translate-x-1/2 text-3xl font-bold select-none pointer-events-none">
          Multilingual Chatbot
        </h1>
        {/* Chat feature area */}
        <ChatFeature
          uiLang={uiLang}
          setUiLang={setUiLang}
          activePage={activePage}
          sidebarOpen={sidebarOpen}
        />
      </div>
    </div>
  );
}
