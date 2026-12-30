const MAX_BODY_BYTES = 64 * 1024;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-helium';

let cachedAiClient = null;
async function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    const err = new Error('GEMINI_API_KEY is not configured. Please set it in Settings > Secrets.');
    err.statusCode = 503;
    throw err;
  }
  if (!cachedAiClient) {
    const { GoogleGenAI } = await import('@google/genai');
    cachedAiClient = new GoogleGenAI({
      apiKey: apiKey.trim(),
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
  }
  return cachedAiClient;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const contentType = String(req.headers['content-type'] || '');
    if (!contentType.includes('application/json')) {
      const err = new Error('Expected application/json body.');
      err.statusCode = 415;
      reject(err);
      return;
    }
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        const err = new Error('Request payload too large.');
        err.statusCode = 413;
        req.destroy();
        reject(err);
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        const parsed = raw ? JSON.parse(raw) : {};
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          const err = new Error('Invalid JSON object.');
          err.statusCode = 400;
          reject(err);
          return;
        }
        resolve(parsed);
      } catch {
        const err = new Error('Malformed JSON payload.');
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function cleanStr(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function formatGeminiError(error) {
  const msg = String(error?.message || error || 'AI request failed.');
  const status = Number(error?.status || error?.statusCode || 0);
  if (status === 503 && msg.includes('GEMINI_API_KEY')) {
    return { statusCode: 503, message: msg };
  }
  if (status === 400 && /API_KEY_INVALID|api key/i.test(msg)) {
    return { statusCode: 400, message: 'Invalid Gemini API key. Please check your key in Settings > Secrets.' };
  }
  if (status === 403 || /PERMISSION_DENIED/i.test(msg)) {
    return { statusCode: 403, message: 'Gemini API access denied. Please verify your API key in Settings > Secrets.' };
  }
  if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(msg)) {
    return { statusCode: 429, message: 'Gemini API rate limit or quota reached. Please wait a moment and try again.' };
  }
  return { statusCode: status >= 400 && status < 600 ? status : 502, message: 'Unable to reach Gemini right now. Please try again.' };
}

async function callGemini(input, systemInstruction) {
  const ai = await getGeminiClient();
  const interaction = await ai.interactions.create({
    model: GEMINI_MODEL,
    input,
    system_instruction: systemInstruction,
    store: false
  });
  const text = (interaction && typeof interaction.output_text === 'string' ? interaction.output_text : '').trim();
  if (!text) {
    const err = new Error('Gemini returned an empty response. Please try rephrasing your prompt.');
    err.statusCode = 502;
    throw err;
  }
  return text;
}


module.exports = { getGeminiClient, callGemini, formatGeminiError, sendJson, readJsonBody, cleanStr, GEMINI_MODEL };
