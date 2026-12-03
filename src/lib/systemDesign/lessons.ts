import type { LocalizedText } from "@/lib/practice/types";

export interface DiagramNode {
  id: string;
  label: LocalizedText;
  x: number;
  y: number;
  kind: "client" | "lb" | "server" | "cache" | "db" | "queue";
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface SystemDesignLesson {
  id: string;
  order: number;
  title: LocalizedText;
  prerequisites: string[];
  whyItMatters: LocalizedText;
  relatedCaseStudyId: "url-shortener" | "chat-application" | "social-media-feed";
  builderPreset: "basic" | "cached" | "scaled";
  objectives: { uz: string[]; ru: string[]; en: string[] };
  sections: Array<{
    heading: LocalizedText;
    body: LocalizedText;
  }>;
  technicalExample: {
    title: LocalizedText;
    codeOrFormula: string;
    explanation: LocalizedText;
  };
  diagram: {
    title: LocalizedText;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  prosAndCons: {
    pros: { uz: string[]; ru: string[]; en: string[] };
    cons: { uz: string[]; ru: string[]; en: string[] };
  };
  realWorldUses: { uz: string[]; ru: string[]; en: string[] };
  quiz: QuizQuestion[];
}

export const SYSTEM_DESIGN_LESSONS: Record<string, SystemDesignLesson> = {
  "what-is-system-design": {
    id: "what-is-system-design",
    order: 1,
    title: {
      uz: "Tizim arxitekturasi (System Design) nima?",
      ru: "Что такое проектирование систем (System Design)?",
      en: "What Is System Design?",
    },
    prerequisites: [],
    whyItMatters: {
      uz: "Kod yozishdan oldin talablar, yuklama (QPS) va asosiy murosalarni to'g'ri qo'yish qimmat qayta yozishlardan saqlaydi.",
      ru: "Грамотная постановка требований, оценка QPS и компромиссов до написания кода защищает от дорогой переделки архитектуры.",
      en: "Clarifying requirements, traffic scale, and trade-offs before coding prevents costly rewrites as products grow.",
    },
    relatedCaseStudyId: "url-shortener",
    builderPreset: "cached",
    objectives: {
      uz: [
        "Funksional va nofunksional talablarni ajrata olish",
        "Arxitektura qarorlaridagi murosa (trade-off) tushunchasini anglash",
        "O'quv yuklama taxminlari (QPS va xotira) bilan ishlashni boshlash",
      ],
      ru: [
        "Различать функциональные и нефункциональные требования",
        "Понимать инженерные компромиссы (trade-offs) при выборе архитектуры",
        "Оценивать учебные предположения по нагрузке (QPS и объём данных)",
      ],
      en: [
        "Distinguish functional requirements from non-functional requirements",
        "Understand engineering trade-offs behind architecture decisions",
        "Reason about educational traffic and storage estimates (QPS and capacity)",
      ],
    },
    sections: [
      {
        heading: {
          uz: "Asosiy maqsad va komponentlar",
          ru: "Цель проектирования и ключевые компоненты",
          en: "Core Purpose and Building Blocks",
        },
        body: {
          uz: "Tizim arxitekturasi — bu dasturiy mahsulotni foydalanuvchilar talabiga mos, ishonchli va kengaytiriladigan tarzda qurish uchun komponentlar (mijoz, API server, ma'lumotlar bazasi, kesh, navbat) va ularning o'zaro aloqasini loyihalash jarayonidir. Har bir tanlov kechikish, xarajat va murakkablik o'rtasida muvozanatni talab qiladi.",
          ru: "Проектирование систем — это определение архитектуры программных компонентов (клиенты, API-серверы, базы данных, кэш, очереди сообщений) и их взаимодействия для надёжной и масштабируемой работы под нагрузкой. Каждый выбор представляет собой компромисс между задержкой, стоимостью и сложностью.",
          en: "System design is the process of defining components—clients, API servers, databases, caches, and message queues—and their interactions so software remains reliable and scalable under load. Every architectural decision trades off latency, cost, consistency, and operational complexity.",
        },
      },
      {
        heading: {
          uz: "Funksional va nofunksional talablar",
          ru: "Функциональные и нефункциональные требования",
          en: "Functional vs. Non-Functional Requirements",
        },
        body: {
          uz: "Funksional talablar tizim nima qilishini belgilaydi (masalan: havolani qisqartirish, xabar yuborish). Nofunksional talablar esa tizim qanday ishlashini belgilaydi: 99.9% mavjudlik (availability), p99 javob vaqti < 100 ms, ma'lumotlar yaxlitligi va gorizontal kengayish imkoniyati.",
          ru: "Функциональные требования описывают, что делает система (например, сокращает ссылку или доставляет сообщение). Нефункциональные требования задают свойства качества: доступность 99.9%, задержка p99 < 100 мс, сохранность данных и способность к масштабированию.",
          en: "Functional requirements specify what the system must do (e.g., shorten a URL or deliver a message). Non-functional requirements define quality attributes: 99.9% availability, p99 latency under 100 ms, durability, and horizontal scalability.",
        },
      },
    ],
    technicalExample: {
      title: {
        uz: "O'quv taxmini: QPS hisoblash",
        ru: "Учебная оценка: расчёт QPS",
        en: "Educational Estimate: Calculating QPS",
      },
      codeOrFormula: `DAU = 100,000 users (educational assumption)
Avg requests/user/day = 20
Total/day = 2,000,000 requests
Avg QPS = 2,000,000 / 86,400 ≈ 23 req/s
Peak QPS (3x) ≈ 70 req/s`,
      explanation: {
        uz: "O'rtacha QPS past ko'rinsa ham, eng yuqori (peak) yuklama odatda 3–5 barobar yuqori bo'ladi va kesh yoki yuklama taqsimlash zarurligini ko'rsatadi.",
        ru: "Даже при скромном среднем QPS пиковая нагрузка обычно в 3–5 раз выше, что определяет потребность в кэшировании и балансировке.",
        en: "Even when average QPS looks modest, peak traffic is typically 3–5x higher, guiding whether caching or load balancing is required.",
      },
    },
    diagram: {
      title: {
        uz: "Oddiy veb-tizimning yuqori darajadagi ko'rinishi",
        ru: "Высокоуровневая схема базовой веб-системы",
        en: "High-Level View of a Web System",
      },
      nodes: [
        { id: "c", label: { uz: "Mijoz", ru: "Клиент", en: "Client" }, x: 40, y: 80, kind: "client" },
        { id: "api", label: { uz: "API Server", ru: "API-сервер", en: "API Server" }, x: 220, y: 80, kind: "server" },
        { id: "cache", label: { uz: "Kesh", ru: "Кэш", en: "Cache" }, x: 410, y: 30, kind: "cache" },
        { id: "db", label: { uz: "Baza", ru: "БД", en: "Database" }, x: 410, y: 130, kind: "db" },
      ],
      edges: [
        { from: "c", to: "api", label: "HTTPS" },
        { from: "api", to: "cache", label: "Read" },
        { from: "api", to: "db", label: "SQL" },
      ],
    },
    prosAndCons: {
      pros: {
        uz: [
          "Muammolarni kod yozishdan oldin aniqlash imkoniyati",
          "Yuklama oshganda qayta yozish xarajatini kamaytiradi",
        ],
        ru: [
          "Выявление узких мест ещё до начала реализации",
          "Снижение стоимости переделок при росте нагрузки",
        ],
        en: [
          "Surfaces bottlenecks before implementation begins",
          "Reduces costly rewrites as traffic and data grow",
        ],
      },
      cons: {
        uz: [
          "Ortiqcha loyihalash (over-engineering) kichik jamoani sekinlashtirishi mumkin",
          "Taxminlar real o'lchovlarsiz noto'g'ri chiqishi ehtimoli bor",
        ],
        ru: [
          "Чрезмерное усложнение (over-engineering) замедляет разработку MVP",
          "Оценки без реальной телеметрии могут быть неточными",
        ],
        en: [
          "Over-engineering early can slow down a small team",
          "Back-of-the-envelope estimates must be validated with telemetry",
        ],
      },
    },
    realWorldUses: {
      uz: ["Veb-ilovalar va SaaS backendlar", "To'lov va buyurtma tizimlari", "Real vaqtli xabar almashish platformalari"],
      ru: ["Веб-приложения и SaaS-бэкенды", "Платёжные и биллинговые сервисы", "Системы обмена сообщениями"],
      en: ["Web applications and SaaS backends", "Order and payment processing", "Real-time messaging platforms"],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Quyidagilardan qaysi biri NOFUNKSIONAL talab hisoblanadi?",
          ru: "Что из перечисленного относится к НЕФУНКЦИОНАЛЬНЫМ требованиям?",
          en: "Which of the following is a NON-FUNCTIONAL requirement?",
        },
        options: [
          { uz: "Foydalanuvchi parolni tiklay olishi", ru: "Пользователь может сбросить пароль", en: "Users can reset their password" },
          { uz: "API javob vaqti p99 < 150 ms bo'lishi", ru: "Задержка API p99 < 150 мс", en: "API p99 latency under 150 ms" },
          { uz: "Yangi masala qo'shish shakli", ru: "Форма добавления новой задачи", en: "Form to submit a new problem" },
        ],
        correctIndex: 1,
        explanation: {
          uz: "p99 javob vaqti tizimning ishlash sifatini (performance) belgilaydi, shuning uchun u nofunksional talabdir.",
          ru: "Задержка p99 характеризует качество работы системы (производительность), поэтому это нефункциональное требование.",
          en: "p99 latency measures system performance quality rather than a user feature, making it non-functional.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Nima uchun kichik tizimni birdan 20 ta mikroservisga bo'lish tavsiya etilmaydi?",
          ru: "Почему не рекомендуется сразу дробить небольшой проект на 20 микросервисов?",
          en: "Why is splitting a small system into 20 microservices upfront usually discouraged?",
        },
        options: [
          { uz: "Tarmoq kechikishi va operatsion murakkablik keskin oshadi", ru: "Резко растут сетевые задержки и сложность эксплуатации", en: "Network overhead and operational complexity increase sharply" },
          { uz: "SQL ma'lumotlar bazalari mikroservislarda ishlamaydi", ru: "SQL-базы не работают с микросервисами", en: "SQL databases cannot work with microservices" },
          { uz: "HTTP protokoli bunday arxitekturani qo'llamaydi", ru: "HTTP не поддерживает такую архитектуру", en: "HTTP does not support multiple services" },
        ],
        correctIndex: 0,
        explanation: {
          uz: "Har bir servis alohida deploy, monitoring va tarmoq chaqiruvini talab qiladi; keraksiz murakkablik tezlikni pasaytiradi.",
          ru: "Каждый сервис требует отдельного деплоя, мониторинга и сетевых вызовов; лишняя сложность тормозит разработку.",
          en: "Each service adds deployment, monitoring, and network-call overhead without benefit at low scale.",
        },
      },
    ],
  },

  "client-server-architecture": {
    id: "client-server-architecture",
    order: 2,
    title: {
      uz: "Mijoz-Server (Client-Server) arxitekturasi",
      ru: "Архитектура Клиент–Сервер",
      en: "Client-Server Architecture",
    },
    prerequisites: ["what-is-system-design"],
    whyItMatters: {
      uz: "Xavfsizlik, avtorizatsiya va biznes mantiqni serverda ajratish ilovani bir nechta mijozlarda (web, mobil) xavfsiz ishlatish imkonini beradi.",
      ru: "Разделение ответственности и вынос авторизации на сервер позволяют безопасно обслуживать веб- и мобильных клиентов из единого API.",
      en: "Separating client presentation from stateless server logic keeps authorization secure and supports web and mobile clients from one API.",
    },
    relatedCaseStudyId: "chat-application",
    builderPreset: "basic",
    objectives: {
      uz: [
        "Mijoz va server mas'uliyatlarini ajratish",
        "So'rov–javob (request–response) siklini tushunish",
        "Holatsiz (stateless) API serverlarning ahamiyatini bilish",
      ],
      ru: [
        "Разделять зоны ответственности клиента и сервера",
        "Понимать жизненный цикл запроса и ответа (request–response)",
        "Понимать роль stateless-серверов в масштабировании",
      ],
      en: [
        "Separate responsibilities between client and server",
        "Trace the end-to-end HTTP request–response lifecycle",
        "Understand why stateless API servers simplify horizontal scaling",
      ],
    },
    sections: [
      {
        heading: {
          uz: "Mas'uliyatlar taqsimoti",
          ru: "Разделение ответственности",
          en: "Separation of Concerns",
        },
        body: {
          uz: "Mijoz (brauzer, mobil ilova yoki CLI) interfeysni ko'rsatadi va foydalanuvchi harakatlarini yuboradi. Server esa biznes mantiqni bajaradi, autentifikatsiyani tekshiradi va ma'lumotlar bazasi bilan ishlaydi. Xavfsizlik tekshiruvlari har doim serverda bo'lishi shart.",
          ru: "Клиент (браузер, мобильное приложение) отвечает за отображение интерфейса и отправку запросов. Сервер выполняет бизнес-логику, проверяет авторизацию и работает с БД. Критичные проверки безопасности всегда должны оставаться на сервере.",
          en: "The client (browser or mobile app) renders UI and initiates requests. The server enforces authorization, runs business logic, and coordinates persistence. Security checks must always live on the server because clients are untrusted.",
        },
      },
      {
        heading: {
          uz: "Holatsiz (Stateless) va Holatli (Stateful) serverlar",
          ru: "Stateless и Stateful серверы",
          en: "Stateless vs. Stateful Servers",
        },
        body: {
          uz: "Stateless server foydalanuvchi sessiyasini o'z operativ xotirasida saqlamaydi — sessiya tokeni (masalan JWT yoki cookie) har bir so'rov bilan keladi va umumiy baza/keshda tekshiriladi. Bu istalgan server nusxasini osongina qo'shish yoki o'chirish imkonini beradi.",
          ru: "Stateless-сервер не хранит состояние сессии в локальной памяти: токен или cookie передаются с каждым запросом и проверяются централизованно. Это позволяет легко добавлять и заменять серверы.",
          en: "A stateless server stores no session state in local RAM; credentials travel with every request and any shared state lives in a database or cache. Any server instance can therefore serve any request.",
        },
      },
    ],
    technicalExample: {
      title: {
        uz: "HTTP Request / Response namunasi",
        ru: "Пример HTTP-запроса и ответа",
        en: "HTTP Request / Response Flow",
      },
      codeOrFormula: `GET /api/problems/two-sum HTTP/1.1
Host: api.algouz.example
Authorization: Bearer <token>

HTTP/1.1 200 OK
Content-Type: application/json
{"slug": "two-sum", "difficulty": "easy"}`,
      explanation: {
        uz: "DNS domen nomini IP manzilga aylantiradi, TCP/TLS ulanish o'rnatiladi va server JSON javob qaytaradi.",
        ru: "DNS преобразует домен в IP-адрес, устанавливается TCP/TLS-соединение, и сервер возвращает JSON-ответ.",
        en: "DNS resolves the host to an IP, TCP/TLS establishes a secure channel, and the server returns a structured JSON response.",
      },
    },
    diagram: {
      title: {
        uz: "Mijoz, API Server va Ma'lumotlar bazasi",
        ru: "Клиент, API-сервер и база данных",
        en: "Client, API Server, and Database",
      },
      nodes: [
        { id: "browser", label: { uz: "Brauzer", ru: "Браузер", en: "Browser" }, x: 40, y: 80, kind: "client" },
        { id: "api", label: { uz: "Stateless API", ru: "Stateless API", en: "Stateless API" }, x: 230, y: 80, kind: "server" },
        { id: "db", label: { uz: "PostgreSQL", ru: "PostgreSQL", en: "PostgreSQL" }, x: 420, y: 80, kind: "db" },
      ],
      edges: [
        { from: "browser", to: "api", label: "HTTPS JSON" },
        { from: "api", to: "db", label: "Query" },
      ],
    },
    prosAndCons: {
      pros: {
        uz: ["Markazlashtirilgan ma'lumot va xavfsizlik nazorati", "Bir nechta mijoz (web, mobile) bitta API dan foydalanadi"],
        ru: ["Централизованное управление данными и безопасностью", "Единый API для веб и мобильных клиентов"],
        en: ["Centralized data integrity and security enforcement", "Single backend API can serve web, mobile, and CLI clients"],
      },
      cons: {
        uz: ["Server ishdan chiqsa barcha mijozlar ta'sirlanadi (SPOF)", "Tarmoq kechikishi mijoz tajribasiga ta'sir qiladi"],
        ru: ["Единая точка отказа при отсутствии реплик сервера", "Зависимость от качества сетевого соединения"],
        en: ["Single server instance is a single point of failure without redundancy", "Every remote action incurs network latency"],
      },
    },
    realWorldUses: {
      uz: ["Next.js + Supabase veb-ilovalari", "Mobil banking va yetkazib berish ilovalari"],
      ru: ["Веб-приложения на Next.js и Supabase", "Мобильные банки и сервисы доставки"],
      en: ["Next.js + Supabase web apps", "Mobile banking and delivery backends"],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Nima uchun avtorizatsiya tekshiruvini faqat frontendda qoldirib bo'lmaydi?",
          ru: "Почему нельзя выполнять проверки прав доступа только на клиенте?",
          en: "Why can authorization never rely solely on client-side checks?",
        },
        options: [
          { uz: "Foydalanuvchi mijoz kodini o'zgartirishi yoki to'g'ridan-to'g'ri API ga so'rov yuborishi mumkin", ru: "Пользователь может изменить код клиента или отправить запрос в API напрямую", en: "Users can modify client code or call API endpoints directly" },
          { uz: "Brauzerlar JSON ni o'qiy olmaydi", ru: "Браузеры не умеют читать JSON", en: "Browsers cannot parse JSON payloads" },
          { uz: "Serverlar faqat HTML qaytaradi", ru: "Серверы возвращают только HTML", en: "Servers only return HTML" },
        ],
        correctIndex: 0,
        explanation: {
          uz: "Mijoz muhiti foydalanuvchi nazoratida bo'lgani uchun barcha ruxsatlar serverda (masalan RLS yoki API middleware) tekshirilishi shart.",
          ru: "Клиентская среда контролируется пользователем, поэтому все права должны проверяться на сервере.",
          en: "Anything running on the user's device can be bypassed, so authorization must be enforced on the server.",
        },
      },
    ],
  },

  "latency-and-throughput": {
    id: "latency-and-throughput",
    order: 3,
    title: {
      uz: "Kechikish (Latency) va O'tkazuvchanlik (Throughput)",
      ru: "Задержка (Latency) и пропускная способность (Throughput)",
      en: "Latency and Throughput",
    },
    prerequisites: ["client-server-architecture"],
    whyItMatters: {
      uz: "p95/p99 kechikishni va o'tkazuvchanlikni o'lchash tizimdagi sekin tugunlarni (bottleneck) aniq topishga yordam beradi.",
      ru: "Отслеживание p95/p99 и пропускной способности помогает находить реальные узкие места до того, как пользователи столкнутся с тормозами.",
      en: "Tracking p95/p99 latency alongside throughput pinpoints real bottlenecks before users experience slowdowns.",
    },
    relatedCaseStudyId: "url-shortener",
    builderPreset: "cached",
    objectives: {
      uz: [
        "Latency va Throughput o'rtasidagi farqni tushunish",
        "O'rtacha qiymat o'rniga p95 va p99 persentillarni o'qish",
        "Little qonuni (L = λ × W) yordamida tizim bandligini baholash",
      ],
      ru: [
        "Различать задержку (latency) и пропускную способность (throughput)",
        "Понимать, почему важны перцентили p95 и p99, а не только среднее",
        "Применять закон Литтла (L = λ × W) для оценки параллелизма",
      ],
      en: [
        "Distinguish latency (time per request) from throughput (requests per second)",
        "Explain why p95 and p99 tail latencies matter more than averages",
        "Apply Little's Law (L = λ × W) to estimate concurrency",
      ],
    },
    sections: [
      {
        heading: {
          uz: "Ta'riflar va farqlar",
          ru: "Определения и ключевое отличие",
          en: "Definitions and Key Distinction",
        },
        body: {
          uz: "Latency — bitta so'rovning bajarilishiga ketgan vaqt (millisekundlarda). Throughput — birlik vaqt ichida tizim bajara oladigan so'rovlar soni (RPS/QPS). Tizimda yuqori throughput bo'lishi mumkin (masalan paketli qayta ishlashda), lekin alohida so'rov uchun latency yuqori bo'lib qolishi mumkin.",
          ru: "Latency — время обработки одного запроса (обычно в миллисекундах). Throughput — количество запросов в единицу времени (RPS/QPS). Система может иметь высокий throughput за счёт батчинга, но при этом высокую задержку.",
          en: "Latency is the duration to complete a single operation (ms). Throughput is the rate of completed operations per unit time (RPS/QPS). Optimizing one can degrade the other—for example, batching raises throughput while increasing individual latency.",
        },
      },
      {
        heading: {
          uz: "Nima uchun p99 (Tail Latency) muhim?",
          ru: "Почему важна хвостовая задержка (p99)?",
          en: "Why p99 Tail Latency Matters",
        },
        body: {
          uz: "Agar sahifa 10 ta ichki servisga murojaat qilsa va har birida 1% so'rov sekin (p99 = 800 ms) bo'lsa, foydalanuvchi sekin javob olish ehtimoli keskin oshadi. Shu bois muhandislar o'rtacha (mean) emas, p95/p99 ko'rsatkichlarini kuzatadi.",
          ru: "Если запрос пользователя вызывает 10 внутренних сервисов и у каждого 1% запросов тормозит (p99 = 800 мс), вероятность медленного ответа для пользователя резко возрастает. Поэтому отслеживают p95 и p99.",
          en: "If a single page load fans out to 10 backend calls and 1% of calls are slow (p99 = 800 ms), roughly 10% of page loads will hit at least one slow call. Averages hide this degradation.",
        },
      },
    ],
    technicalExample: {
      title: {
        uz: "Little qonuni: Kerakli parallel oqimlar soni",
        ru: "Закон Литтла: оценка параллельных запросов",
        en: "Little's Law: Concurrency Estimation",
      },
      codeOrFormula: `L = λ × W
λ (throughput) = 200 req/s
W (avg latency) = 0.05 s (50 ms)
L (avg in-flight requests) = 200 × 0.05 = 10 concurrent requests`,
      explanation: {
        uz: "Agar baza sekinlashib W = 0.5 s ga chiqsa, o'sha 200 req/s yuklamada parallel so'rovlar soni 100 taga yetadi va ulanishlar pulini (connection pool) to'ldirib qo'yishi mumkin.",
        ru: "Если БД замедлится до W = 0.5 с, при тех же 200 req/s число одновременных запросов вырастет до 100 и может исчерпать пул соединений.",
        en: "If database latency spikes to 0.5 s at the same 200 req/s, in-flight concurrency jumps to 100—potentially exhausting worker threads or DB connection pools.",
      },
    },
    diagram: {
      title: {
        uz: "So'rov yo'lidagi kechikish manbalari",
        ru: "Источники задержки на пути запроса",
        en: "Latency Breakdown Along Request Path",
      },
      nodes: [
        { id: "c", label: { uz: "Mijoz (15ms)", ru: "Клиент (15мс)", en: "Client (15ms)" }, x: 40, y: 80, kind: "client" },
        { id: "api", label: { uz: "API (10ms)", ru: "API (10мс)", en: "API (10ms)" }, x: 220, y: 80, kind: "server" },
        { id: "db", label: { uz: "Baza (25ms)", ru: "БД (25мс)", en: "DB (25ms)" }, x: 410, y: 80, kind: "db" },
      ],
      edges: [
        { from: "c", to: "api", label: "RTT" },
        { from: "api", to: "db", label: "Index scan" },
      ],
    },
    prosAndCons: {
      pros: {
        uz: ["p95/p99 metrikalari real foydalanuvchi tajribasini aniq ko'rsatadi", "Little qonuni sig'imni rejalashtirishga yordam beradi"],
        ru: ["Метрики p95/p99 точно отражают опыт реальных пользователей", "Закон Литтла помогает планировать ёмкость пулов"],
        en: ["p95/p99 metrics capture real tail slowdowns", "Little's Law predicts pool and thread saturation"],
      },
      cons: {
        uz: ["Keshlash kabi optimallashtirishlar stale (eskirgan) ma'lumot xavfini keltiradi", "Navbatlarda kutish vaqti yuklama 80% dan oshganda keskin ko'tariladi"],
        ru: ["Снижение задержки через кэш создаёт риск устаревших данных", "При загрузке >80% время ожидания в очередях растёт нелинейно"],
        en: ["Lowering latency with caches introduces staleness trade-offs", "Queueing delay grows non-linearly near saturation"],
      },
    },
    realWorldUses: {
      uz: ["API SLA/SLO monitoringi", "Ma'lumotlar bazasi connection pool sozlamalari"],
      ru: ["Мониторинг SLA/SLO для API", "Настройка пулов соединений с БД"],
      en: ["API SLA/SLO monitoring", "Database connection-pool sizing"],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Agar λ = 500 req/s va o'rtacha javob vaqti W = 0.02 s bo'lsa, tizimda o'rtacha nechta parallel so'rov bajarilmoqda?",
          ru: "Если λ = 500 req/s и среднее время ответа W = 0.02 с, сколько одновременных запросов в системе?",
          en: "If λ = 500 req/s and average latency W = 0.02 s, how many concurrent requests are in flight?",
        },
        options: [
          { uz: "10 ta so'rov", ru: "10 запросов", en: "10 concurrent requests" },
          { uz: "250 ta so'rov", ru: "250 запросов", en: "250 concurrent requests" },
          { uz: "25,000 ta so'rov", ru: "25 000 запросов", en: "25,000 concurrent requests" },
        ],
        correctIndex: 0,
        explanation: {
          uz: "Little qonuniga ko'ra L = 500 × 0.02 = 10 ta parallel so'rov.",
          ru: "По закону Литтла L = 500 × 0.02 = 10 одновременных запросов.",
          en: "By Little's Law, L = 500 × 0.02 = 10 concurrent requests.",
        },
      },
    ],
  },

  scalability: {
    id: "scalability",
    order: 4,
    title: {
      uz: "Kengayuvchanlik (Scalability)",
      ru: "Масштабируемость (Scalability)",
      en: "Scalability",
    },
    prerequisites: ["latency-and-throughput"],
    whyItMatters: {
      uz: "Foydalanuvchilar 10x–100x oshganda tizimni to'xtatmasdan gorizontal kengaytirish stateless arxitektura va keshlashga tayanadi.",
      ru: "Рост нагрузки в 10–100 раз без простоя возможен только при правильном сочетании stateless-сервисов и масштабирования хранилищ.",
      en: "Handling 10x–100x traffic growth without downtime depends on stateless horizontal scaling and careful database scaling.",
    },
    relatedCaseStudyId: "social-media-feed",
    builderPreset: "scaled",
    objectives: {
      uz: [
        "Vertikal (scale up) va gorizontal (scale out) kengayishni solishtirish",
        "Stateless ilova qatlamini qanday kengaytirishni tushunish",
        "Ma'lumotlar bazasini kengaytirishdagi cheklovlarni bilish",
      ],
      ru: [
        "Сравнивать вертикальное (scale up) и горизонтальное (scale out) масштабирование",
        "Понимать масштабирование stateless-уровня приложений",
        "Осознавать сложности масштабирования уровня баз данных",
      ],
      en: [
        "Compare vertical scaling (scale up) and horizontal scaling (scale out)",
        "Explain how statelessness enables horizontal scaling",
        "Recognize why stateful database scaling is harder than API scaling",
      ],
    },
    sections: [
      {
        heading: {
          uz: "Vertikal vs Gorizontal kengayish",
          ru: "Вертикальное и горизонтальное масштабирование",
          en: "Vertical vs. Horizontal Scaling",
        },
        body: {
          uz: "Vertikal kengayish — bitta serverga ko'proq CPU va RAM qo'shish. U sodda, lekin apparat chegarasiga ega va yagona nosozlik nuqtasi (SPOF) bo'lib qoladi. Gorizontal kengayish — bir nechta server nusxalarini qo'shib, yuklamani taqsimlash. Bu yuqori mavjudlik va cheksizroq o'sish imkonini beradi.",
          ru: "Вертикальное масштабирование — увеличение CPU и RAM одного сервера. Это просто, но упирается в пределы железа и оставляет единую точку отказа. Горизонтальное — добавление новых серверов за балансировщиком нагрузки.",
          en: "Vertical scaling upgrades CPU/RAM on one machine—simple, but hits hardware limits and remains a single point of failure. Horizontal scaling adds more server nodes behind a load balancer for fault tolerance and higher capacity.",
        },
      },
    ],
    technicalExample: {
      title: {
        uz: "O'quv taqqoslovi: 1 ta katta server vs 4 ta kichik server",
        ru: "Учебное сравнение: 1 мощный сервер vs 4 средних",
        en: "Educational Comparison: 1 Large Node vs. 4 Nodes",
      },
      codeOrFormula: `Vertical: 1 x (32 vCPU, 128 GB) -> 0 redundancy on hardware crash
Horizontal: 4 x (8 vCPU, 32 GB) + Load Balancer
-> If 1 node fails, 75% capacity remains online`,
      explanation: {
        uz: "Gorizontal yondashuvda bitta tugun ishdan chiqsa ham tizim ishlashda davom etadi.",
        ru: "При горизонтальном подходе отказ одного узла не останавливает весь сервис.",
        en: "With horizontal scaling, losing a single node leaves the remaining instances serving traffic.",
      },
    },
    diagram: {
      title: {
        uz: "Gorizontal kengaytirilgan ilova qatlami",
        ru: "Горизонтально масштабируемый слой API",
        en: "Horizontally Scaled API Tier",
      },
      nodes: [
        { id: "c", label: { uz: "Mijozlar", ru: "Клиенты", en: "Clients" }, x: 30, y: 80, kind: "client" },
        { id: "lb", label: { uz: "Load Balancer", ru: "Балансировщик", en: "Load Balancer" }, x: 180, y: 80, kind: "lb" },
        { id: "s1", label: { uz: "API #1", ru: "API #1", en: "API #1" }, x: 340, y: 30, kind: "server" },
        { id: "s2", label: { uz: "API #2", ru: "API #2", en: "API #2" }, x: 340, y: 130, kind: "server" },
      ],
      edges: [
        { from: "c", to: "lb" },
        { from: "lb", to: "s1" },
        { from: "lb", to: "s2" },
      ],
    },
    prosAndCons: {
      pros: {
        uz: ["Gorizontal kengayish nosozlikka chidamlilik beradi", "Yuklamaga qarab avtomatik kengaytirish (auto-scaling) mumkin"],
        ru: ["Отказоустойчивость при выходе из строя отдельных узлов", "Возможность авто-масштабирования под пики"],
        en: ["Eliminates single points of failure at the compute tier", "Supports elastic auto-scaling with demand"],
      },
      cons: {
        uz: ["Taqsimlangan kesh, sessiya va baza sinxronizatsiyasi murakkablashadi", "Tarmoq va yuklama taqsimlash qo'shimcha kechikish qo'shadi"],
        ru: ["Усложняется работа с распределённым кэшем и БД", "Балансировка добавляет дополнительный сетевой шаг"],
        en: ["Requires externalizing session state and shared caches", "Adds load-balancing hops and operational complexity"],
      },
    },
    realWorldUses: {
      uz: ["Bulutli konteyner klasterlari (Kubernetes / ECS)", "Stateless REST va GraphQL API servislar"],
      ru: ["Облачные кластеры контейнеров", "Stateless REST/GraphQL-сервисы"],
      en: ["Cloud container fleets", "Stateless REST and GraphQL backends"],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Gorizontal kengayishda nima uchun sessiyalarni server xotirasida (RAM) saqlamaslik kerak?",
          ru: "Почему при горизонтальном масштабировании сессии не хранят в локальной RAM сервера?",
          en: "Why should user sessions not be stored only in local server RAM when scaling horizontally?",
        },
        options: [
          { uz: "Keyingi so'rov boshqa serverga tushishi va foydalanuvchi tizimdan chiqib ketishi mumkin", ru: "Следующий запрос может попасть на другой сервер, и сессия не будет найдена", en: "The next request may route to a different server that lacks that local state" },
          { uz: "RAM faqat rasmlar uchun ishlatiladi", ru: "RAM используется только для изображений", en: "RAM can only store static images" },
          { uz: "HTTP cookie lar RAM da ishlamaydi", ru: "HTTP cookie не работают с RAM", en: "HTTP cookies cannot be validated by servers" },
        ],
        correctIndex: 0,
        explanation: {
          uz: "Load balancer so'rovlarni turli serverlarga yuborgani uchun sessiya yoki token hamma serverlar o'qiy oladigan tarzda (JWT yoki Redis) saqlanishi kerak.",
          ru: "Балансировщик распределяет запросы между серверами, поэтому состояние должно быть общим или самодостаточным (JWT/Redis).",
          en: "Load balancers distribute requests across instances, so session verification must be shared (DB/Redis) or self-contained (signed JWT).",
        },
      },
    ],
  },

  "load-balancing": {
    id: "load-balancing",
    order: 5,
    title: {
      uz: "Yuklama taqsimlash (Load Balancing)",
      ru: "Балансировка нагрузки (Load Balancing)",
      en: "Load Balancing",
    },
    prerequisites: ["scalability"],
    whyItMatters: {
      uz: "Bir nechta server orasida trafikni aqlli taqsimlash va nosoz tugunni avtomatik chetlatish 99.9%+ mavjudlikni ta'minlaydi.",
      ru: "Умное распределение трафика и health checks автоматически выводят сбойные серверы из пула, обеспечивая высокую доступность.",
      en: "Distributing traffic across healthy instances with automated health checks is essential for 99.9%+ availability.",
    },
    relatedCaseStudyId: "social-media-feed",
    builderPreset: "scaled",
    objectives: {
      uz: [
        "Load Balancer vazifasi va sog'liq tekshiruvlarini (health checks) tushunish",
        "Round Robin, Least Connections va Consistent Hashing usullarini farqlash",
        "L4 (transport) va L7 (application) yuklama taqsimlashni ajratish",
      ],
      ru: [
        "Понимать роль балансировщика и проверок состояния (health checks)",
        "Сравнивать Round Robin, Least Connections и Consistent Hashing",
        "Различать балансировку уровня L4 и L7",
      ],
      en: [
        "Explain how load balancers distribute traffic and use health checks",
        "Compare Round Robin, Least Connections, and Consistent Hashing",
        "Distinguish L4 (transport) from L7 (application) load balancing",
      ],
    },
    sections: [
      {
        heading: {
          uz: "Asosiy algoritmlar",
          ru: "Алгоритмы распределения",
          en: "Distribution Algorithms",
        },
        body: {
          uz: "Round Robin so'rovlarni navbatma-navbat yuboradi (bir xil quvvatli stateless serverlar uchun ideal). Least Connections eng kam faol ulanishga ega serverni tanlaydi (har xil davomiylikdagi so'rovlar uchun qulay). Consistent Hashing esa kalit bo'yicha bir xil tugunga yo'naltiradi (kesh va shardlar uchun muhim).",
          ru: "Round Robin распределяет запросы по кругу (хорошо для однородных stateless-серверов). Least Connections выбирает сервер с минимумом активных соединений. Consistent Hashing направляет одинаковые ключи на один узел (полезно для кэша).",
          en: "Round Robin cycles evenly across healthy nodes (best for uniform stateless servers). Least Connections picks the node with fewest active connections (better when request durations vary). Consistent Hashing maps keys consistently to nodes to maximize cache locality.",
        },
      },
      {
        heading: {
          uz: "L4 vs L7 Load Balancing",
          ru: "Балансировка L4 против L7",
          en: "L4 vs. L7 Load Balancing",
        },
        body: {
          uz: "L4 (TCP/UDP) paketlarni IP va port asosida juda tez yo'naltiradi. L7 (HTTP/HTTPS) esa URL yo'li (`/api` vs `/static`), header va cookie larni o'qib aqlli marshrutlash va TLS tugatish (termination) imkonini beradi.",
          ru: "L4 работает на уровне TCP/UDP по IP и порту с минимальной задержкой. L7 анализирует HTTP-путь (`/api` vs `/static`), заголовки и cookie, а также может завершать TLS.",
          en: "L4 load balancers route at the TCP/UDP level using IP and port for maximum speed. L7 load balancers inspect HTTP paths, headers, and cookies, enabling smart routing and TLS termination.",
        },
      },
    ],
    technicalExample: {
      title: {
        uz: "L7 URL yo'nalishi bo'yicha marshrutlash",
        ru: "Маршрутизация по пути на уровне L7",
        en: "L7 Path-Based Routing Example",
      },
      codeOrFormula: `GET /api/practice/*  -> API Server Pool (Port 8080)
GET /static/*        -> Object Storage / CDN
Health check: GET /healthz every 5s (200 OK required)`,
      explanation: {
        uz: "Agar server `/healthz` tekshiruvidan o'tmasa, load balancer unga yangi trafik yuborishni avtomatik to'xtatadi.",
        ru: "Если сервер не отвечает на `/healthz`, балансировщик автоматически исключает его из ротации.",
        en: "If a backend node fails `/healthz`, the load balancer removes it from rotation until it recovers.",
      },
    },
    diagram: {
      title: {
        uz: "L7 Load Balancer va Sog'liq tekshiruvi",
        ru: "L7-балансировщик и Health Checks",
        en: "L7 Load Balancer with Health Checks",
      },
      nodes: [
        { id: "c", label: { uz: "Mijoz", ru: "Клиент", en: "Client" }, x: 30, y: 80, kind: "client" },
        { id: "lb", label: { uz: "L7 LB", ru: "L7 LB", en: "L7 LB" }, x: 185, y: 80, kind: "lb" },
        { id: "s1", label: { uz: "Server A (OK)", ru: "Сервер A (OK)", en: "Server A (OK)" }, x: 365, y: 30, kind: "server" },
        { id: "s2", label: { uz: "Server B (OK)", ru: "Сервер B (OK)", en: "Server B (OK)" }, x: 365, y: 130, kind: "server" },
      ],
      edges: [
        { from: "c", to: "lb", label: "HTTPS" },
        { from: "lb", to: "s1", label: "50%" },
        { from: "lb", to: "s2", label: "50%" },
      ],
    },
    prosAndCons: {
      pros: {
        uz: ["Yuqori mavjudlik va nol-uzilishli (zero-downtime) deploy", "TLS tugatish va SSL sertifikatlarni markazlashgan boshqarish"],
        ru: ["Высокая доступность и деплой без простоя", "Централизованное завершение TLS"],
        en: ["Enables zero-downtime deployments and automatic failover", "Centralizes TLS termination and HTTP routing"],
      },
      cons: {
        uz: ["Load balancer ning o'zi ham juft (active-passive/active) bo'lmasa SPOF bo'lishi mumkin", "L7 tahlil qo'shimcha CPU talab qiladi"],
        ru: ["Сам балансировщик требует резервирования", "Разбор L7 потребляет больше CPU, чем L4"],
        en: ["The load balancer itself requires redundancy to avoid a SPOF", "L7 inspection adds slightly more CPU overhead than L4"],
      },
    },
    realWorldUses: {
      uz: ["NGINX, Envoy, AWS ALB / Cloudflare", "Yuqori yuklamali API gateway lar"],
      ru: ["NGINX, Envoy, AWS ALB / Cloudflare", "Высоконагруженные API-шлюзы"],
      en: ["NGINX, Envoy, AWS ALB, and Cloudflare", "High-traffic API gateways"],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "So'rovlarning bajarilish vaqti keskin farq qiladigan (ba'zilari 5 ms, ba'zilari 2 s) serverlar uchun qaysi algoritm qulayroq?",
          ru: "Какой алгоритм лучше подходит, если время обработки запросов сильно варьируется (от 5 мс до 2 с)?",
          en: "Which algorithm works better when request durations vary widely (from 5 ms to 2 s)?",
        },
        options: [
          { uz: "Least Connections", ru: "Least Connections", en: "Least Connections" },
          { uz: "Oddiy Round Robin", ru: "Обычный Round Robin", en: "Strict Round Robin" },
          { uz: "Tasodifiy (Random)", ru: "Случайный выбор", en: "Random selection" },
        ],
        correctIndex: 0,
        explanation: {
          uz: "Least Connections sekin so'rovlar yig'ilib qolgan serverga yangi ulanish bermaydi va bo'shroq serverni tanlaydi.",
          ru: "Least Connections учитывает текущую занятость и направляет новые запросы на менее загруженные узлы.",
          en: "Least Connections avoids piling new requests onto nodes already busy with long-running connections.",
        },
      },
    ],
  },
};
