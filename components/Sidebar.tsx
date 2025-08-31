"use client";
import { Dispatch, SetStateAction } from "react";

interface SidebarProps {
  open: boolean;
  toggle: () => void;
  activePage: "chat" | "voice" ;
  setActivePage: Dispatch<SetStateAction<"chat" | "voice" >>;
}

export default function Sidebar({ open, toggle, activePage, setActivePage }: SidebarProps) {
  return (
    <>
      {/* Hamburger button fixed top-left */}
      <button
        onClick={toggle}
        className="fixed top-6 left-6 z-50 w-10 h-10 rounded-md flex flex-col justify-center items-center gap-1 bg-transparent"
        aria-label="Toggle Sidebar"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-8 h-1 rounded bg-[#C4FF4D] transition-transform"
            style={{
              transform:
                open && i === 0
                  ? "rotate(45deg) translate(5px, 5px)"
                  : open && i === 1
                  ? "scale(0)"
                  : open && i === 2
                  ? "rotate(-45deg) translate(6px, -6px)"
                  : "none",
            }}
          />
        ))}
      </button>

      {/* Sidebar panel sliding in/out */}
      <nav
        className={`fixed top-0 left-0 h-full w-72 bg-black shadow-lg z-40 transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mt-20 flex flex-col gap-6 px-6">
          {[
            { id: "chat", label: "Chat" },
            { id: "voice", label: "Voice Translator" },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActivePage(id as any)}
              className={`text-lg py-2 px-4 rounded-lg text-left transition-colors
                ${
                  activePage === id
                    ? "bg-[#C4FF4D] text-black font-semibold"
                    : "text-[#C4FF4D] hover:bg-[#C4FF4D]/40 hover:text-black"
                }`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
