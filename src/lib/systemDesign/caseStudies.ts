import type { LocalizedText } from "@/lib/practice/types";
import type { DiagramEdge, DiagramNode, QuizQuestion } from "@/lib/systemDesign/lessons";

export interface SystemDesignCaseStudy {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  functionalReqs: { uz: string[]; ru: string[]; en: string[] };
  nonFunctionalReqs: { uz: string[]; ru: string[]; en: string[] };
  scaleAssumptions: {
    note: LocalizedText;
    metrics: string[];
  };
  diagram: {
    title: LocalizedText;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  databaseChoices: LocalizedText;
  bottlenecksAndTradeoffs: LocalizedText;
  improvements: { uz: string[]; ru: string[]; en: string[] };
  decisionQuestions: QuizQuestion[];
}

export const SYSTEM_DESIGN_CASE_STUDIES: Record<string, SystemDesignCaseStudy> = {
  "url-shortener": {
    id: "url-shortener",
    title: {
      uz: "URL qisqartiruvchi tizim (URL Shortener)",
      ru: "Сервис сокращения ссылок (URL Shortener)",
      en: "Design a URL Shortener",
    },
    summary: {
      uz: "Uzun havolalarni qisqa kodga aylantirish va millionlab yo'naltirish (redirect) so'rovlariga past kechikish bilan xizmat ko'rsatish.",
      ru: "Преобразование длинных URL в короткие коды и обработка массовых перенаправлений с минимальной задержкой.",
      en: "Convert long URLs into compact short codes and serve high-volume redirects with low latency.",
    },
    functionalReqs: {
      uz: [
        "Uzun URL uchun noyob qisqa kod (masalan `algouz.uz/x8K2p`) yaratish",
        "Qisqa havolaga kirilganda asl URL ga yo'naltirish (HTTP 301/302)",
        "Ixtiyoriy amal qilish muddati (TTL) va bosishlar hisoblagichi",
      ],
      ru: [
        "Генерация короткого уникального кода (например `algouz.uz/x8K2p`)",
        "Перенаправление на исходный URL (HTTP 301/302)",
        "Поддержка срока действия (TTL) и базовой аналитики переходов",
      ],
      en: [
        "Generate a unique short code for a given long URL (e.g., `algouz.uz/x8K2p`)",
        "Redirect short URLs to the original target (HTTP 301/302)",
        "Optional link expiration (TTL) and basic click counting",
      ],
    },
    nonFunctionalReqs: {
      uz: [
        "O'qish (redirect) operatsiyalari yozishga nisbatan 100:1 nisbatda ko'p (read-heavy)",
        "Yo'naltirish kechikishi p99 < 20 ms",
        "Qisqa kodlar takrorlanmasligi va tizim 99.9% mavjud bo'lishi",
      ],
      ru: [
        "Преобладание чтения над записью (примерно 100:1, read-heavy)",
        "Задержка перенаправления p99 < 20 мс",
        "Уникальность коротких кодов и доступность 99.9%",
      ],
      en: [
        "Heavily read-skewed workload (~100:1 read-to-write ratio)",
        "Redirect p99 latency under 20 ms",
        "Collision-free short codes and 99.9% availability",
      ],
    },
    scaleAssumptions: {
      note: {
        uz: "O'quv taxmini (haqiqiy ishlab chiqarish statistikasi emas):",
        ru: "Учебные предположения (не реальная статистика):",
        en: "Educational assumptions (not live production metrics):",
      },
      metrics: [
        "10M new URLs/month ≈ 4 writes/s avg",
        "100:1 read/write => ~400 redirects/s avg, ~1,200 req/s peak",
        "500 bytes/record => ~5 GB/month raw storage",
      ],
    },
    diagram: {
      title: {
        uz: "URL Shortener arxitekturasi",
        ru: "Архитектура URL Shortener",
        en: "URL Shortener Architecture",
      },
      nodes: [
        { id: "c", label: { uz: "Mijoz", ru: "Клиент", en: "Client" }, x: 16, y: 80, kind: "client" },
        { id: "lb", label: { uz: "Load Balancer", ru: "Балансировщик", en: "Load Balancer" }, x: 152, y: 80, kind: "lb" },
        { id: "api", label: { uz: "API Server", ru: "API-сервер", en: "API Server" }, x: 288, y: 80, kind: "server" },
        { id: "cache", label: { uz: "Redis Kesh", ru: "Redis Кэш", en: "Redis Cache" }, x: 486, y: 26, kind: "cache" },
        { id: "db", label: { uz: "SQL / KV Baza", ru: "SQL / KV БД", en: "SQL / KV DB" }, x: 486, y: 134, kind: "db" },
      ],
      edges: [
        { from: "c", to: "lb" },
        { from: "lb", to: "api" },
        { from: "api", to: "cache", label: "Hot keys" },
        { from: "api", to: "db", label: "Miss / Write" },
      ],
    },
    databaseChoices: {
      uz: "`short_code` birlamchi/noyob indeksli PostgreSQL yoki Key-Value baza (DynamoDB). 7 belgili Base62 kod (`62^7 ≈ 3.5 trillion`) yetarli bo'ladi; ID generator yoki oldindan ajratilgan token diapazonlari to'qnashuvsiz yozish imkonini beradi.",
      ru: "PostgreSQL с уникальным индексом по `short_code` или Key-Value хранилище. 7 символов Base62 дают ~3.5 трлн комбинаций; счётчики или диапазоны ID исключают коллизии.",
      en: "PostgreSQL with a unique index on `short_code` or a Key-Value store. A 7-character Base62 code yields ~3.5 trillion keys; monotonic IDs or pre-allocated ranges avoid hash collisions.",
    },
    bottlenecksAndTradeoffs: {
      uz: "Mashhur havolalar bazaga kuchli o'qish bosimi beradi — Redis kesh (LRU) buni hal qiladi. HTTP 301 brauzerda keshlanadi (tezroq, lekin bosishlar analitikasini kamaytiradi), HTTP 302 esa har safar serverga keladi.",
      ru: "Популярные ссылки создают горячие ключи в БД — решается через Redis. HTTP 301 кэшируется браузером (быстрее, но скрывает аналитику кликов), HTTP 302 всегда идёт на сервер.",
      en: "Hot links overload the DB—solved via Redis LRU caching. HTTP 301 lets browsers cache redirects (fewer server hits, less accurate click analytics), whereas HTTP 302 hits the server every time.",
    },
    improvements: {
      uz: ["Analitika yozuvlarini Message Queue (Kafka/SQS) orqali asinxron qayta ishlash", "Muddati o'tgan havolalarni fon jarayonida tozalash"],
      ru: ["Асинхронная запись аналитики кликов через очередь сообщений", "Фоновая очистка истёкших ссылок"],
      en: ["Push click-analytics events asynchronously to a message queue", "Run background TTL cleanup for expired links"],
    },
    decisionQuestions: [
      {
        id: "q1",
        prompt: {
          uz: "Agar har bir bosishni aniq hisoblash shart bo'lsa, qaysi redirect status kodi tanlanadi?",
          ru: "Какой код редиректа выбрать, если важно учитывать каждый переход на сервере?",
          en: "Which redirect status code should you choose if accurate server-side click counting is required?",
        },
        options: [
          { uz: "HTTP 302 (Found / Temporary)", ru: "HTTP 302 (Found / Temporary)", en: "HTTP 302 (Temporary Redirect)" },
          { uz: "HTTP 301 (Moved Permanently)", ru: "HTTP 301 (Moved Permanently)", en: "HTTP 301 (Permanent Redirect)" },
          { uz: "HTTP 204 (No Content)", ru: "HTTP 204 (No Content)", en: "HTTP 204 (No Content)" },
        ],
        correctIndex: 0,
        explanation: {
          uz: "HTTP 302 brauzerga manzilni doimiy keshlamaslikni bildiradi, shuning uchun keyingi bosishlar ham serverga yetib keladi.",
          ru: "HTTP 302 не кэшируется браузером надолго, благодаря чему сервер продолжает получать запросы.",
          en: "HTTP 302 prevents permanent browser caching so subsequent clicks still hit your server.",
        },
      },
    ],
  },

  "chat-application": {
    id: "chat-application",
    title: {
      uz: "Real vaqtli chat tizimi (Chat Application)",
      ru: "Чат-приложение реального времени (Chat App)",
      en: "Design a Chat Application",
    },
    summary: {
      uz: "Ikki tomonlama past kechikishli xabar almashish, onlayn holat va xabarlar tarixini saqlash arxitekturasi.",
      ru: "Двусторонний обмен сообщениями в реальном времени, статусы присутствия и хранение истории.",
      en: "Real-time bidirectional messaging, online presence, and durable message history.",
    },
    functionalReqs: {
      uz: [
        "1-ga-1 va kichik guruh chatlarida real vaqtda xabar yuborish",
        "Yetkazildi / O'qildi holatlari va oxirgi faollik (presence)",
        "Xabarlar tarixini saqlash va oflayn foydalanuvchiga keyinroq yetkazish",
      ],
      ru: [
        "Обмен сообщениями 1-на-1 и в небольших группах в реальном времени",
        "Статусы доставки/прочтения и индикатор онлайн-присутствия",
        "Сохранение истории и доставка сообщений офлайн-пользователям",
      ],
      en: [
        "1-on-1 and small group real-time messaging",
        "Delivery/read receipts and online presence indicators",
        "Persistent message history and offline message sync",
      ],
    },
    nonFunctionalReqs: {
      uz: [
        "Xabar yetkazish kechikishi < 100 ms",
        "Xabarlar tartibi (ordering) saqlanishi va yo'qolmasligi",
        "Millionlab bir vaqtda ochiq ulanishlarni qo'llab-quvvatlash",
      ],
      ru: [
        "Задержка доставки сообщения < 100 мс",
        "Сохранение порядка сообщений и гарантия доставки",
        "Поддержка большого числа одновременных постоянных соединений",
      ],
      en: [
        "Sub-100 ms end-to-end message delivery",
        "Per-conversation message ordering and durability",
        "Support for many concurrent persistent connections",
      ],
    },
    scaleAssumptions: {
      note: {
        uz: "O'quv taxmini (haqiqiy ishlab chiqarish statistikasi emas):",
        ru: "Учебные предположения (не реальная статистика):",
        en: "Educational assumptions (not live production metrics):",
      },
      metrics: [
        "50,000 concurrent WebSocket connections (educational assumption)",
        "Avg 50 messages/user/day => ~30–150 msg/s peak",
        "Messages stored with (conversation_id, created_at) ordering",
      ],
    },
    diagram: {
      title: {
        uz: "WebSocket Gateway va Pub/Sub arxitekturasi",
        ru: "WebSocket-шлюзы и Pub/Sub-маршрутизация",
        en: "WebSocket Gateways & Pub/Sub Routing",
      },
      nodes: [
        { id: "c1", label: { uz: "Foydalanuvchi A", ru: "Клиент A", en: "User A" }, x: 30, y: 30, kind: "client" },
        { id: "c2", label: { uz: "Foydalanuvchi B", ru: "Клиент B", en: "User B" }, x: 30, y: 130, kind: "client" },
        { id: "ws", label: { uz: "WS Gateway", ru: "WS-шлюз", en: "WS Gateway" }, x: 210, y: 80, kind: "server" },
        { id: "q", label: { uz: "Pub/Sub / Queue", ru: "Pub/Sub / Очередь", en: "Pub/Sub / Queue" }, x: 390, y: 30, kind: "queue" },
        { id: "db", label: { uz: "Xabarlar bazasi", ru: "БД сообщений", en: "Message DB" }, x: 390, y: 130, kind: "db" },
      ],
      edges: [
        { from: "c1", to: "ws", label: "WebSocket" },
        { from: "ws", to: "c2", label: "Push" },
        { from: "ws", to: "q", label: "Fan-out" },
        { from: "ws", to: "db", label: "Persist" },
      ],
    },
    databaseChoices: {
      uz: "Xabarlar uchun `conversation_id` bo'yicha partitsiyalangan va vaqt/ID bo'yicha saralangan saqlash (PostgreSQL partitsiyalari yoki Cassandra/ScyllaDB). Onlayn ulanish xaritasi (qaysi foydalanuvchi qaysi WS gateway da) Redis da saqlanadi.",
      ru: "Хранилище сообщений с партиционированием по `conversation_id` и сортировкой по времени/ID (PostgreSQL или Cassandra). Карта активных WS-шлюзов хранится в Redis.",
      en: "Partition messages by `conversation_id` sorted by monotonic message ID/timestamp (PostgreSQL partitions or Cassandra). Store active user-to-gateway mappings in Redis.",
    },
    bottlenecksAndTradeoffs: {
      uz: "WebSocket ulanishlari holatli (stateful) bo'lgani uchun bitta foydalanuvchi bir gateway ga ulanadi, ikkinchisi boshqasiga — Redis Pub/Sub yoki Kafka ular o'rtasida xabarni uzatadi.",
      ru: "WebSocket-соединения имеют состояние (stateful), поэтому разные пользователи могут быть на разных шлюзах — для доставки между шлюзами нужен Redis Pub/Sub или брокер.",
      en: "WebSockets are stateful connections, so User A and User B often terminate on different gateway nodes; a Pub/Sub or message bus bridges gateways.",
    },
    improvements: {
      uz: ["Oflayn foydalanuvchilar uchun Push Notification servisi", "Heartbeat va qayta ulanish (exponential backoff)"],
      ru: ["Push-уведомления для офлайн-устройств", "Heartbeat и переподключение с exponential backoff"],
      en: ["Integrate push notifications for offline devices", "Add heartbeats and exponential-backoff reconnection"],
    },
    decisionQuestions: [
      {
        id: "q1",
        prompt: {
          uz: "Nima uchun real vaqtli chatda oddiy HTTP polling o'rniga WebSocket afzal ko'riladi?",
          ru: "Почему для чата в реальном времени WebSocket предпочтительнее частого HTTP-поллинга?",
          en: "Why are WebSockets preferred over frequent HTTP polling for real-time chat?",
        },
        options: [
          { uz: "Doimiy ikki tomonlama kanal ortiqcha header va ulanish kechikishini yo'qotadi", ru: "Постоянный двусторонний канал убирает лишние заголовки и задержки поллинга", en: "Persistent full-duplex connection avoids repeated request overhead and polling delay" },
          { uz: "WebSocket ma'lumotlar bazasisiz ishlaydi", ru: "WebSocket работает без базы данных", en: "WebSockets eliminate the need for a database" },
          { uz: "HTTP faqat rasmlar uchun mo'ljallangan", ru: "HTTP предназначен только для картинок", en: "HTTP cannot transfer UTF-8 text" },
        ],
        correctIndex: 0,
        explanation: {
          uz: "WebSocket bitta TCP ulanishda serverga darhol push yuborish imkonini beradi.",
          ru: "WebSocket позволяет серверу мгновенно отправлять сообщения по уже открытому каналу.",
          en: "WebSockets allow immediate server-to-client push over an established connection.",
        },
      },
    ],
  },

  "social-media-feed": {
    id: "social-media-feed",
    title: {
      uz: "Ijtimoiy tarmoq lentasi (Social Media Feed)",
      ru: "Лента новостей соцсети (Social Media Feed)",
      en: "Design a Social Media Feed",
    },
    summary: {
      uz: "Foydalanuvchi obuna bo'lgan mualliflarning postlarini tez yig'ib berish (Fan-out on Write vs Fan-out on Read).",
      ru: "Быстрое формирование ленты публикаций от подписок (Fan-out on Write vs Fan-out on Read).",
      en: "Deliver personalized timelines from followed accounts using Fan-out on Write vs. Fan-out on Read.",
    },
    functionalReqs: {
      uz: [
        "Post yaratish (matn/media havolasi)",
        "Foydalanuvchilarga obuna bo'lish (follow/unfollow)",
        "Vaqt bo'yicha saralangan shaxsiy lenta (home timeline) olish",
      ],
      ru: [
        "Публикация постов",
        "Подписка и отписка от авторов (follow/unfollow)",
        "Получение персонализированной ленты в хронологическом порядке",
      ],
      en: [
        "Create posts",
        "Follow and unfollow accounts",
        "Fetch a reverse-chronological home timeline",
      ],
    },
    nonFunctionalReqs: {
      uz: [
        "Lentani ochish vaqti p99 < 200 ms",
        "Yangi post bir necha soniya ichida obunachilar lentasida ko'rinishi (eventual consistency maqbul)",
        "Mashhur (celebrity) akkauntlar post qilganda tizim qulamasligi",
      ],
      ru: [
        "Загрузка ленты p99 < 200 мс",
        "Появление нового поста в ленте за несколько секунд (eventual consistency)",
        "Устойчивость при публикациях от аккаунтов с миллионами подписчиков",
      ],
      en: [
        "Home timeline fetch p99 under 200 ms",
        "Eventual consistency is acceptable (new posts appear within seconds)",
        "Handle celebrity accounts with millions of followers gracefully",
      ],
    },
    scaleAssumptions: {
      note: {
        uz: "O'quv taxmini (haqiqiy ishlab chiqarish statistikasi emas):",
        ru: "Учебные предположения (не реальная статистика):",
        en: "Educational assumptions (not live production metrics):",
      },
      metrics: [
        "200,000 DAU, avg 10 timeline reads/day => ~23 reads/s avg, ~100+ peak",
        "Average user follows 150 accounts; celebrity accounts have >100k followers",
      ],
    },
    diagram: {
      title: {
        uz: "Gibrid Fan-out lentalar arxitekturasi",
        ru: "Гибридная архитектура Fan-out для ленты",
        en: "Hybrid Fan-Out Feed Architecture",
      },
      nodes: [
        { id: "c", label: { uz: "Muallif / O'quvchi", ru: "Автор / Читатель", en: "Author / Reader" }, x: 30, y: 80, kind: "client" },
        { id: "api", label: { uz: "Feed / Post API", ru: "Feed / Post API", en: "Feed / Post API" }, x: 185, y: 80, kind: "server" },
        { id: "q", label: { uz: "Fan-out Worker", ru: "Fan-out Worker", en: "Fan-out Queue" }, x: 345, y: 30, kind: "queue" },
        { id: "cache", label: { uz: "Timeline Kesh", ru: "Кэш лент", en: "Timeline Cache" }, x: 485, y: 30, kind: "cache" },
        { id: "db", label: { uz: "Post & Follow DB", ru: "БД постов", en: "Posts & Graph DB" }, x: 345, y: 130, kind: "db" },
      ],
      edges: [
        { from: "c", to: "api" },
        { from: "api", to: "q", label: "Async push" },
        { from: "q", to: "cache", label: "Precompute" },
        { from: "api", to: "db", label: "Celebrity pull" },
      ],
    },
    databaseChoices: {
      uz: "Postlar va obunalar (`follower_id, followee_id`) relatsion bazada indeks bilan saqlanadi. Tayyor lentalar (oxirgi N ta `post_id` ro'yxati) Redis Sorted Set ko'rinishida keshlanadi.",
      ru: "Посты и граф подписок хранятся в БД с индексами; предсобранные ленты (`post_id` по времени) кэшируются в Redis Sorted Sets.",
      en: "Store posts and the follow graph in an indexed database; cache precomputed timeline post IDs per user in Redis Sorted Sets.",
    },
    bottlenecksAndTradeoffs: {
      uz: "Sof Fan-out on Write oddiy foydalanuvchilar uchun o'qishni tezlashtiradi, lekin 10M obunachili celebrity post qilsa, 10M ta kesh yozuvi kechikish keltiradi. Gibrid model oddiy mualliflar uchun push, celebrity uchun o'qish paytida pull (merge) qiladi.",
      ru: "Чистый Fan-out on Write замедляется на аккаунтах-миллионниках; чистый Fan-out on Read нагружает БД при каждом открытии ленты. Гибридный подход сочетает push для обычных авторов и pull для знаменитостей.",
      en: "Pure Fan-out on Write explodes on celebrity posts; pure Fan-out on Read slows down timeline reads. A hybrid approach pushes normal posts to caches and pulls celebrity posts at read time.",
    },
    improvements: {
      uz: ["Kursor asosida sahifalash (cursor pagination)", "Passiv/nofaol foydalanuvchilar keshini xotiradan chiqarish"],
      ru: ["Курсорная пагинация вместо OFFSET", "Исключение неактивных пользователей из предрасчёта кэша"],
      en: ["Use cursor-based pagination instead of OFFSET", "Skip precomputing timelines for inactive users"],
    },
    decisionQuestions: [
      {
        id: "q1",
        prompt: {
          uz: "Nima uchun millionlab obunachisi bor mualliflar uchun Gibrid Fan-out da 'pull' (Fan-out on Read) ishlatiladi?",
          ru: "Зачем для авторов с миллионами подписчиков в гибридной модели используют Fan-out on Read?",
          en: "Why does the hybrid feed model use Fan-out on Read (pull) for celebrity accounts?",
        },
        options: [
          { uz: "Bitta postda millionlab foydalanuvchi keshini birdan yangilashdan qochish uchun", ru: "Чтобы не обновлять миллионы кэшей лент при каждом посте", en: "To avoid writing millions of timeline cache entries on a single post" },
          { uz: "Celebrity postlari bazada saqlanmaydi", ru: "Посты знаменитостей не сохраняются в БД", en: "Celebrity posts are never stored in a database" },
          { uz: "Redis faqat 100 ta kalitni saqlay oladi", ru: "Redis хранит только 100 ключей", en: "Redis cannot store more than 100 keys" },
        ],
        correctIndex: 0,
        explanation: {
          uz: "Bitta celebrity postini o'qish paytida birlashtirish millionlab ortiqcha kesh yozuvlaridan ancha arzon.",
          ru: "Подмешивать посты миллионника при чтении намного дешевле, чем рассылать их в миллионы лент при записи.",
          en: "Merging a few celebrity posts at read time is far cheaper than fanning out millions of writes.",
        },
      },
    ],
  },
};
