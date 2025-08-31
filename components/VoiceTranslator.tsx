"use client";

import React, { useState, useRef } from "react";

const VoiceTranslator: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [translation, setTranslation] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("Hindi");

  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // 🎤 Start or stop recording
  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        alert("Speech recognition not supported in this browser.");
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = "en-US"; // 👈 Default listening language
      recognition.interimResults = false;
      recognition.continuous = false;

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
      };

      recognition.start();
      recognitionRef.current = recognition;
      setIsRecording(true);
    }
  };

  // 🌍 Call backend API for translation
  const handleTranslate = async () => {
    if (!transcript) {
      alert("Please record something first!");
      return;
    }

    try {
      const res = await fetch("/api/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: transcript, targetLanguage }),
      });

      const data = await res.json();
      if (data.translation) {
        setTranslation(data.translation);
      } else {
        setTranslation("⚠️ Failed to translate.");
      }
    } catch (error) {
      console.error("Translation error:", error);
      setTranslation("⚠️ Translation failed.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-8 rounded-2xl shadow-2xl bg-white border border-gray-200">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
        🎤 Multilingual Voice Translator
      </h1>

      {/* Recording + Transcript */}
      <div className="mb-6">
        <button
          onClick={toggleRecording}
          className={`w-full py-4 text-lg rounded-2xl text-black font-semibold shadow-md transition ${
            isRecording 
            ? "bg-red-500 hover:bg-red-600" 
            : "bg-[#c4ff4d] hover:bg-[#a3d63d]"
          }`}
        >
          {isRecording ? "🛑 Stop Recording" : "🎙️ Start Recording"}
        </button>
        {transcript && (
          <div className="mt-4 p-4 border rounded-xl bg-gray-100 text-gray-800 text-lg">
            <strong>🗣 Transcript:</strong> {transcript}
          </div>
        )}
      </div>

      {/* Language Selection */}
      <div className="mb-6">
        <label className="block font-semibold mb-2 text-lg">🌍 Target Language:</label>
        <select
          className="w-full p-3 border rounded-xl text-lg bg-gray-50"
          value={targetLanguage}
          onChange={(e) => setTargetLanguage(e.target.value)}
        >
          <option>Hindi</option>
          <option>Chinese</option>
          <option>Spanish</option>
          <option>French</option>
          <option>German</option>
          <option>Arabic</option>
          <option>Japanese</option>
        </select>
      </div>

      {/* Translate Button */}
      <button
        onClick={handleTranslate}
        className="w-full py-4 rounded-2xl text-lg bg-[#c4ff4d] text-black font-semibold shadow-md hover:bg-[#a3d63d] transition">
        🌍 Translate
      </button>

      {/* Translation Result */}
      {translation && (
        <div className="mt-6 p-4 border rounded-xl bg-blue-50 text-gray-900 text-lg">
          <strong>✅ Translation:</strong> {translation}
        </div>
      )}
    </div>
  );
};

export default VoiceTranslator;
