// lib/i18n.ts
export const uiStrings = {
  en: { title: "Multilingual Chatbot", placeholder: "Type a message...", send: "Send", language: "Language" },
  hi: { title: "बहुभाषी चैटबॉट", placeholder: "संदेश लिखें...", send: "भेजें", language: "भाषा" },
  mr: { title: "बहुभाषिक चैटबॉट", placeholder: "संदेश लिहा...", send: "पाठवा", language: "भाषा" },
  ja: { title: "多言語チャットボット", placeholder: "メッセージを入力...", send: "送信", language: "言語" },
  es: { title: "Chatbot multilingüe", placeholder: "Escribe un mensaje...", send: "Enviar", language: "Idioma" },
  fr: { title: "Chatbot multilingue", placeholder: "Écrivez un message...", send: "Envoyer", language: "Langue" },
  de: { title: "Mehrsprachiger Chatbot", placeholder: "Nachricht eingeben...", send: "Senden", language: "Sprache" },
  zh: { title: "多语言聊天机器人", placeholder: "输入消息...", send: "发送", language: "语言" },
};
export type UiLang = keyof typeof uiStrings;
