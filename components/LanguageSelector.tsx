// components/LanguageSelector.tsx
"use client";
interface LanguageSelectorProps {
  value: string;
  onChange: (lang: string) => void;
}
export default function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <select
      className="border rounded-2xl px-2 py-2 text-sm focus:outline-none bg-[#c4ff4d]"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="en">English</option>
      <option value="hi">हिंदी</option>
      <option value="mr">मराठी</option>
      <option value="ja">日本語</option>
      <option value="es">Español</option>
      <option value="fr">Français</option>
      <option value="de">Deutsch</option>
      <option value="zh">中文</option>
    </select>
  );
}
