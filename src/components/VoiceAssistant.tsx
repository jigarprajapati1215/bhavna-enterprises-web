import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { waLink } from '../data/contact';

type Lang = 'en' | 'hi' | 'gu';

interface ChatMsg {
  role: 'user' | 'bot';
  text: string;
  link?: { label: string; to: string };
  whatsapp?: string;
}

const WELCOME_MESSAGE =
  'Welcome to Bhavna Enterprises! I am Bhavna Tool. Ask me anything about our 21 industrial rubber product categories, materials, sizing, custom orders, or quotations.';

const QUICK_PROMPTS = [
  'Suggest the right seal for my business',
  'Which material is best for oil & heat?',
  'How do I get a quick quote?',
  'Do you make custom parts?',
];

function hasAny(q: string, words: string[]) {
  return words.some((w) => q.includes(w));
}

function detectLanguage(text: string): Lang {
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gu';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';

  const q = text.toLowerCase();

  const guWords = [
    'kem cho', 'tame', 'tamari', 'mane', 'joie', 'joiae', 'shu', 'su ', 'chhe',
    'che', 'bhav', 'ketla', 'kya aavelu', 'banavo', 'banav', 'male', 'malse',
    'amne', 'amara', 'vishe', 'aapo', 'karo', 'kaho', 'samjavo',
  ];
  if (hasAny(q, guWords)) return 'gu';

  const hiWords = [
    'kya', 'hai', 'chahiye', 'mujhe', 'batao', 'bataiye', 'kaise', 'kahan',
    'kaha', 'kitna', 'kitne', 'milega', 'banate', 'karna', 'humare', 'aapke',
    'mera', 'meri', 'namaste', 'nahi', 'sahi', 'accha', 'samjha', 'kaunsa',
    'kaun', 'price kya', 'rate kya', 'bhav',
  ];
  if (hasAny(q, hiWords)) return 'hi';

  return 'en';
}

function findAnswer(rawQuery: string): Omit<ChatMsg, 'role'> {
  const q = rawQuery.toLowerCase().trim();
  const lang = detectLanguage(rawQuery);

  // 1. Greetings
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste|hlo|kem cho|ram ram)/.test(q)) {
    return {
      text:
        lang === 'gu'
          ? 'Namaste! Bhavna Enterprises ma tamaru swagat chhe. Tamare kai machine, oil, water ke chemical mate seal joie chhe te kaho — hu best solution suggest karish.'
          : lang === 'hi'
          ? 'Namaste! Bhavna Enterprises mein aapka swagat hai. Aapko kis machine, oil, water ya chemical ke liye seal chahiye batayein — main best option suggest karunga.'
          : 'Hello! Welcome to Bhavna Enterprises. Tell me what machine, fluid, or industry you work with—or ask for a specific product—and I will suggest the best sealing solution.',
    };
  }

  // 2. Suggestions / Recommendations / Business advice
  if (
    hasAny(q, [
      'suggest', 'suggetion', 'suggestion', 'recommend', 'advice', 'opinion',
      'best', 'perfect', 'which one', 'what should', 'help me choose', 'buy',
      'iteam', 'item', 'bussiness', 'business', 'industry', 'application',
      'kaunsa', 'kayu', 'saru', 'sahi', 'su vapray', 'सुझाव', 'सही', 'સૂચન', 'સારું',
    ])
  ) {
    if (hasAny(q, ['oil', 'diesel', 'petrol', 'fuel', 'hydraulic', 'grease', 'tel', 'तेल', 'ઓઇલ'])) {
      return {
        text:
          lang === 'gu'
            ? 'Oil, fuel ke hydraulic mate: 100°C sudhi Nitrile (NBR) best ane budget-friendly chhe. Jo vadhare heat (200°C sudhi) hoy to Viton (FKM) vapro.'
            : lang === 'hi'
            ? 'Oil, fuel ya hydraulic ke liye: 100°C tak Nitrile (NBR) sabse best aur economical hai. Agar high heat (200°C tak) ya synthetic oil ho, toh Viton (FKM) use karein.'
            : 'For oil, fuel, or hydraulic applications: Nitrile (NBR) is typically the most cost-effective choice up to 100°C. For high heat (up to 200°C) or synthetic oils, Viton (FKM) is generally recommended.',
        link: { label: 'Open Material Selector', to: '/tools?tab=material' },
        whatsapp: waLink(`Hello Bhavna Group, I need an oil/hydraulic seal recommendation: ${rawQuery}`),
      };
    }

    if (hasAny(q, ['water', 'steam', 'outdoor', 'acid', 'chemical', 'pani', 'पानी', 'પાણી', 'કેમિકલ'])) {
      return {
        text:
          lang === 'gu'
            ? 'Pani, steam ane outdoor weather mate EPDM best rahe chhe. Hard chemicals ke acid mate PTFE athva Viton (FKM) vadhare life aape chhe.'
            : lang === 'hi'
            ? 'Paani, steam aur outdoor weather ke liye EPDM best rehta hai. Hard chemicals ya acid ke liye PTFE ya Viton (FKM) zyada life deta hai.'
            : 'For water, steam, and outdoor weather resistance, EPDM is usually the best option. For harsh chemicals and solvents, PTFE or Viton (FKM) generally gives longer service life.',
        link: { label: 'Compare Materials', to: '/tools?tab=material' },
        whatsapp: waLink(`Hello Bhavna Group, I need help choosing a material for: ${rawQuery}`),
      };
    }

    return {
      text:
        lang === 'gu'
          ? 'Tamara business mate perfect item suggest karva 4 vaat joye: (1) Oil/Pani/Chemical su chhe, (2) Temperature ketlu chhe, (3) Pressure/Speed, ane (4) Exact Size (ID × OD × Thickness). Tamari industry janavo.'
          : lang === 'hi'
          ? 'Aapke business ke liye sahi product suggest karne ke liye 4 cheezein zaroori hain: (1) Fluid (oil, paani, chemical, air), (2) Temperature, (3) Pressure/Speed, aur (4) Size (ID × OD × Thickness). Apni industry batayein.'
          : 'To suggest the right part for your business, we check 4 things: (1) Media/fluid (oil, water, air, chemical, steam), (2) Operating temperature, (3) Pressure or speed, and (4) Exact size (ID × OD × Thickness). Share your industry and I will narrow it down.',
      link: { label: 'Use Material Selector', to: '/tools?tab=material' },
      whatsapp: waLink(`Hello Bhavna Group, I need a product suggestion for my business: ${rawQuery}`),
    };
  }

  // 3. Pricing / Quotation / MOQ / Delivery
  if (
    hasAny(q, [
      'price', 'rate', 'cost', 'quote', 'quotation', 'rfq', 'bulk', 'moq',
      'minimum', 'delivery', 'shipping', 'dispatch', 'bhav', 'kitna', 'ketla',
      'gst', 'कीमत', 'रेट', 'भाव', 'ભાવ', 'કિંમત',
    ])
  ) {
    return {
      text:
        lang === 'gu'
          ? 'Bhav product, size, material (NBR, Viton, EPDM, Silicone, PTFE) ane quantity par depend kare chhe. Size ane quantity WhatsApp karo — ame GST bill sathe fast quote aapiye chhie ane samagra Bharat ma dispatch kariye chhie.'
          : lang === 'hi'
          ? 'Price product, size, material (NBR, Viton, EPDM, Silicone, PTFE) aur quantity par depend karta hai. Size aur quantity WhatsApp karein — hum GST bill ke sath fast quotation aur pan-India dispatch dete hain.'
          : 'Pricing depends on product type, size, material grade, and order quantity. Share your size, material, and quantity on WhatsApp for a fast quote with GST billing and pan-India dispatch.',
      link: { label: 'Send RFQ / Contact', to: '/contact' },
      whatsapp: waLink('Hello Bhavna Group, I need a quotation. Here are my details:'),
    };
  }

  // 4. Size / Measurement help
  if (
    hasAny(q, ['measure', 'size', 'dimension', 'id', 'od', 'cs', 'thickness', 'mm', 'inch', 'maap', 'नाप', 'साइज', 'સાઈઝ', 'માપ'])
  ) {
    return {
      text:
        lang === 'gu'
          ? 'O Ring mate ID × CS (mm ma) ane Oil/Hydraulic Seal mate ID × OD × Width aapo. Jo caliper na hoy to scale sathe clear photo WhatsApp par mokli do, ame identify kari aapisu.'
          : lang === 'hi'
          ? 'O Ring ke liye ID × CS (mm mein) aur Oil/Hydraulic Seal ke liye ID × OD × Width dein. Agar caliper nahi hai toh scale ke sath photo WhatsApp par bhej dein, hum size nikal denge.'
          : 'For O Rings, share Inner Diameter (ID) × Cross-Section (CS) in mm. For Oil and Hydraulic Seals, share ID × OD × Width. Or send a photo next to a scale on WhatsApp and our team will identify it.',
      link: { label: 'Open Size Finder', to: '/tools' },
      whatsapp: waLink('Hello Bhavna Group, I need help identifying a seal size.'),
    };
  }

  // 5. Problem / Leakage troubleshooting
  if (hasAny(q, ['leak', 'leakage', 'damage', 'crack', 'melt', 'broken', 'wear', 'problem', 'issue', 'fail', 'लीक', 'લીક'])) {
    return {
      text:
        lang === 'gu'
          ? 'Seal jaldi leak thava na 3 mukhya kaaran: (1) Wrong material (heat ke chemical mate unsuitable), (2) Incorrect size fit, athva (3) High pressure/rough shaft. NBR ni jagya e Viton (FKM) ke PU vaprvathi life vadhe chhe.'
          : lang === 'hi'
          ? 'Seal jaldi leak hone ke 3 main kaaran: (1) Galat material (heat ya chemical ke hisab se), (2) Galat size fit, ya (3) High pressure/rough shaft. NBR se Viton (FKM) ya PU par shift karne se life badh jati hai.'
          : 'Common causes of early seal leakage: (1) Wrong rubber grade for the fluid or heat, (2) Slight size mismatch, or (3) High pressure/rough shaft surface. Upgrading from NBR to Viton (FKM) or PU often helps.',
      whatsapp: waLink(`Hello Bhavna Group, I am facing a leakage issue: ${rawQuery}`),
    };
  }

  // 6. Company / History
  if (
    hasAny(q, [
      'owner', 'founder', 'director', 'company', 'about', 'bhavna', 'since',
      '1970', '1995', 'history', 'polymer', 'trust', 'quality', 'कंपनी', 'मालिक', 'કંપની', 'માલિક',
    ])
  ) {
    return {
      text:
        lang === 'gu'
          ? 'Bhavna Group ni sharuat 1970 ma Dudheshwar, Ahmedabad thi thai hati (manufacturing unit: Bhavna Polymers, 1995). Ame 50+ varsho thi pure India ma industrial rubber seals supply karie chhie.'
          : lang === 'hi'
          ? 'Bhavna Group ki shuruat 1970 mein Dudheshwar, Ahmedabad se hui thi (manufacturing unit: Bhavna Polymers, 1995). Hum 50+ saalon se pure India mein industrial rubber seals supply kar rahe hain.'
          : 'Bhavna Group started in 1970 in Dudheshwar, Ahmedabad, with its manufacturing unit Bhavna Polymers (1995). We have over 50 years of experience supplying industrial rubber seals across India.',
      link: { label: 'View Our Customers', to: '/customers' },
      whatsapp: waLink('Hello Bhavna Group, I would like to connect with your sales/management team.'),
    };
  }

  // 7. Contact / Location
  if (
    hasAny(q, ['contact', 'phone', 'number', 'call', 'whatsapp', 'email', 'address', 'location', 'where', 'ahmedabad', 'पता', 'નંબર'])
  ) {
    return {
      text:
        lang === 'gu'
          ? 'Amari office Dudheshwar, Ahmedabad ma aaveli chhe. Tame seedha WhatsApp ke call kari shako chho: +91 8238560014.'
          : lang === 'hi'
          ? 'Humari office Dudheshwar, Ahmedabad mein hai. Aap seedha WhatsApp ya call kar sakte hain: +91 8238560014.'
          : 'Bhavna Enterprises is located in Dudheshwar, Ahmedabad, Gujarat. You can call or WhatsApp our sales desk directly at +91 8238560014.',
      whatsapp: waLink('Hello Bhavna Group, I would like to connect regarding industrial rubber products.'),
    };
  }

  // 8. Custom orders / Samples
  if (
    hasAny(q, ['custom', 'sample', 'drawing', 'photo', 'manufactur', 'mould', 'mold', 'banav', 'banva', 'banate', 'कस्टम', 'કસ્ટમ'])
  ) {
    return {
      text:
        lang === 'gu'
          ? 'Ha! Ame tamara sample, drawing ke clear photo pramane custom rubber parts banavie chhie — nana batch ma pan.'
          : lang === 'hi'
          ? 'Haan bilkul! Hum aapke sample, drawing ya clear photo ke hisab se custom rubber parts banate hain — chhote batches mein bhi.'
          : 'Yes, we manufacture custom moulded rubber components from your sample, technical drawing, or photograph—including low-volume batches.',
      link: { label: 'Send Photo Enquiry', to: '/contact' },
      whatsapp: waLink('Hello Bhavna Group, I need a custom rubber part manufactured.'),
    };
  }

  // 9. Match any of the 21 categories dynamically from src/data/categories.ts
  const matched = CATEGORIES.find((cat) => {
    const words = [cat.name, cat.short, cat.slug.replace(/-/g, ' ')].join(' ').toLowerCase();
    return (
      q.includes(cat.short.toLowerCase()) ||
      q.includes(cat.slug.replace(/-/g, ' ')) ||
      words.split(/\s+/).some((w) => w.length >= 4 && q.includes(w))
    );
  });

  if (matched) {
    const mats = matched.materials.map((m) => m.name).join(', ');
    return {
      text:
        lang === 'gu'
          ? `${matched.name}: ${matched.tagline}. Size range: ${matched.range}. Materials: ${mats}. Rate ane stock mate exact size WhatsApp karo.`
          : lang === 'hi'
          ? `${matched.name}: ${matched.tagline}. Size range: ${matched.range}. Materials: ${mats}. Rate aur stock ke liye exact size WhatsApp karein.`
          : `${matched.name} — ${matched.tagline}. Standard size range: ${matched.range}. Available materials: ${mats}.`,
      link: { label: `View ${matched.short}`, to: `/products/${matched.slug}` },
      whatsapp: waLink(`Hello Bhavna Group, I need a quotation for ${matched.name}.`),
    };
  }

  // 10. All products list
  if (hasAny(q, ['all product', 'list', 'catalogue', 'catalog', 'range', 'categories', 'kya milta', 'shu male'])) {
    return {
      text:
        lang === 'gu'
          ? 'Amari pase 21 product categories chhe: O Ring, Oil Seal, Hydraulic Seal, Diaphragm, Gasket, Rubber Sheet, Bush, Coupling, PTFE Parts, Bellows, Hose Pipe, Mechanical Seal ane Castor.'
          : lang === 'hi'
          ? 'Humare paas 21 product categories hain: O Ring, Oil Seal, Hydraulic Seal, Diaphragm, Gasket, Rubber Sheet, Bush, Coupling, PTFE Parts, Bellows, Hose Pipe, Mechanical Seal aur Castor.'
          : 'We supply 21 product categories including O Rings, Oil Seals, Hydraulic & Pneumatic Seals, Diaphragms, Gaskets, Rubber Sheets, Bushes, Couplings, PTFE Parts, Bellows, Hoses, Mechanical Seals, and Castors.',
      link: { label: 'Browse All 21 Categories', to: '/products' },
    };
  }

  // 11. Smart fallback
  return {
    text:
      lang === 'gu'
        ? 'Mane exact match nathi malyu. Tame koi product nu naam (jem ke O Ring, Oil Seal, Gasket), oil/heat problem, ke price vishe puchho — athva seedha WhatsApp par message karo.'
        : lang === 'hi'
        ? 'Mujhe exact match nahi mila. Aap kisi product ka naam (jaise O Ring, Oil Seal, Gasket), oil/heat problem, ya price ke baare mein poochiye — ya seedha WhatsApp par message karein.'
        : 'I want to give you an accurate answer rather than guess. Try sharing your product name (e.g., O Ring, Oil Seal, Gasket), fluid/temperature, or tap WhatsApp below to talk to our team.',
    link: { label: 'Explore Products', to: '/products' },
    whatsapp: waLink(`Hello Bhavna Group, I have a question: ${rawQuery}`),
  };
}

export default function VoiceAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: 'bot', text: WELCOME_MESSAGE },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const handleSend = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = findAnswer(clean);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'bot', ...reply },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-20 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <div
          className="mb-4 flex h-[485px] w-[330px] flex-col overflow-hidden rounded-3xl border border-white/40 bg-white/95 backdrop-blur-xl sm:w-[375px]"
          style={{
            boxShadow:
              '0 25px 60px -12px rgba(10, 25, 47, 0.45), 0 0 0 1px rgba(59, 130, 246, 0.18), inset 0 1px 0 rgba(255,255,255,0.7)',
          }}
        >
          {/* 3D Metallic Header */}
          <div className="relative flex items-center justify-between overflow-hidden bg-gradient-to-br from-[#0b1f3a] via-[#133362] to-[#1d4ed8] px-4 py-3.5 text-white shadow-md">
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-blue-400/25 blur-2xl" />
            <div className="relative flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-300 via-blue-500 to-indigo-700 text-white"
                style={{
                  boxShadow:
                    'inset 0 2px 4px rgba(255,255,255,0.55), inset 0 -3px 6px rgba(0,0,0,0.35), 0 6px 14px rgba(0,0,0,0.3)',
                }}
              >
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold tracking-wide leading-tight">Bhavna Tool</p>
                <p className="flex items-center gap-1.5 text-[10px] font-medium text-sky-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  Smart Industrial AI Assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Bhavna Tool"
              className="relative rounded-xl bg-white/10 p-1.5 backdrop-blur transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-slate-100/90 to-white p-3.5 text-sm">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                    m.role === 'user'
                      ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-[0_6px_14px_-4px_rgba(37,99,235,0.5)]'
                      : 'border border-slate-200/80 bg-white text-slate-800 shadow-[0_6px_16px_-6px_rgba(15,23,42,0.12),inset_0_1px_0_#fff]'
                  }`}
                >
                  <p>{m.text}</p>
                  {(m.link || m.whatsapp) && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.link && (
                        <Link
                          to={m.link.to}
                          onClick={() => setOpen(false)}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-navy shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-accent"
                        >
                          {m.link.label} →
                        </Link>
                      )}
                      {m.whatsapp && (
                        <a
                          href={m.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#128C7E] to-[#1aa393] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm transition hover:-translate-y-0.5"
                        >
                          <MessageCircle className="h-3 w-3" />
                          WhatsApp
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="rounded-full border border-blue-200/80 bg-white px-3 py-1.5 text-[11px] font-semibold text-navy shadow-[0_3px_10px_-3px_rgba(15,23,42,0.12)] transition hover:-translate-y-0.5 hover:border-accent hover:bg-blue-50 hover:text-accent"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* 3D Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200/80 bg-white/95 p-3 shadow-[0_-6px_16px_-10px_rgba(15,23,42,0.12)]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Bhavna Tool..."
              className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-xs text-navy shadow-inner focus:border-accent focus:bg-white focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(37,99,235,0.65)] transition hover:-translate-y-0.5 active:translate-y-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* 3D Floating "Bhavna Tool" Button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#0f2b52] via-[#173d74] to-[#2563eb] px-5 py-3.5 text-sm font-extrabold tracking-wide text-white transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
        style={{
          boxShadow:
            '0 14px 30px -6px rgba(23, 61, 116, 0.55), 0 0 0 1px rgba(255,255,255,0.22), inset 0 2px 3px rgba(255,255,255,0.35), inset 0 -3px 6px rgba(0,0,0,0.35)',
        }}
      >
        <span className="absolute -inset-0.5 -z-10 rounded-full bg-blue-500/30 opacity-75 blur-md transition group-hover:opacity-100" />
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-blue-600 text-white"
          style={{
            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.7), 0 2px 6px rgba(0,0,0,0.3)',
          }}
        >
          <Bot className="h-3.5 w-3.5" />
        </span>
        <span>Bhavna Tool</span>
      </button>
    </div>
  );
}