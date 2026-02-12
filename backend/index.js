import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import Groq from "groq-sdk";


const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/review", async (req, res) => {
  try {
    const { code, language } = req.body;


    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `You are a strict professional code reviewer.

First, check if the code has SYNTAX or COMPILATION errors.
If yes, list them clearly.

Then give a short review.

Rules:
- Always mention exact errors first
- Say line/part where possible
- Explain why it is wrong
- Suggest how to fix
- Keep explanation simple
- Medium length output

Format:

❌ Errors:
- ...

✔ Correctness:
✔ Improvement:
✔ Optimization:
✔ Readability:
✔ Maintainability:
✔ Security (if any)`,

        },
        {
        role: "user",
        content: code,
        }
      ],
    });

    res.json({
      review: response.choices[0].message.content,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI error" });
  }
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});
