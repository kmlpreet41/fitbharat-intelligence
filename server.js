// server.js — FitBharat backend
// Handles: static frontend hosting + secure, streaming proxy to the Anthropic API.
// The API key NEVER touches the browser — it only lives here, read from an env var.

const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 8080;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";

if (!ANTHROPIC_API_KEY) {
  console.error(
    "FATAL: ANTHROPIC_API_KEY is not set. Create a .env file (see .env.example) " +
      "or set the environment variable in your deployment platform."
  );
  process.exit(1);
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Very small in-memory rate limiter per IP so one visitor can't burn your API budget.
const rateLimitWindowMs = 60_000;
const maxRequestsPerWindow = 20;
const hits = new Map();
function rateLimit(req, res, next) {
  const ip = req.ip;
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < rateLimitWindowMs);
  if (arr.length >= maxRequestsPerWindow) {
    return res.status(429).json({ error: "Too many requests, slow down." });
  }
  arr.push(now);
  hits.set(ip, arr);
  next();
}

// POST /api/chat — streams model output back to the browser as Server-Sent Events.
app.post("/api/chat", rateLimit, async (req, res) => {
  const { prompt } = req.body || {};
  if (!prompt || typeof prompt !== "string" || prompt.length > 4000) {
    return res.status(400).json({ error: "Invalid prompt." });
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 600,
        stream: true,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!upstream.ok || !upstream.body) {
      const errText = await upstream.text().catch(() => "");
      res.write(`event: error\ndata: ${JSON.stringify(errText || "Upstream error")}\n\n`);
      return res.end();
    }

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop(); // keep last partial line in buffer

      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (!data) continue;
        try {
          const evt = JSON.parse(data);
          if (evt.type === "content_block_delta" && evt.delta?.text) {
            res.write(`data: ${JSON.stringify({ text: evt.delta.text })}\n\n`);
          }
        } catch {
          // ignore non-JSON keep-alive lines
        }
      }
    }

    res.write("event: done\ndata: {}\n\n");
    res.end();
  } catch (err) {
    console.error("Stream error:", err);
    res.write(`event: error\ndata: ${JSON.stringify(String(err))}\n\n`);
    res.end();
  }
});

app.get("/healthz", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`FitBharat server listening on port ${PORT}`);
});