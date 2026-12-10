export type PatternKind =
  | 'girih'
  | 'hydro-wave'
  | 'hex-lattice'
  | 'compass-tangent'
  | 'riemann-tile'
  | 'arabesque-field'
  | 'isometric-diamond'
  | 'rosette';

export type VisualizerKind =
  | 'none'
  | 'limit'
  | 'derivative'
  | 'integral'
  | 'differential'
  | 'matrix';

export interface SlideTheme {
  id: string;
  name: string;
  bgFrom: string;
  bgVia: string;
  bgTo: string;
  glowPrimary: string;
  glowSecondary: string;
  patternStroke: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  surfaceBg: string;
}

export interface SlidePoint {
  code: string;
  title: string;
  detail: string;
}

export interface SlideFormula {
  label: string;
  expression: string;
  meaning: string;
}

export interface SlideData {
  index: number;
  id: string;
  navSection: 'kirish' | 'mavzular' | 'simulyator' | 'formulalar' | 'xulosa';
  chapter: string;
  title: string;
  subtitle: string;
  pattern: PatternKind;
  theme: SlideTheme;
  visualizer: VisualizerKind;
  leadText: string;
  points: SlidePoint[];
  formulas: SlideFormula[];
  hydroConnection: string;
}

export const SLIDES: SlideData[] = [
  {
    index: 0,
    id: 'kirish-qismi',
    navSection: 'kirish',
    chapter: '01 · Maxsus kirish qismi',
    title: 'Oliy Matematika va Gidroenergetika Asoslari',
    subtitle: 'Oliy matematika fanidan yaratgan prezintatsiyasi',
    pattern: 'girih',
    theme: {
      id: 'sapphire-gold',
      name: 'Moviy Yoqut va Oltin',
      bgFrom: '#081533',
      bgVia: '#0e2859',
      bgTo: '#09384a',
      glowPrimary: 'rgba(245, 158, 11, 0.22)',
      glowSecondary: 'rgba(14, 165, 233, 0.24)',
      patternStroke: 'rgba(251, 191, 36, 0.16)',
      accentText: 'text-amber-300',
      accentBg: 'bg-amber-400',
      accentBorder: 'border-amber-400/35',
      surfaceBg: 'bg-[#07132b]/70',
    },
    visualizer: 'none',
    leadText:
      'Ushbu taqdimot gidroenergetika muhandisligi jarayonlarini matematik modellashtirish, limitlar, hosila, integral, differensial tenglamalar hamda chiziqli algebraning amaliy mohiyatini yoritishga bag‘ishlangan.',
    points: [
      {
        code: '01',
        title: 'Yaratdi (Muallif)',
        detail: "Gidroenergetika yo'nalishi, 38-26 guruh talabasi — Ne'matov Islomjon",
      },
      {
        code: '02',
        title: 'Qabul qildi',
        detail: 'Usmonova Nodiraxon',
      },
      {
        code: '03',
        title: 'Fan va Mavzu',
        detail: "Oliy matematika fanidan yaratgan prezintatsiyasi · Nazariya va muhandislik tatbiqlari",
      },
    ],
    formulas: [
      {
        label: 'Asosiy tamoyil',
        expression: 'P = η · ρ · g · Q · H',
        meaning: 'Gidroelektr stansiya quvvati matematik bog‘lanishi',
      },
    ],
    hydroConnection:
      "Gidroenergetikada suv oqimi, bosim va turbina quvvatini aniq hisoblash oliy matematika apparatisiz amalga oshmaydi.",
  },
  {
    index: 1,
    id: 'fan-ahamiyati',
    navSection: 'mavzular',
    chapter: '02 · Fanning mazmuni',
    title: 'Oliy Matematikaning Muhandislikdagi O‘rni',
    subtitle: 'Tabiat qonunlaridan gidrotexnik inshootlar hisobigacha',
    pattern: 'rosette',
    theme: {
      id: 'emerald-jade',
      name: 'Zumrad va Dengiz Yalpizi',
      bgFrom: '#052925',
      bgVia: '#0b423c',
      bgTo: '#0f2c42',
      glowPrimary: 'rgba(52, 211, 153, 0.20)',
      glowSecondary: 'rgba(251, 191, 36, 0.16)',
      patternStroke: 'rgba(110, 231, 183, 0.15)',
      accentText: 'text-emerald-300',
      accentBg: 'bg-emerald-400',
      accentBorder: 'border-emerald-400/35',
      surfaceBg: 'bg-[#04211e]/75',
    },
    visualizer: 'none',
    leadText:
      "Oliy matematika — o‘zgaruvchan jarayonlar, uzluksiz harakatlar va ko‘p o‘lchovli tizimlarni tahlil qilish tili. Gidroenergetika yo‘nalishida har bir to‘g‘on, quvur va turbina matematik modellar asosida loyihalanadi.",
    points: [
      {
        code: 'I',
        title: 'Matematik analiz',
        detail: 'Limitlar, hosila va integrallar yordamida suv sarfi hamda bosim taqsimotini aniqlash.',
      },
      {
        code: 'II',
        title: 'Differensial tenglamalar',
        detail: 'Gidravlik zarba, suv sathi tebranishlari va generator dinamikasini modellashtirish.',
      },
      {
        code: 'III',
        title: 'Chiziqli algebra',
        detail: 'Murakkab gidrotexnik tarmoqlar va kuchlanish maydonlarini matritsalar orqali yechish.',
      },
    ],
    formulas: [
      {
        label: 'Uzluksizlik tenglamasi',
        expression: '∂ρ/∂t + ∇·(ρv) = 0',
        meaning: 'Suyuqlik massasining saqlanish qonuni',
      },
      {
        label: 'Gidrostatik bosim',
        expression: 'F = ∫₀ᴴ ρ·g·y·w(y) dy',
        meaning: 'To‘g‘on devoriga tushadigan umumiy kuch',
      },
    ],
    hydroConnection:
      "Zamonaviy GES larda suv ombori hajmini optimallashtirishdan tortib, turbina parraklari profilini chizishgacha barcha bosqichlar oliy matematika bilan boshqariladi.",
  },
  {
    index: 2,
    id: 'limitlar',
    navSection: 'simulyator',
    chapter: '03 · Matematik analiz asosi',
    title: 'Limitlar va Uzluksizlik Nazariyasi',
    subtitle: 'Funksiyaning cheksiz kichik yaqinlashuv xulq-atvori',
    pattern: 'hex-lattice',
    theme: {
      id: 'indigo-amethyst',
      name: 'Binafsha Ametist va Indigo',
      bgFrom: '#1a103d',
      bgVia: '#2c1963',
      bgTo: '#16244f',
      glowPrimary: 'rgba(167, 139, 250, 0.24)',
      glowSecondary: 'rgba(56, 189, 248, 0.18)',
      patternStroke: 'rgba(196, 181, 253, 0.15)',
      accentText: 'text-violet-300',
      accentBg: 'bg-violet-400',
      accentBorder: 'border-violet-400/35',
      surfaceBg: 'bg-[#130b2e]/75',
    },
    visualizer: 'limit',
    leadText:
      "Argument x berilgan a nuqtaga ixtiyoriy ravishda yaqinlashganda f(x) qiymati intiladigan L soni funksiyaning limiti deyiladi. Bu tushuncha hosila va integralning poydevoridir.",
    points: [
      {
        code: '01',
        title: 'Birinchi ajoyib limit',
        detail: 'lim(x→0) sin(kx)/x = k — tebranish va to‘lqin jarayonlarida keng qo‘llaniladi.',
      },
      {
        code: '02',
        title: 'ε-δ ta’rifi',
        detail: 'Har bir ε > 0 uchun shunday δ > 0 topiladiki, 0 < |x - a| < δ da |f(x) - L| < ε bo‘ladi.',
      },
    ],
    formulas: [
      {
        label: 'Ajoyib limit',
        expression: 'lim(x→0) sin(kx) / x = k',
        meaning: 'Garmonik to‘lqin yaqinlashuvi',
      },
      {
        label: 'Ikkinchi ajoyib limit',
        expression: 'lim(n→∞) (1 + 1/n)ⁿ = e ≈ 2.71828',
        meaning: 'Eksponensial o‘sish va so‘nish asosi',
      },
    ],
    hydroConnection:
      "Quvur kesimi juda kichik bo‘laklarga bo‘linganda tezlik gradiyentining chekli qiymatini topish limit orqali bajariladi.",
  },
  {
    index: 3,
    id: 'hosila',
    navSection: 'simulyator',
    chapter: '04 · Differensial hisob',
    title: 'Hosila: O‘zgarish Tezligi va Urinma',
    subtitle: 'Biror oniy lahzadagi o‘zgarish intensivligini o‘lchash',
    pattern: 'compass-tangent',
    theme: {
      id: 'crimson-amber',
      name: 'Yoqut Qizil va Qahrabo',
      bgFrom: '#380f20',
      bgVia: '#591832',
      bgTo: '#3d2210',
      glowPrimary: 'rgba(251, 113, 133, 0.22)',
      glowSecondary: 'rgba(245, 158, 11, 0.20)',
      patternStroke: 'rgba(253, 164, 175, 0.14)',
      accentText: 'text-rose-300',
      accentBg: 'bg-rose-400',
      accentBorder: 'border-rose-400/35',
      surfaceBg: 'bg-[#290a17]/75',
    },
    visualizer: 'derivative',
    leadText:
      "Funksiya orttirmasining argument orttirmasiga nisbatining Δx → 0 dagi limiti hosila deyiladi. Geometrik jihatdan f'(x₀) — egri chiziqqa o‘tkazilgan urinmaning burchak koeffitsiyentidir.",
    points: [
      {
        code: '01',
        title: 'Geometrik ma’nosi',
        detail: "Urinma to‘g‘ri chiziq qiyaligi tan(α) = f'(x₀) funksiya o‘sish yoki kamayishini ko‘rsatadi.",
      },
      {
        code: '02',
        title: 'Ekstremumlarni topish',
        detail: "f'(x) = 0 nuqtalarda turbina foydali ish koeffitsiyenti maksimumga erishadi.",
      },
    ],
    formulas: [
      {
        label: 'Hosila ta’rifi',
        expression: "f'(x) = lim(Δx→0) [f(x+Δx) - f(x)] / Δx",
        meaning: 'Oniy o‘zgarish tezligi',
      },
      {
        label: 'Urinma tenglamasi',
        expression: "y = f(x₀) + f'(x₀)·(x - x₀)",
        meaning: 'x₀ nuqtadagi chiziqli approksimatsiya',
      },
    ],
    hydroConnection:
      "Suv omboridagi hajm V(t) ning vaqt bo‘yicha hosilasi V'(t) = Q(t) — oniy suv sarfini (m³/s) beradi.",
  },
  {
    index: 4,
    id: 'integral',
    navSection: 'simulyator',
    chapter: '05 · Integral hisob',
    title: 'Aniq Integral va Yig‘indi Usuli',
    subtitle: 'Egri chiziqli trapetsiya yuzasi va umumiy hajmni hisoblash',
    pattern: 'hydro-wave',
    theme: {
      id: 'ocean-turquoise',
      name: 'Okean Moviysi va Feruza',
      bgFrom: '#07223d',
      bgVia: '#0b3c61',
      bgTo: '#09454f',
      glowPrimary: 'rgba(34, 211, 238, 0.22)',
      glowSecondary: 'rgba(59, 130, 246, 0.22)',
      patternStroke: 'rgba(103, 232, 249, 0.15)',
      accentText: 'text-cyan-300',
      accentBg: 'bg-cyan-400',
      accentBorder: 'border-cyan-400/35',
      surfaceBg: 'bg-[#051a2e]/75',
    },
    visualizer: 'integral',
    leadText:
      "Aniq integral — kichik bo‘laklar yig‘indisining chekli limiti bo‘lib, Nyuton-Leybnits formulasi orqali boshlang‘ich funksiya ayirmasi sifatida aniq hisoblanadi.",
    points: [
      {
        code: '01',
        title: 'Riman yig‘indisi',
        detail: 'Oraliq n ta to‘g‘ri to‘rtburchakka bo‘linganda n → ∞ da yig‘indi aniq yuzaga intiladi.',
      },
      {
        code: '02',
        title: 'Nyuton-Leybnits formulasi',
        detail: '∫ₐᵇ f(x)dx = F(b) - F(a) — differensial va integral hisobni bog‘lovchi bosh teorema.',
      },
    ],
    formulas: [
      {
        label: 'Aniq integral',
        expression: '∫ₐᵇ f(x) dx = lim(n→∞) Σ f(xᵢ)·Δx',
        meaning: 'Riman yig‘indisi limiti',
      },
      {
        label: 'Suv ombori hajmi',
        expression: 'V = ∫ₜ₁ᵗ² Q(t) dt',
        meaning: 'Vaqt oralig‘ida yig‘ilgan jami suv hajmi',
      },
    ],
    hydroConnection:
      "GES suv omboriga tushadigan kunlik suv oqimi egri chizig‘i ostidagi yuza — jami to‘plangan gidroenergiya zaxirasidir.",
  },
  {
    index: 5,
    id: 'differensial-tenglama',
    navSection: 'simulyator',
    chapter: '06 · Dinamik modellar',
    title: 'Differensial Tenglamalar va Oqim Maydoni',
    subtitle: 'Noma’lum funksiyaning o‘zi va hosilalarini bog‘lovchi tenglamalar',
    pattern: 'arabesque-field',
    theme: {
      id: 'forest-bronze',
      name: 'O‘rmon Yashili va Bronza',
      bgFrom: '#12291c',
      bgVia: '#1d402c',
      bgTo: '#2e2b14',
      glowPrimary: 'rgba(163, 230, 53, 0.18)',
      glowSecondary: 'rgba(245, 158, 11, 0.20)',
      patternStroke: 'rgba(190, 242, 100, 0.14)',
      accentText: 'text-lime-300',
      accentBg: 'bg-lime-400',
      accentBorder: 'border-lime-400/35',
      surfaceBg: 'bg-[#0d1f15]/75',
    },
    visualizer: 'differential',
    leadText:
      "Gidravlik tizimlarda suv sathi, bosim va turbina aylanish tezligi vaqt o‘tishi bilan o‘zgaradi. Bunday jarayonlar birinchi va ikkinchi tartibli differensial tenglamalar bilan tavsiflanadi.",
    points: [
      {
        code: '01',
        title: 'Yo‘nalishlar maydoni',
        detail: 'Har bir (t, H) nuqtadagi qisqa kesma yechim egri chizig‘ining yo‘nalishini ko‘rsatadi.',
      },
      {
        code: '02',
        title: 'Muvozanatga kelish',
        detail: 'k so‘nish koeffitsiyenti katta bo‘lgan sari suv sathi barqaror muvozanatga tezroq qaytadi.',
      },
    ],
    formulas: [
      {
        label: 'Chiziqli tenglama',
        expression: "dH/dt = -k · (H - H_muvozanat)",
        meaning: 'Gidravlik tenglashtirish rezervuaridagi sath',
      },
      {
        label: 'Umumiy yechim',
        expression: 'H(t) = H_muv + (H₀ - H_muv)·e^(-k·t)',
        meaning: 'Boshlang‘ich shart H(0) = H₀ bo‘yicha egri chiziq',
      },
    ],
    hydroConnection:
      "GES bosimli quvurlarida klapan yopilganda yuzaga keladigan gidravlik zarbani so‘ndirish minoralari shu tenglama asosida hisoblanadi.",
  },
  {
    index: 6,
    id: 'chiziqli-algebra',
    navSection: 'simulyator',
    chapter: '07 · Chiziqli algebra',
    title: 'Matritsalar, Determinant va Chiziqli Akslantirish',
    subtitle: 'Ko‘p o‘lchovli fazoda vektorlarni almashtirish geometriyasi',
    pattern: 'isometric-diamond',
    theme: {
      id: 'plum-copper',
      name: 'Olxo‘ri Binafshasi va Mis',
      bgFrom: '#291033',
      bgVia: '#461b54',
      bgTo: '#3d1c2e',
      glowPrimary: 'rgba(232, 121, 249, 0.20)',
      glowSecondary: 'rgba(251, 146, 60, 0.20)',
      patternStroke: 'rgba(240, 171, 252, 0.14)',
      accentText: 'text-fuchsia-300',
      accentBg: 'bg-fuchsia-400',
      accentBorder: 'border-fuchsia-400/35',
      surfaceBg: 'bg-[#1e0b26]/75',
    },
    visualizer: 'matrix',
    leadText:
      "2×2 matritsa tekislikdagi har bir vektorni cho‘zish, burish yoki siljitish orqali yangi holatga o‘tkazadi. Determinant esa birlik kvadrat yuzasining necha marta o‘zgarganini bildiradi.",
    points: [
      {
        code: '01',
        title: 'Bazis vektorlar roli',
        detail: 'Matritsaning ustunlari mos ravishda î = (1,0) va ĵ = (0,1) vektorlarining yangi koordinatalaridir.',
      },
      {
        code: '02',
        title: 'Determinant ma’nosi',
        detail: 'det(A) = a·d - b·c = 0 bo‘lsa, fazo to‘g‘ri chiziqqa siqiladi va teskari matritsa mavjud bo‘lmaydi.',
      },
    ],
    formulas: [
      {
        label: 'Determinant',
        expression: 'det(A) = a·d - b·c',
        meaning: 'Yuzaning masshtab koeffitsiyenti',
      },
      {
        label: 'Chiziqli tizim',
        expression: 'A · x = b  ⇒  x = A⁻¹ · b',
        meaning: 'Tarmoq tugunlari tenglamalar tizimi',
      },
    ],
    hydroConnection:
      "Elektr tarmoqlari va ko‘p tarmoqli suv taqsimlash quvurlaridagi bosim hamda tok kuchlarini hisoblash matritsa usulida yechiladi.",
  },
  {
    index: 7,
    id: 'xulosa-test',
    navSection: 'xulosa',
    chapter: '08 · Yakuniy qism va nazorat',
    title: 'Asosiy Formulalar Jadvali va Bilim Sinovi',
    subtitle: 'Xulosa, formulalar jamlanmasi va interaktiv savol-javob',
    pattern: 'riemann-tile',
    theme: {
      id: 'midnight-bronze',
      name: 'Tungi Lojuvard va Oltin',
      bgFrom: '#0a1529',
      bgVia: '#14284d',
      bgTo: '#261e12',
      glowPrimary: 'rgba(251, 191, 36, 0.22)',
      glowSecondary: 'rgba(56, 189, 248, 0.20)',
      patternStroke: 'rgba(253, 224, 71, 0.14)',
      accentText: 'text-amber-300',
      accentBg: 'bg-amber-400',
      accentBorder: 'border-amber-400/35',
      surfaceBg: 'bg-[#081021]/80',
    },
    visualizer: 'none',
    leadText:
      "Oliy matematika — nazariy go‘zallik va amaliy muhandislik kuchining uyg‘unligidir. Quyidagi asosiy formulalar va qisqa test orqali mavzularni mustahkamlash mumkin.",
    points: [
      {
        code: '01',
        title: 'Taqdimotni yaratdi',
        detail: "Gidroenergetika yo'nalishi, 38-26 guruh talabasi — Ne'matov Islomjon",
      },
      {
        code: '02',
        title: 'Qabul qildi',
        detail: 'Usmonova Nodiraxon',
      },
    ],
    formulas: [
      {
        label: '1. Birinchi ajoyib limit',
        expression: 'lim(x→0) sin(x)/x = 1',
        meaning: 'Analiz asosi',
      },
      {
        label: '2. Darajali hosila',
        expression: "(xⁿ)' = n · xⁿ⁻¹",
        meaning: 'Differensial hisob',
      },
      {
        label: '3. Nyuton-Leybnits',
        expression: '∫ₐᵇ f(x)dx = F(b) - F(a)',
        meaning: 'Aniq integral',
      },
      {
        label: '4. Eksponensial yechim',
        expression: "y' = ky ⇒ y = C·e^(kx)",
        meaning: 'Differensial tenglama',
      },
      {
        label: '5. 2×2 Determinant',
        expression: 'det(A) = ad - bc',
        meaning: 'Chiziqli algebra',
      },
    ],
    hydroConnection:
      "E'tiboringiz uchun katta rahmat! Oliy matematika bilimlari gidroenergetika sohasida barqaror va samarali yechimlar yaratishga xizmat qiladi.",
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "lim(x → 0) sin(5x) / x limitining qiymati nechaga teng?",
    options: ['1', '5', '0', '1/5'],
    correctIndex: 1,
    explanation: "Birinchi ajoyib limitga ko'ra lim(x→0) sin(kx)/x = k bo'ladi, demak javob 5.",
  },
  {
    id: 2,
    question: "Gidroenergetikada suv ombori hajmi V(t) ning vaqt bo'yicha hosilasi V'(t) nimani anglatadi?",
    options: [
      "Suvning zichligini",
      "To'g'on balandligini",
      "Oniy suv sarfini (m³/s)",
      "Suvning haroratini",
    ],
    correctIndex: 2,
    explanation: "Hajmning vaqt bo'yicha o'zgarish tezligi V'(t) = Q(t) oniy suv sarfini bildiradi.",
  },
  {
    id: 3,
    question: "∫₀² 3x² dx aniq integralining qiymatini toping:",
    options: ['6', '8', '12', '4'],
    correctIndex: 1,
    explanation: "Boshlang'ich funksiya F(x) = x³. Nyuton-Leybnits formulasiga ko'ra 2³ - 0³ = 8.",
  },
  {
    id: 4,
    question: "A = [[3, 1], [2, 4]] matritsaning determinanti det(A) nechaga teng?",
    options: ['10', '14', '12', '5'],
    correctIndex: 0,
    explanation: "det(A) = a·d - b·c = 3·4 - 1·2 = 12 - 2 = 10.",
  },
];
