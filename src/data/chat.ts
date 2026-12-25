/** Text and limits for the AI assistant. Shared by the chat window and the server (api/chat.ts). */
export type Lang = 'en' | 'hi' | 'gu';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type ChatError = 'busy' | 'unavailable' | 'refused' | 'cut';

/** One line of the server's reply stream (newline-separated JSON). */
export type ChatEvent = { text: string } | { error: ChatError };

export const MAX_QUESTION = 800;
export const MAX_ANSWER = 6000;
export const MAX_MESSAGES = 16;

export const LANGS: { key: Lang; label: string; name: string }[] = [
  { key: 'en', label: 'EN', name: 'English' },
  { key: 'hi', label: 'हिं', name: 'Hindi' },
  { key: 'gu', label: 'ગુ', name: 'Gujarati' },
];

export const CHAT_TEXT: Record<
  Lang,
  {
    greeting: string;
    questions: string[];
    placeholder: string;
    note: string;
    whatsapp: string;
    retry: string;
    errors: Record<ChatError, string>;
  }
> = {
  en: {
    greeting:
      'Hello! I am the Bhavna Group AI assistant. Ask me about any seal, gasket, material or size, in English, Hindi or Gujarati.',
    questions: [
      'Which O-ring is best for hot oil?',
      'I need a seal for a water pump',
      'Do you make custom sizes?',
      'Tell me about your company',
    ],
    placeholder: 'Type your question',
    note: 'AI can make mistakes. Please confirm size and price with our team.',
    whatsapp: 'Continue on WhatsApp',
    retry: 'Try again',
    errors: {
      busy: 'Too many questions just now. Please wait a minute, or message us on WhatsApp.',
      unavailable: 'The assistant is not available right now. Please message us on WhatsApp.',
      refused: 'I cannot help with that one. Please ask about our products, or message our team.',
      cut: 'That answer was too long to finish. Ask me to continue.',
    },
  },
  hi: {
    greeting:
      'नमस्ते! मैं भावना ग्रुप का AI सहायक हूँ। सील, गैस्केट, मटेरियल या साइज़ के बारे में हिंदी, अंग्रेज़ी या गुजराती में पूछिए।',
    questions: [
      'गर्म तेल के लिए कौन सी O-ring सही है?',
      'पानी के पंप के लिए सील चाहिए',
      'क्या आप कस्टम साइज़ बनाते हैं?',
      'अपनी कंपनी के बारे में बताइए',
    ],
    placeholder: 'अपना सवाल लिखें',
    note: 'AI से गलती हो सकती है। साइज़ और कीमत हमारी टीम से पक्की करें।',
    whatsapp: 'WhatsApp पर बात करें',
    retry: 'फिर से कोशिश करें',
    errors: {
      busy: 'अभी बहुत सारे सवाल आ गए हैं। एक मिनट रुकें या WhatsApp पर मैसेज करें।',
      unavailable: 'सहायक अभी उपलब्ध नहीं है। कृपया WhatsApp पर मैसेज करें।',
      refused: 'इसमें मैं मदद नहीं कर सकता। हमारे प्रोडक्ट के बारे में पूछें या टीम को मैसेज करें।',
      cut: 'जवाब लंबा था और पूरा नहीं हो पाया। आगे जानने के लिए "जारी रखें" लिखें।',
    },
  },
  gu: {
    greeting:
      'નમસ્તે! હું ભાવના ગ્રુપનો AI સહાયક છું. સીલ, ગાસ્કેટ, મટીરિયલ કે સાઇઝ વિશે ગુજરાતી, હિન્દી કે અંગ્રેજીમાં પૂછો.',
    questions: [
      'ગરમ તેલ માટે કઈ O-ring સારી?',
      'પાણીના પંપ માટે સીલ જોઈએ છે',
      'શું તમે કસ્ટમ સાઇઝ બનાવો છો?',
      'તમારી કંપની વિશે જણાવો',
    ],
    placeholder: 'તમારો સવાલ લખો',
    note: 'AI ભૂલ કરી શકે છે. સાઇઝ અને ભાવ અમારી ટીમ પાસે ચોક્કસ કરો.',
    whatsapp: 'WhatsApp પર વાત કરો',
    retry: 'ફરી પ્રયાસ કરો',
    errors: {
      busy: 'હમણાં ઘણા સવાલો આવ્યા છે. એક મિનિટ રાહ જુઓ અથવા WhatsApp પર મેસેજ કરો.',
      unavailable: 'સહાયક અત્યારે ઉપલબ્ધ નથી. કૃપા કરીને WhatsApp પર મેસેજ કરો.',
      refused: 'આમાં હું મદદ કરી શકતો નથી. અમારા પ્રોડક્ટ વિશે પૂછો અથવા ટીમને મેસેજ કરો.',
      cut: 'જવાબ લાંબો હતો અને પૂરો થઈ શક્યો નહીં. આગળ જાણવા "ચાલુ રાખો" લખો.',
    },
  },
};
