const { getGeminiClient, callGemini, formatGeminiError, sendJson, readJsonBody, cleanStr, GEMINI_MODEL } = require('../services/gemini');

async function handleStudyGuide(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    sendJson(res, err.statusCode || 400, { error: err.message });
    return;
  }

  const question = cleanStr(body.question, 1000);
  if (!question) {
    sendJson(res, 400, { error: 'Please enter a study question.' });
    return;
  }

  const ctx = body.studentContext && typeof body.studentContext === 'object' ? body.studentContext : {};
  const yearNum = Number(ctx.year);
  const year = [1, 2, 3, 4].includes(yearNum) ? yearNum : 1;
  const completedCount = Number.isFinite(Number(ctx.completedCount))
    ? Math.max(0, Math.min(12, Math.floor(Number(ctx.completedCount))))
    : 0;
  const targetRole = cleanStr(ctx.targetRole, 80);
  const studentName = cleanStr(ctx.name, 60);
  const skills = cleanStr(ctx.skills, 400);

  const historyLines = [];
  if (Array.isArray(body.history)) {
    const recent = body.history.slice(-10);
    for (const item of recent) {
      if (!item || typeof item !== 'object') continue;
      const role = item.role === 'user' ? 'Student' : item.role === 'model' ? 'Mentor' : '';
      const text = cleanStr(item.text, 1500);
      if (role && text) historyLines.push(`${role}: ${text}`);
    }
  }

  const yearLabel = year === 4 ? 'Final year (4th year)' : `${year}${['st', 'nd', 'rd'][year - 1]} year`;
  const systemInstruction = [
    'You are the placement mentor inside dfdengineering Placement Studio for engineering students.',
    'Give clear, practical, structured, encouraging advice tailored to the student.',
    'Cover DSA, SQL/DBMS, OOP, OS, Computer Networks, project building, aptitude, resume craft, and interview prep.',
    'Match the language/tone of the user (respond in English, Hindi, or Hinglish if the student asks in Hindi/Hinglish).',
    'Keep answers concise (usually 120-260 words unless a detailed study plan is requested) using clean plain text with short bullet points starting with "- ". Avoid heavy markdown tables or raw HTML.',
    `Student context: ${studentName || 'Student'}, ${yearLabel}, ${completedCount}/12 roadmap milestones completed${targetRole ? `, target role: ${targetRole}` : ''}${skills ? `, current skills: ${skills}` : ''}.`
  ].join('\n');

  const promptInput = historyLines.length
    ? `Recent conversation:\n${historyLines.join('\n')}\n\nStudent's new question:\n${question}`
    : question;

  try {
    const reply = await callGemini(promptInput, systemInstruction);
    sendJson(res, 200, { reply });
  } catch (error) {
    const formatted = formatGeminiError(error);
    sendJson(res, formatted.statusCode, { error: formatted.message });
  }
}

async function handleResumeAssist(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    sendJson(res, err.statusCode || 400, { error: err.message });
    return;
  }

  const mode = cleanStr(body.mode, 30);
  if (!['summary', 'bullets', 'skills'].includes(mode)) {
    sendJson(res, 400, { error: 'Invalid assistant mode.' });
    return;
  }

  const content = cleanStr(body.content, 2000);
  const targetRole = cleanStr(body.targetRole, 80) || 'Software Engineer';
  const contextLine = cleanStr(body.context, 400);

  let systemInstruction = '';
  let promptInput = '';

  if (mode === 'summary') {
    systemInstruction =
      'You are an expert technical recruiter and engineering resume coach. Write a crisp, ATS-friendly 2-3 sentence resume summary tailored for campus placements. Output ONLY the plain summary text with no quotes, headers, or extra commentary.';
    promptInput = `Target role: ${targetRole}\nDraft or context: ${content || 'Engineering student preparing for placements'}\nSkills/highlights: ${contextLine}`;
  } else if (mode === 'bullets') {
    systemInstruction =
      'You are an expert engineering resume coach. Rewrite the project or experience description into 3 concise, strong, ATS-friendly bullet points starting with action verbs. Highlight tools/technologies and measurable outcomes (do not invent fake numbers; use clean wording or placeholders like [X%] only when needed). Output ONLY the 3 lines separated by newlines without leading bullets or numbering.';
    promptInput = `Target role: ${targetRole}\nEntry title/stack: ${contextLine}\nDraft notes:\n${content}`;
  } else {
    systemInstruction =
      'You are an expert engineering resume coach. Suggest 10-14 relevant, ATS-friendly technical skills for the target role based on the student context. Output ONLY a single comma-separated list of concise skill names with no extra prose.';
    promptInput = `Target role: ${targetRole}\nExisting skills: ${content}\nProjects/context: ${contextLine}`;
  }

  try {
    const suggestion = await callGemini(promptInput, systemInstruction);
    sendJson(res, 200, { suggestion });
  } catch (error) {
    const formatted = formatGeminiError(error);
    sendJson(res, formatted.statusCode, { error: formatted.message });
  }
}

async function handleProjectBlueprint(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    sendJson(res, err.statusCode || 400, { error: err.message });
    return;
  }

  const prompt = cleanStr(body.prompt, 600);
  if (!prompt) {
    sendJson(res, 400, { error: 'Please describe the project idea or domain you want to build.' });
    return;
  }

  const targetRole = cleanStr(body.targetRole, 80) || 'Software Engineer';
  const stackHint = cleanStr(body.stack, 200);
  const difficulty = ['beginner', 'intermediate', 'advanced'].includes(body.difficulty)
    ? body.difficulty
    : 'intermediate';

  const schema = {
    type: 'object',
    properties: {
      title: { type: 'string' },
      difficulty: { type: 'string' },
      estimatedTime: { type: 'string' },
      problem: { type: 'string' },
      techStack: { type: 'array', items: { type: 'string' } },
      mvpFeatures: { type: 'array', items: { type: 'string' } },
      bonusFeatures: { type: 'array', items: { type: 'string' } },
      dataModel: { type: 'array', items: { type: 'string' } },
      apiEndpoints: { type: 'array', items: { type: 'string' } },
      interviewQuestions: { type: 'array', items: { type: 'string' } },
      resumeBullets: { type: 'array', items: { type: 'string' } }
    },
    required: [
      'title', 'difficulty', 'estimatedTime', 'problem', 'techStack',
      'mvpFeatures', 'bonusFeatures', 'dataModel', 'apiEndpoints',
      'interviewQuestions', 'resumeBullets'
    ]
  };

  try {
    const ai = await getGeminiClient();
    const interaction = await ai.interactions.create({
      model: GEMINI_MODEL,
      system_instruction:
        'You are a senior engineering mentor helping college students design strong, recruiter-ready portfolio projects for campus placements. Return concise, practical JSON strictly following the schema. Keep lists short and actionable (3-5 items each).',
      input: `Design a ${difficulty} placement portfolio project.\nTarget role: ${targetRole}\nPreferred tech stack: ${stackHint || 'Choose practical modern stack'}\nIdea / domain: ${prompt}`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema
      }
    });
    const raw = (interaction && typeof interaction.output_text === 'string' ? interaction.output_text : '').trim();
    if (!raw) throw new Error('Gemini returned an empty blueprint.');
    const parsed = JSON.parse(raw);
    const arr = (v, max) => (Array.isArray(v) ? v.map((x) => cleanStr(x, 220)).filter(Boolean).slice(0, max) : []);
    sendJson(res, 200, {
      blueprint: {
        title: cleanStr(parsed.title, 100) || 'Custom Portfolio Project',
        difficulty: ['beginner', 'intermediate', 'advanced'].includes(String(parsed.difficulty).toLowerCase())
          ? String(parsed.difficulty).toLowerCase()
          : difficulty,
        estimatedTime: cleanStr(parsed.estimatedTime, 40) || '2–3 weeks',
        problem: cleanStr(parsed.problem, 500),
        techStack: arr(parsed.techStack, 8),
        mvpFeatures: arr(parsed.mvpFeatures, 6),
        bonusFeatures: arr(parsed.bonusFeatures, 5),
        dataModel: arr(parsed.dataModel, 6),
        apiEndpoints: arr(parsed.apiEndpoints, 6),
        interviewQuestions: arr(parsed.interviewQuestions, 5),
        resumeBullets: arr(parsed.resumeBullets, 4)
      }
    });
  } catch (error) {
    const formatted = formatGeminiError(error);
    sendJson(res, formatted.statusCode, { error: formatted.message });
  }
}

async function handleRoleRoadmap(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    sendJson(res, err.statusCode || 400, { error: err.message });
    return;
  }

  const role = cleanStr(body.role, 80);
  if (!role) {
    sendJson(res, 400, { error: 'Please choose or enter an industry role.' });
    return;
  }

  const schema = {
    type: 'object',
    properties: {
      role: { type: 'string' },
      summary: { type: 'string' },
      coreTools: { type: 'array', items: { type: 'string' } },
      phases: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            step: { type: 'string' },
            duration: { type: 'string' },
            topics: { type: 'array', items: { type: 'string' } }
          },
          required: ['step', 'duration', 'topics']
        }
      },
      starterProjects: { type: 'array', items: { type: 'string' } },
      internshipTip: { type: 'string' }
    },
    required: ['role', 'summary', 'coreTools', 'phases', 'starterProjects', 'internshipTip']
  };

  try {
    const ai = await getGeminiClient();
    const interaction = await ai.interactions.create({
      model: GEMINI_MODEL,
      system_instruction:
        'You are a practical engineering career mentor for Indian B.Tech/college students. Generate a clean, up-to-date, beginner-friendly industry roadmap for the requested tech role. Keep everything concise, current, and actionable in simple English with light Hinglish warmth only in internshipTip if natural. Return strict JSON following the schema: 4 phases (each with 3-4 short topics), 6-8 coreTools, 2-3 starterProjects, and a 1-2 sentence internshipTip.',
      input: `Create a basic, current industry roadmap for an engineering student who wants to become a ${role}. Explain what to learn step by step so they can become internship-ready.`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema
      }
    });
    const raw = (interaction && typeof interaction.output_text === 'string' ? interaction.output_text : '').trim();
    if (!raw) throw new Error('Gemini returned an empty roadmap.');
    const parsed = JSON.parse(raw);
    const arr = (v, max, len = 140) => (Array.isArray(v) ? v.map((x) => cleanStr(x, len)).filter(Boolean).slice(0, max) : []);
    const phases = Array.isArray(parsed.phases)
      ? parsed.phases.slice(0, 5).map((p) => ({
          step: cleanStr(p?.step, 80) || 'Learning Phase',
          duration: cleanStr(p?.duration, 40) || '3–4 weeks',
          topics: arr(p?.topics, 5, 110)
        })).filter((p) => p.topics.length)
      : [];
    sendJson(res, 200, {
      roadmap: {
        role: cleanStr(parsed.role, 80) || role,
        summary: cleanStr(parsed.summary, 360),
        coreTools: arr(parsed.coreTools, 10, 48),
        phases,
        starterProjects: arr(parsed.starterProjects, 4, 180),
        internshipTip: cleanStr(parsed.internshipTip, 260)
      }
    });
  } catch (error) {
    const formatted = formatGeminiError(error);
    sendJson(res, formatted.statusCode, { error: formatted.message });
  }
}

module.exports = { handleStudyGuide, handleResumeAssist, handleProjectBlueprint, handleRoleRoadmap };
