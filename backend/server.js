import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  console.error("❌ 请在 .env 中设置 OPENAI_API_KEY");
  process.exit(1);
}

app.use(cors());
app.use(express.json());

// 简单健康检查
app.get("/", (req, res) => {
  res.send("GPT backend is running.");
});

// 聊天接口：前端只调用这里，不直接访问 OpenAI
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, model } = req.body;

    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: "messages 必须是数组" });
    }

    const usedModel = model || "gpt-4.1-mini";

    const openaiResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: usedModel,
          messages,
          temperature: 0.7,
        }),
      }
    );

    if (!openaiResponse.ok) {
      const errText = await openaiResponse.text();
      console.error("OpenAI error:", errText);
      return res.status(500).json({
        error: "调用 OpenAI 失败",
        detail: errText,
      });
    }

    const data = await openaiResponse.json();
    const reply =
      data.choices?.[0]?.message?.content || "（模型没有返回内容）";

    res.json({
      reply,
      model: usedModel,
    });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "服务器内部错误" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend listening on http://localhost:${PORT}`);
});
