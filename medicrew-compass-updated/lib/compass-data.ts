export type SlideType = "cover" | "quick-context" | "question" | "final";

export type Slide = {
  id: string;
  type: SlideType;
  visual:
    | "cover"
    | "map"
    | "identity"
    | "offerings"
    | "customers"
    | "trust"
    | "doctors"
    | "stock"
    | "operations"
    | "content"
    | "discovery"
    | "alternatives"
    | "faridabad"
    | "possibilities"
    | "final";
  visualSide?: "left" | "right";
  heading?: string;
  subheading?: string;
  body?: string;
  labelText?: string;
  question?: string;
  helper?: string;
  placeholder?: string;
  answerKey?: string;
};

export const slides: Slide[] = [
  {
    id: "cover",
    type: "cover",
    visual: "cover",
    visualSide: "left",
    heading: "Medicrew Compass",
    subheading:
      "A short reflection on what Medicrew is today—and what possibilities may be worth exploring next.",
    body: `Hi Kishan and Swati,

This is a small guided reflection created to understand Medicrew before preparing a detailed independent exploration report.

The purpose is not to judge your business or tell you what you must do. It is to understand your story, customers, doctors, digital presence, day-to-day realities and Faridabad plans, and then explore practical possibilities that may be relevant at Medicrew’s current stage.

No sales, profit, margin, expense, investment or other private financial figures are requested. Because of that, the later report will not claim financial feasibility for any idea.

Please do not share patient names, phone numbers, prescriptions or identifiable medical information.

Short answers are completely fine. You may also leave anything blank if you would prefer not to answer.`
  },
  {
    id: "quick-context",
    type: "quick-context",
    visual: "map",
    visualSide: "right"
  },
  {
    id: "identity",
    type: "question",
    visual: "identity",
    visualSide: "left",
    labelText: "01 — Identity",
    question: "What do you want Medicrew to be known for?",
    helper:
      "Do you see Medicrew mainly as a trusted homeopathy medicine store, a doctor-led clinic, a combination of both, or eventually a small multi-location brand? Please also mention how Medicrew began, what Kishan and Swati each currently handle, and whether the Bathinda family business or clinic is still connected in any way.",
    placeholder:
      "Medicrew began because… Today, we would ideally like people to know us for…",
    answerKey: "identity"
  },
  {
    id: "offerings",
    type: "question",
    visual: "offerings",
    visualSide: "right",
    labelText: "02 — What customers can access",
    question: "What can a customer currently get from Medicrew?",
    helper:
      "Please mention medicines and important brands or categories, doctor consultations, wellness products, phone or WhatsApp ordering, delivery, follow-ups, repeat medicine fulfilment or any other service. Also mention anything customers often ask for that you currently do not provide.",
    placeholder: "Currently customers can come to Medicrew for…",
    answerKey: "offerings"
  },
  {
    id: "customers",
    type: "question",
    visual: "customers",
    visualSide: "left",
    labelText: "03 — Customers",
    question: "Who are your main customers, and what usually brings them to Medicrew?",
    helper:
      "Broadly describe the customers and their common needs. Are they mainly local walk-ins, repeat medicine buyers, doctor patients, referrals, people looking for specific medicines, or customers discovering you online? No individual patient details are needed.",
    placeholder: "Our most common customers are…",
    answerKey: "customers"
  },
  {
    id: "trust",
    type: "question",
    visual: "trust",
    visualSide: "right",
    labelText: "04 — Trust and missed opportunities",
    question: "What makes customers trust Medicrew, and where do you feel customers are lost?",
    helper:
      "What positive feedback do you commonly receive? What doubts, complaints or hesitations do customers have? When do people leave without buying or not return? Also, without sharing figures, do visits, repeat customers or consultations broadly feel growing, stable or inconsistent?",
    placeholder: "Customers seem to trust us because… We may lose customers when…",
    answerKey: "trust"
  },
  {
    id: "doctors",
    type: "question",
    visual: "doctors",
    visualSide: "left",
    labelText: "05 — Doctors and consultations",
    question: "Which doctors are connected with Medicrew, and how does the consultation model work?",
    helper:
      "Please clarify which doctors physically consult through Medicrew, which are connected remotely, through collaborations, content or Bathinda, how appointments work, whether consultation patients usually purchase medicines or return for follow-ups, and whether any doctor is planned for Faridabad.",
    placeholder: "The doctors currently connected with Medicrew are…",
    answerKey: "doctors"
  },
  {
    id: "medicines",
    type: "question",
    visual: "stock",
    visualSide: "right",
    labelText: "06 — Medicines and availability",
    question: "How do sourcing and medicine availability currently work?",
    helper:
      "Mention important brands or medicine categories, how you decide what to stock, commonly requested but unavailable items, how quickly missing medicines can usually be arranged, stockouts, expiry or slow-moving issues, key suppliers and whether Bathinda still helps with sourcing or product knowledge.",
    placeholder: "We generally stock… A common availability challenge is…",
    answerKey: "medicines"
  },
  {
    id: "operations",
    type: "question",
    visual: "operations",
    visualSide: "left",
    labelText: "07 — Behind the counter",
    question: "How is Medicrew managed day to day, and what work becomes difficult?",
    helper:
      "Please mention team roles and who handles counter sales, doctor coordination, purchasing, stock, calls or WhatsApp enquiries, billing, delivery and follow-up. Mention any software/registers used, what customer or stock information is recorded, three repetitive or easily missed tasks, and what may become harder once Faridabad is added.",
    placeholder: "On a normal day, the business runs like this…",
    answerKey: "operations"
  },
  {
    id: "content",
    type: "question",
    visual: "content",
    visualSide: "right",
    labelText: "08 — Instagram and YouTube",
    question:
      "What is Medicrew’s existing Instagram and YouTube content intended to achieve, and is it helping?",
    helper:
      "Who decides, creates and medically approves the content? Is the purpose awareness, patient trust, consultation bookings, store visits, medicine orders or doctor visibility? Do customers mention the content? Are enquiries tracked in any basic way? Which topics appear to get response?",
    placeholder: "Our content is mainly intended to…",
    answerKey: "content"
  },
  {
    id: "discovery",
    type: "question",
    visual: "discovery",
    visualSide: "left",
    labelText: "09 — Finding Medicrew",
    question: "How do customers discover Medicrew locally and online?",
    helper:
      "Mention areas customers commonly come from and which channels matter: storefront visibility, word of mouth, doctors, nearby residents, Google Maps/reviews, Justdial, WhatsApp, Instagram, YouTube, delivery or local advertising. Can customers clearly understand online whether Medicrew is a store, clinic or both, and easily contact you? Also mention any customer-attraction, marketing, delivery, follow-up or digital effort you have already tried, and whether it seemed useful, ineffective or too difficult to continue.",
    placeholder: "Most customers currently find us through…",
    answerKey: "discovery"
  },
  {
    id: "alternatives",
    type: "question",
    visual: "alternatives",
    visualSide: "right",
    labelText: "10 — Alternatives",
    question: "Who are the real alternatives or competitors customers may choose?",
    helper:
      "Please mention nearby homeopathy stores, doctor-led clinics, online medicine sellers or other realistic alternatives you know. What do they appear to do better? Where do you believe Medicrew is genuinely stronger? Mention any Faridabad alternatives you already know.",
    placeholder: "Customers may alternatively choose…",
    answerKey: "alternatives"
  },
  {
    id: "faridabad",
    type: "question",
    visual: "faridabad",
    visualSide: "left",
    labelText: "11 — Faridabad",
    question: "What is already decided, and what is still open, for the Faridabad presence?",
    helper:
      "Why was Faridabad selected? Is any Faridabad address already appearing online connected to the new branch or only a collaboration? Will it be a store, clinic or both? Will it use the same doctors, products, branding and online setup? What excites you and what non-financial concerns do you have?",
    placeholder: "Faridabad was selected because…",
    answerKey: "faridabad"
  },
  {
    id: "possibilities",
    type: "question",
    visual: "possibilities",
    visualSide: "right",
    labelText: "12 — Directions worth exploring",
    question:
      "What would you genuinely like the final report to explore that is realistic for you right now?",
    helper:
      "Examples may include local visibility, Google reviews, WhatsApp ordering, repeat medicine reminders, delivery, doctor follow-ups, better content, stock or expiry tracking, simple AI tools, partnerships or Faridabad launch ideas. Please also mention ideas that would not be useful or realistic, and any limits the report should respect—such as available time, current staff capability, comfort with technology, willingness to personally follow up with customers, or preference for only very low-effort experiments.",
    placeholder: "We would genuinely like clarity on…",
    answerKey: "possibilities"
  },
  {
    id: "final",
    type: "final",
    visual: "final",
    visualSide: "left",
    heading: "One final optional note",
    body:
      "Because Medicrew works in a healthcare-related space, this small clarification helps ensure that the final report handles trust and compliance carefully. No documents are required."
  }
];

export const TOTAL_SLIDES = slides.length;

export const QUESTION_SLIDES = slides.filter((slide) => slide.type === "question");

export const QUICK_CONTEXT_FIELDS = [
  { key: "respondent", label: "Who is responding?" },
  { key: "businessName", label: "Official business name" },
  { key: "kalkajiAddress", label: "Kalkaji address or Google Maps link" },
  { key: "faridabadAddress", label: "Faridabad locality or address, if finalised" },
  { key: "faridabadStatus", label: "Faridabad status" },
  {
    key: "officialLinks",
    label: "Other official links you recognise"
  },
  {
    key: "onlineAccuracy",
    label: "Are the addresses, timings, doctors and services currently shown online accurate?"
  },
  { key: "onlineAccuracyNote", label: "Optional explanation" }
] as const;
