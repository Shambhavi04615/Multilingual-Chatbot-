// components/ChatFeature.tsx
import ChatWindow from "./ChatWindow";
import VoiceTranslator from "./VoiceTranslator";
import { UiLang } from "@/lib/i18n";

interface ChatFeatureProps {
  uiLang: UiLang;
  setUiLang: (lang: UiLang) => void;
  activePage: "chat" | "voice" ;
  sidebarOpen: boolean;
}

export default function ChatFeature({ uiLang, setUiLang, activePage, sidebarOpen }: ChatFeatureProps) {
  return (
    <div
      className={`flex-1 max-w-4xl w-full transition-all duration-300 ${sidebarOpen ? "ml-72" : "ml-0"} pt-28`}
      style={{ minHeight: "550px" }}
    >
      {activePage === "chat" && <ChatWindow uiLang={uiLang} setUiLang={setUiLang} reducedHeight />}
      {activePage === "voice" && <VoiceTranslator reducedHeight />}
    </div>
  );
}
