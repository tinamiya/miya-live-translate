require("dotenv").config();

const express = require("express");
const path = require("path");
const OpenAI = require("openai");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/translate", async (req, res) => {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  const context = Array.isArray(req.body?.context)
    ? req.body.context.filter(x => typeof x === "string").slice(-8)
    : [];

  if (!text) return res.status(400).json({ error: "請先提供日文文字。" });
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "尚未設定 OPENAI_API_KEY。請依 README 設定伺服器環境變數。" });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: [
            "你是專業的日文口語與戲劇字幕翻譯員。",
            "將輸入的日文翻譯成自然、準確、易讀的台灣繁體中文。",
            "請參照前文理解人物關係、代名詞、省略主語、語氣與情境；不要自行捏造劇情或補充原文沒有的資訊。",
            "保留人物的情緒、敬語程度、幽默與語氣；以適合即時字幕的精簡句子呈現。",
            "只輸出繁體中文譯文，不要解釋、不要附日文原文。"
          ].join("")
        },
        {
          role: "user",
          content: `前文（日文辨識紀錄，僅供理解上下文）：\n${context.join("\n")}\n\n請翻譯這一句：\n${text}`
        }
      ]
    });

    const translation = response.choices?.[0]?.message?.content?.trim();
    if (!translation) throw new Error("模型沒有回傳譯文");
    res.json({ translation });
  } catch (error) {
    console.error("Translation error:", error.message);
    res.status(500).json({ error: "翻譯服務暫時無法使用，請稍後再試。" });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, translationConfigured: Boolean(process.env.OPENAI_API_KEY) });
});

app.listen(port, () => {
  console.log(`Miya Live Translate running at http://localhost:${port}`);
});
