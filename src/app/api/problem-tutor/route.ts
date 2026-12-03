import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { getProblemGuide } from "@/lib/practice/guides";
import type { SupportedLang } from "@/app/api/explain-problem/route";

export type TutorAction =
  | "hint"
  | "approach"
  | "explain_step"
  | "explain_code"
  | "find_bug"
  | "compare_optimal"
  | "complexity"
  | "followup";

interface TutorProblemContext {
  slug: string;
  title: string;
  statement: string;
  constraints: string;
  functionName: string;
  sampleCases?: Array<{
    displayInput: string;
    displayExpected: string;
  }>;
}

interface TutorRequestBody {
  action: TutorAction;
  lang?: SupportedLang;
  problem: TutorProblemContext;
  studentCode?: string;
  hintLevel?: number;
  question?: string;
  stepContext?: {
    stepNumber: number;
    activeLine: number;
    explanation: string;
    variables: Record<string, string>;
  } | null;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
}

const VALID_ACTIONS = new Set<TutorAction>([
  "hint",
  "approach",
  "explain_step",
  "explain_code",
  "find_bug",
  "compare_optimal",
  "complexity",
  "followup",
]);

function normalizeLang(lang?: string): SupportedLang {
  if (lang === "ru" || lang === "en" || lang === "uz") return lang;
  return "uz";
}

function inspectStudentCode(code: string, functionName: string) {
  const trimmed = code.trim();
  const hasOnlyPass =
    !trimmed ||
    trimmed
      .split("\n")
      .every(
        (line) =>
          line.trim() === "" ||
          line.trim().startsWith("#") ||
          line.trim().startsWith("def ") ||
          line.trim() === "pass"
      );
  const hasReturn = /\breturn\b/.test(trimmed);
  const loopMatches = trimmed.match(/\b(for|while)\b/g) ?? [];
  const hasNestedLoops = loopMatches.length >= 2;
  const usesDict = /\{\s*\}|\bdict\s*\(/.test(trimmed);
  const definesFunction = new RegExp(`def\\s+${functionName}\\s*\\(`).test(
    trimmed
  );
  const returnsValuesInsteadOfIndices =
    /return\s*\[\s*num[s]?\[/.test(trimmed) ||
    (/for\s+\w+\s+in\s+nums\s*:/.test(trimmed) && !/enumerate/.test(trimmed));

  return {
    hasOnlyPass,
    hasReturn,
    hasNestedLoops,
    usesDict,
    definesFunction,
    returnsValuesInsteadOfIndices,
  };
}

function buildOfflineTutorReply(body: TutorRequestBody): {
  reply: string;
  provider: "offline-tutor";
  note: string;
} {
  const lang = normalizeLang(body.lang);
  const { action, problem, studentCode = "", hintLevel = 1, question = "" } =
    body;
  const guide = getProblemGuide(problem.slug);
  const codeInfo = inspectStudentCode(studentCode, problem.functionName);

  const noteMap: Record<SupportedLang, string> = {
    uz: "GEMINI_API_KEY sozlanmagan — AlgoUZ oflayn o'quv yordamchisi javob bermoqda.",
    ru: "GEMINI_API_KEY не настроен — отвечает автономный учебный ассистент AlgoUZ.",
    en: "GEMINI_API_KEY is not configured — running AlgoUZ offline CS tutor.",
  };

  if (action === "hint") {
    if (guide && guide.hints.length > 0) {
      const idx = Math.min(Math.max(hintLevel - 1, 0), guide.hints.length - 1);
      const prefix: Record<SupportedLang, string> = {
        uz: `${idx + 1}-maslahat (${idx + 1}/${guide.hints.length}):`,
        ru: `Подсказка ${idx + 1} (${idx + 1}/${guide.hints.length}):`,
        en: `Hint ${idx + 1} (${idx + 1}/${guide.hints.length}):`,
      };
      return {
        reply: `${prefix[lang]}\n\n${guide.hints[idx][lang]}`,
        provider: "offline-tutor",
        note: noteMap[lang],
      };
    }

    const genericHints: Record<SupportedLang, string[]> = {
      uz: [
        "Avval masalaning kirish va chiqish turlarini kichik misolda qo'lda tekshirib ko'ring.",
        "Takroriy tekshiruvlarni kamaytirish uchun ro'yxat, lug'at (`dict`) yoki ikki ko'rsatkich usulidan foydalanish mumkinmi — o'ylab ko'ring.",
        "Chegara holatlarni (bo'sh ro'yxat, manfiy sonlar, minimal uzunlik) alohida tekshiring.",
      ],
      ru: [
        "Сначала вручную проследите вход и выход на самом маленьком примере.",
        "Подумайте, поможет ли словарь (`dict`), множество или два указателя избежать лишних повторов.",
        "Проверьте граничные случаи: минимальный размер входа, повторяющиеся или отрицательные значения.",
      ],
      en: [
        "Trace the smallest sample input by hand first to confirm what each step needs to track.",
        "Consider whether a hash map (`dict`), set, or two pointers can eliminate repeated scans.",
        "Check edge cases such as minimum input length, duplicates, or negative values.",
      ],
    };
    const idx = Math.min(Math.max(hintLevel - 1, 0), 2);
    return {
      reply: genericHints[lang][idx],
      provider: "offline-tutor",
      note: noteMap[lang],
    };
  }

  if (action === "explain_step") {
    const sc = body.stepContext;
    if (sc) {
      const vars = Object.entries(sc.variables)
        .map(([k, v]) => `${k}=${v}`)
        .join(", ");
      const msg: Record<SupportedLang, string> = {
        uz: `Qadam #${sc.stepNumber} (kod ${sc.activeLine}-qator): ${sc.explanation}${
          vars ? `\n\nJoriy o'zgaruvchilar: ${vars}` : ""
        }`,
        ru: `Шаг #${sc.stepNumber} (строка ${sc.activeLine}): ${sc.explanation}${
          vars ? `\n\nТекущие переменные: ${vars}` : ""
        }`,
        en: `Step #${sc.stepNumber} (line ${sc.activeLine}): ${sc.explanation}${
          vars ? `\n\nCurrent state: ${vars}` : ""
        }`,
      };
      return { reply: msg[lang], provider: "offline-tutor", note: noteMap[lang] };
    }
    const noStep: Record<SupportedLang, string> = {
      uz: "Avval 'O'rganish va Animatsiya' bo'limida istalgan qadamni tanlang, shunda men aynan o'sha qadamni tushuntirib beraman.",
      ru: "Сначала выберите шаг во вкладке 'Обучение и Анимация', и я подробно разберу текущее состояние.",
      en: "Step through the animation in the 'Learn & Animate' tab first, and I will explain the active step and variables.",
    };
    return { reply: noStep[lang], provider: "offline-tutor", note: noteMap[lang] };
  }

  if (action === "approach") {
    if (guide) {
      return {
        reply: [
          guide.intuition[lang],
          "",
          `${guide.bruteForce.title[lang]} — ${guide.bruteForce.timeComplexity} / ${guide.bruteForce.spaceComplexity}`,
          `${guide.optimal.title[lang]} — ${guide.optimal.timeComplexity} / ${guide.optimal.spaceComplexity}`,
        ].join("\n"),
        provider: "offline-tutor",
        note: noteMap[lang],
      };
    }
    const fallback: Record<SupportedLang, string> = {
      uz: `\`${problem.functionName}\` funksiyasini bosqichma-bosqich yozing: avval to'g'ri ishlaydigan sodda yechim tuzing, so'ngra ortiqcha ichki sikllarni kamaytirish yo'lini qidiring.`,
      ru: `Разбейте задачу для \`${problem.functionName}\`: сначала получите корректное базовое решение, затем сократите лишние повторные проходы.`,
      en: `Break \`${problem.functionName}\` into two steps: get a clear, correct baseline first, then look for repeated work you can store or skip.`,
    };
    return { reply: fallback[lang], provider: "offline-tutor", note: noteMap[lang] };
  }

  if (action === "explain_code") {
    if (codeInfo.hasOnlyPass) {
      const msg: Record<SupportedLang, string> = {
        uz: `Hozir muharrirda faqat \`${problem.functionName}\` shabloni (\`pass\`) turibdi. Avval birinchi urinish kodingizni yozing, shunda men uni satrma-satr tushuntirib beraman.`,
        ru: `Сейчас в редакторе только шаблон \`${problem.functionName}\` с \`pass\`. Напишите первую попытку решения, и я разберу её построчно.`,
        en: `Your editor currently only contains the \`${problem.functionName}\` starter stub (\`pass\`). Write an initial attempt and I will walk through it line by line.`,
      };
      return { reply: msg[lang], provider: "offline-tutor", note: noteMap[lang] };
    }

    const linesCount = studentCode.trim().split("\n").length;
    const parts: Record<SupportedLang, string> = {
      uz: `Sizning kodingiz (${linesCount} qator) \`${problem.functionName}\` funksiyasi ichida ${
        codeInfo.usesDict
          ? "lug'at (`dict`) orqali tezkor qidiruvdan foydalanmoqda."
          : codeInfo.hasNestedLoops
          ? "ikki sikl yordamida barcha juftliklarni tekshirmoqda."
          : "ketma-ket hisoblash bajarmoqda."
      }${
        !codeInfo.hasReturn
          ? " E'tibor bering: hozircha `return` operatori ko'rinmayapti."
          : ""
      }`,
      ru: `Ваш код (${linesCount} строк) внутри \`${problem.functionName}\` ${
        codeInfo.usesDict
          ? "использует словарь (`dict`) для быстрого поиска."
          : codeInfo.hasNestedLoops
          ? "проверяет пары с помощью вложенных циклов."
          : "выполняет последовательную обработку."
      }${!codeInfo.hasReturn ? " Обратите внимание: оператор `return` не найден." : ""}`,
      en: `Your code (${linesCount} lines) inside \`${problem.functionName}\` ${
        codeInfo.usesDict
          ? "uses a dictionary (`dict`) for fast lookups."
          : codeInfo.hasNestedLoops
          ? "uses nested loops to inspect candidate pairs."
          : "processes the input sequentially."
      }${!codeInfo.hasReturn ? " Note: no `return` statement was detected yet." : ""}`,
    };
    return { reply: parts[lang], provider: "offline-tutor", note: noteMap[lang] };
  }

  if (action === "find_bug") {
    const issues: string[] = [];
    if (!codeInfo.definesFunction) {
      issues.push(
        lang === "uz"
          ? `\`def ${problem.functionName}(...)\` funksiya nomi o'zgargan ko'rinadi — hakam (judge) aynan shu nomni chaqiradi.`
          : lang === "ru"
          ? `Похоже, имя функции \`def ${problem.functionName}(...)\` изменено — проверяющая система вызывает именно его.`
          : `It looks like \`def ${problem.functionName}(...)\` was renamed or removed — the judge calls this exact function name.`
      );
    }
    if (codeInfo.hasOnlyPass) {
      issues.push(
        lang === "uz"
          ? "Funksiya tanasida faqat `pass` turibdi, shuning uchun `None` qaytadi."
          : lang === "ru"
          ? "В теле функции только `pass`, поэтому она возвращает `None`."
          : "The function body only contains `pass`, so it returns `None`."
      );
    } else if (!codeInfo.hasReturn) {
      issues.push(
        lang === "uz"
          ? "Natijani `print(...)` emas, `return ...` bilan qaytarishingiz kerak."
          : lang === "ru"
          ? "Нужно возвращать результат через `return ...`, а не выводить через `print(...)`."
          : "Make sure you return the answer with `return ...` rather than only printing it."
      );
    }
    if (
      problem.slug === "two-sum-indices" &&
      codeInfo.returnsValuesInsteadOfIndices
    ) {
      issues.push(
        lang === "uz"
          ? "Two Sum masalasida element qiymatlari emas, ularning indekslari `[i, j]` qaytarilishi kerak (`enumerate(nums)` dan foydalaning)."
          : lang === "ru"
          ? "В задаче Two Sum нужно возвращать индексы `[i, j]`, а не сами значения (используйте `enumerate(nums)`)."
          : "Two Sum requires returning the indices `[i, j]`, not the values (consider `enumerate(nums)`)."
      );
    }

    if (issues.length === 0) {
      const okMsg: Record<SupportedLang, string> = {
        uz: "Aniq sintaksis xatosi ko'rinmadi. Endi bitta element o'zi bilan juft bo'lib qolmasligini (`i != j`) va misollarni 'Namunalarni sinash' tugmasi orqali tekshirib ko'ring.",
        ru: "Явных структурных ошибок не найдено. Проверьте граничные случаи (например, чтобы один элемент не использовался дважды) и запустите 'Запустить примеры'.",
        en: "No obvious structural bugs detected. Double-check edge cases (like avoiding reusing the same index twice) and run 'Run Samples' to verify.",
      };
      return { reply: okMsg[lang], provider: "offline-tutor", note: noteMap[lang] };
    }

    return {
      reply: issues.map((item, i) => `${i + 1}. ${item}`).join("\n"),
      provider: "offline-tutor",
      note: noteMap[lang],
    };
  }

  if (action === "compare_optimal") {
    if (codeInfo.hasOnlyPass) {
      const msg: Record<SupportedLang, string> = {
        uz: guide
          ? `Avval o'zingiz yechim yozib ko'ring. Optimal yondashuv ${guide.optimal.timeComplexity} vaqt va ${guide.optimal.spaceComplexity} xotira sarflaydi.`
          : "Avval kod yozing, so'ngra optimal yechim bilan solishtiramiz.",
        ru: guide
          ? `Сначала попробуйте написать своё решение. Оптимальный подход работает за ${guide.optimal.timeComplexity} по времени и ${guide.optimal.spaceComplexity} по памяти.`
          : "Сначала напишите своё решение, чтобы сравнить его с оптимальным.",
        en: guide
          ? `Try writing an initial attempt first. The optimal approach runs in ${guide.optimal.timeComplexity} time and ${guide.optimal.spaceComplexity} space.`
          : "Write an initial attempt first so we can compare it against the optimal approach.",
      };
      return { reply: msg[lang], provider: "offline-tutor", note: noteMap[lang] };
    }

    if (guide) {
      const msg: Record<SupportedLang, string> = {
        uz: codeInfo.usesDict
          ? `Ajoyib! Siz hash-jadval (` +
            "`dict`" +
            `) ishlatyapsiz — bu optimal ${guide.optimal.timeComplexity} yondashuvga mos. Har qadamda avval \`need in seen\` tekshirilib, keyin saqlanayotganiga ishonch hosil qiling.`
          : codeInfo.hasNestedLoops
          ? `Sizning joriy yechimingiz ikki sikl (${guide.bruteForce.timeComplexity}) usuliga o'xshaydi. Optimal ${guide.optimal.timeComplexity} yechimda hash-jadval (\`dict\`) orqali \`target - num\` bir marta qidiriladi.`
          : `${guide.optimal.summary[lang]} (${guide.optimal.timeComplexity} vaqt, ${guide.optimal.spaceComplexity} xotira).`,
        ru: codeInfo.usesDict
          ? `Отлично! Вы используете словарь (\`dict\`) — это соответствует оптимальному подходу ${guide.optimal.timeComplexity}. Убедитесь, что проверка \`need in seen\` идёт до сохранения \`seen[num] = i\`.`
          : codeInfo.hasNestedLoops
          ? `Текущее решение похоже на перебор за ${guide.bruteForce.timeComplexity}. Оптимальное решение использует \`dict\` и достигает ${guide.optimal.timeComplexity}.`
          : `${guide.optimal.summary[lang]} (${guide.optimal.timeComplexity} время, ${guide.optimal.spaceComplexity} память).`,
        en: codeInfo.usesDict
          ? `Nice work! You are using a \`dict\`, which aligns with the optimal ${guide.optimal.timeComplexity} approach. Make sure you check \`need in seen\` before inserting \`seen[num] = i\`.`
          : codeInfo.hasNestedLoops
          ? `Your current solution appears to use nested loops (${guide.bruteForce.timeComplexity}). The optimal ${guide.optimal.timeComplexity} solution trades ${guide.optimal.spaceComplexity} space via a \`dict\` for single-pass lookup.`
          : `${guide.optimal.summary[lang]} (${guide.optimal.timeComplexity} time, ${guide.optimal.spaceComplexity} space).`,
      };
      return { reply: msg[lang], provider: "offline-tutor", note: noteMap[lang] };
    }
  }

  if (action === "complexity") {
    if (guide) {
      return {
        reply: [
          `${guide.bruteForce.title[lang]}: Time ${guide.bruteForce.timeComplexity}, Space ${guide.bruteForce.spaceComplexity}. ${guide.bruteForce.complexityNote[lang]}`,
          "",
          `${guide.optimal.title[lang]}: Time ${guide.optimal.timeComplexity}, Space ${guide.optimal.spaceComplexity}. ${guide.optimal.complexityNote[lang]}`,
        ].join("\n"),
        provider: "offline-tutor",
        note: noteMap[lang],
      };
    }
  }

  // Follow-up fallback
  const followupMsg: Record<SupportedLang, string> = {
    uz: `Savolingiz ("${question || problem.title}") qabul qilindi. Jonli Gemini tahlili uchun serverda \`GEMINI_API_KEY\` sozlanishi kerak. Hozircha 'O'rganish va Animatsiya' bo'limidagi qadam-baqadam izoh va maslahatlardan foydalanishingiz mumkin.`,
    ru: `Ваш вопрос ("${question || problem.title}") получен. Для живого диалога с Gemini необходимо настроить \`GEMINI_API_KEY\` на сервере. Пока можно воспользоваться пошаговой анимацией и подсказками во вкладке обучения.`,
    en: `Received your question ("${question || problem.title}"). Live conversational follow-ups require \`GEMINI_API_KEY\` on the server. Meanwhile, you can use the step-by-step animation and progressive hints in the Learning tab.`,
  };
  return {
    reply: followupMsg[lang],
    provider: "offline-tutor",
    note: noteMap[lang],
  };
}

function buildGeminiPrompt(body: TutorRequestBody): string {
  const lang = normalizeLang(body.lang);
  const langName =
    lang === "uz" ? "Uzbek (Latin script)" : lang === "ru" ? "Russian" : "English";
  const { action, problem, studentCode = "", hintLevel = 1, question = "", history = [] } =
    body;

  const actionInstruction: Record<TutorAction, string> = {
    hint: `Give progressive Hint #${hintLevel} of 3 for this problem. IMPORTANT: Do NOT give away the full solution or write the complete code! Give only a gentle, beginner-friendly nudge suitable for hint level ${hintLevel}.`,
    approach:
      "Explain the intuition and compare the naive/brute-force idea with the optimal algorithmic approach in clear, beginner-friendly terms without dumping a wall of code.",
    explain_step: body.stepContext
      ? `Explain step #${body.stepContext.stepNumber} (code line ${body.stepContext.activeLine}) of the algorithm in beginner-friendly language. Current explanation: "${body.stepContext.explanation}". Variables: ${JSON.stringify(body.stepContext.variables)}.`
      : "Explain the key step-by-step state transition of the optimal algorithm for this problem.",
    explain_code:
      "Explain what the student's current Python code is doing step by step, in plain language for a beginner.",
    find_bug:
      "Inspect the student's current Python code against the problem requirements and point out any bugs, missing return statements, wrong return types, or edge-case issues without rewriting everything unless asked.",
    compare_optimal:
      "Compare the student's current code with the optimal solution in terms of strategy, readability, and efficiency.",
    complexity:
      "Explain the time and space complexity of the student's current approach (or the optimal approach if the editor only has starter code) with a simple intuition.",
    followup: `Answer the student's follow-up question clearly and concisely using the problem and their code as context. Question: "${question}"`,
  };

  const samplesText = (problem.sampleCases ?? [])
    .map((s) => `- Input: ${s.displayInput} -> Expected: ${s.displayExpected}`)
    .join("\n");

  const historyText =
    history.length > 0
      ? `\nRecent tutor conversation:\n${history
          .slice(-4)
          .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
          .join("\n")}\n`
      : "";

  return [
    `You are AlgoUZ's friendly, rigorous Computer Science tutor.`,
    `Respond ONLY in ${langName}. Keep explanations clear, beginner-friendly, and concise (under ~180 words unless a detailed trace is needed).`,
    ``,
    `Problem: ${problem.title} (slug: ${problem.slug})`,
    `Function signature: ${problem.functionName}(...)`,
    `Statement: ${problem.statement}`,
    `Constraints: ${problem.constraints}`,
    samplesText ? `Sample cases:\n${samplesText}` : "",
    ``,
    `Student's current Python code:`,
    "```python",
    studentCode || "(empty)",
    "```",
    historyText,
    `Task: ${actionInstruction[action]}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TutorRequestBody;
    if (!body?.problem?.slug || !VALID_ACTIONS.has(body.action)) {
      return NextResponse.json(
        { error: "Invalid problem tutor request payload." },
        { status: 400 }
      );
    }

    const lang = normalizeLang(body.lang);
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey.trim().length > 10) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = buildGeminiPrompt(body);
        const result = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });

        const reply = result.text?.trim();
        if (reply) {
          const liveNote: Record<SupportedLang, string> = {
            uz: "Google Gemini 2.5 Flash jonli yordamchisi.",
            ru: "Живой ассистент Google Gemini 2.5 Flash.",
            en: "Powered by Google Gemini 2.5 Flash.",
          };
          return NextResponse.json({
            reply,
            provider: "gemini-live",
            note: liveNote[lang],
          });
        }
      } catch (err) {
        console.warn("Gemini problem-tutor fallback:", err);
      }
    }

    return NextResponse.json(buildOfflineTutorReply(body));
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
