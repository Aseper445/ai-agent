export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { messages, useSearch, systemPrompt } = req.body;

    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_API_KEY) return res.status(500).json({ error: 'API key belum dikonfigurasi' });

    const defaultPrompt = 'Kamu adalah asisten AI yang helpful. Jawab dalam Bahasa Indonesia kecuali user minta bahasa lain.';

    const geminiBody = {
      contents: messages,
      systemInstruction: {
        parts: [{ text: systemPrompt || defaultPrompt }]
      },
      generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
    };

    if (useSearch) {
      geminiBody.tools = [{ googleSearch: {} }];
    }

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(geminiBody)
      }
    );

    const data = await geminiRes.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Tidak ada respons.';

    const sources = [];
    const chunks = data?.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    chunks.forEach(chunk => {
      if (chunk.web) sources.push({ title: chunk.web.title || 'Sumber', uri: chunk.web.uri });
    });

    return res.status(200).json({ text, sources });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
