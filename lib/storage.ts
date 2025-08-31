// lib/storage.ts
import { Message } from "./types";

const STORAGE_KEY = "chat_messages";

// Save messages to localStorage
export function saveMessages(messages: Message[]) {
  if (typeof window === "undefined") return; // safety for SSR
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (err) {
    console.error("Error saving messages:", err);
  }
}

// Load messages from localStorage
export function loadMessages(): Message[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Message[]) : [];
  } catch (err) {
    console.error("Error loading messages:", err);
    return [];
  }
}

// Clear stored messages
export function clearMessages() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error("Error clearing messages:", err);
  }
}
