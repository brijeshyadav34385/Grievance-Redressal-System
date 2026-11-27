const { classifyWithRules } = require("./ruleBasedClassifier");
const { validateAiAnalysis } = require("./aiValidator");

const ANALYSIS_PROMPT = [
  "Classify this university grievance for its administrator.",
  "Return only a JSON object with: priority (HIGH, MEDIUM, or LOW), category,",
  "recommendedDepartment, reason, confidence (0 to 1), requiresUrgentReview (boolean).",
  "Use HIGH and urgent review only for immediate safety, violence, harassment, or similarly serious risk.",
  "Do not invent facts; classify only from the provided grievance.",
].join(" ");

function getProviderConfig() {
  const requestedProvider = (process.env.AI_PROVIDER || "auto").toLowerCase();
  const geminiKey = process.env.GEMINI_API_KEY || process.env.AI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  if (requestedProvider === "rule-based") {
    return null;
  }

  if (requestedProvider === "gemini") {
    return geminiKey ? { name: "gemini", key: geminiKey } : null;
  }

  if (requestedProvider === "openai") {
    const key = openAiKey || process.env.AI_API_KEY;
    return key ? { name: "openai", key } : null;
  }

  if (requestedProvider !== "auto") {
    return null;
  }

  if (process.env.GEMINI_API_KEY || process.env.AI_API_KEY) {
    return { name: "gemini", key: process.env.GEMINI_API_KEY || process.env.AI_API_KEY };
  }
  return openAiKey ? { name: "openai", key: openAiKey } : null;
}

function extractJson(text) {
  const source = text.replace(/```(?:json)?/gi, "").trim();
  const start = source.indexOf("{");
  const end = source.lastIndexOf("}");
  if (start < 0 || end < start) {
    throw new Error("AI provider returned no JSON object.");
  }
  return JSON.parse(source.slice(start, end + 1));
}

async function postJson(url, headers, body) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`AI provider request failed with status ${response.status}.`);
    }
    return response.json();
  } finally {
    clearTimeout(timeout);
  }
}

async function requestOpenAiAnalysis(provider, text, categoryName) {
  const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
  const model = process.env.AI_MODEL || "gpt-4o-mini";
  const response = await postJson(
    `${baseUrl}/chat/completions`,
    {
      Authorization: `Bearer ${provider.key}`,
      "Content-Type": "application/json",
    },
    {
      model,
      temperature: 0.2,
      max_tokens: 300,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: ANALYSIS_PROMPT },
        {
          role: "user",
          content: `Complaint category: ${categoryName || "not specified"}\nGrievance: ${text}`,
        },
      ],
    }
  );
  const output = response.choices?.[0]?.message?.content;
  if (typeof output !== "string") {
    throw new Error("AI provider returned an empty analysis.");
  }
  return { output, model };
}

async function requestGeminiAnalysis(provider, text, categoryName) {
  const model = process.env.GEMINI_MODEL || process.env.AI_MODEL || "gemini-2.0-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(provider.key)}`;
  const response = await postJson(
    endpoint,
    { "Content-Type": "application/json" },
    {
      contents: [{
        role: "user",
        parts: [{
          text: `${ANALYSIS_PROMPT}\nComplaint category: ${categoryName || "not specified"}\nGrievance: ${text}`,
        }],
      }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    }
  );
  const output = response.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("");
  if (typeof output !== "string" || !output.trim()) {
    throw new Error("AI provider returned an empty analysis.");
  }
  return { output, model };
}

function fallbackAnalysis(text, categoryName, reason) {
  const analysis = classifyWithRules(text, categoryName);
  return {
    ...analysis,
    ...(reason ? { reason: `${analysis.reason} ${reason} Rule-based classification was used.` } : {}),
    status: "fallback",
    analyzedAt: new Date(),
    model: "rule-based-engine",
  };
}

async function analyzeGrievance(text, categoryName = "") {
  const normalizedText = typeof text === "string" ? text.trim() : "";
  if (normalizedText.length < 1) {
    throw new TypeError("Grievance text must be a non-empty string.");
  }

  const provider = getProviderConfig();
  if (!provider) {
    return fallbackAnalysis(normalizedText, categoryName);
  }

  try {
    const result = provider.name === "openai"
      ? await requestOpenAiAnalysis(provider, normalizedText, categoryName)
      : await requestGeminiAnalysis(provider, normalizedText, categoryName);
    const validated = validateAiAnalysis(extractJson(result.output));

    if (!validated.isValid) {
      throw new Error("AI provider returned an invalid analysis.");
    }

    return {
      ...validated.data,
      status: "success",
      analyzedAt: new Date(),
      model: result.model,
      rawOutput: result.output.slice(0, 4000),
    };
  } catch (error) {
    console.warn("AI analysis unavailable; using rule-based classification:", error.message);
    return fallbackAnalysis(normalizedText, categoryName, "Live AI analysis was unavailable.");
  }
}

module.exports = { analyzeGrievance };
