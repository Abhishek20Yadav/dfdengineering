# dfdengineering – Placement Studio

A placement-preparation workspace for engineering students: follow a year-wise roadmap, practise DSA and core subjects, plan projects, build a resume and ask an AI study guide, all in one place.

## Live links

| Service | URL |
| --- | --- |
| Website (Vercel) | https://dfdengineering-5dc6.vercel.app |
| Backend (Render) | https://dfdengineering-7m22.onrender.com |

> The API runs on a free Render instance that sleeps when idle, so the first sign-in or AI request may be slow.

## Features

- **Learning roadmap** – milestones for all four years, plus AI-generated roadmaps for a target role
- **DSA lab** – staged topic checklist, practice platforms and tips
- **Project lab** – ready-made project ideas, a project tracker and an AI project blueprint generator
- **Core subjects** – DBMS & SQL, OOP, Operating Systems and Computer Networks
- **Resume builder** – live preview, three templates (classic, modern, minimal) and AI writing help
- **AI study guide** – placement mentor chat powered by Google Gemini
- **Accounts** – email and password sign-in that saves progress, resumes and projects

## Tech stack

| Part | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, CSS |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose |
| Authentication | JWT, bcryptjs |
| AI | Google Gemini (`@google/genai`) |
| Hosting | Vercel (frontend), Render (backend) |

## Run locally

You need **Node.js 22.12 or newer** and a MongoDB database, either local or on MongoDB Atlas.

1. Clone the repository and install everything:

   ```bash
   git clone https://github.com/Abhishek20Yadav/dfdengineering.git
   cd dfdengineering
   npm run setup
   ```

2. Copy `server/.env.example` to `server/.env` and fill in the values:

   | Variable | Required | Purpose |
   | --- | --- | --- |
   | `MONGODB_URI` | Yes | MongoDB connection string |
   | `JWT_SECRET` | Yes | Long random text used to sign login tokens |
   | `GEMINI_API_KEY` | For AI features | Google Gemini API key |
   | `GEMINI_MODEL` | No | Overrides the default model, `gemini-helium` |

   Never commit `server/.env`.

3. Start the client and server together:

   ```bash
   npm run dev
   ```

   Open http://localhost:5173. The API runs on port 5000.

## Scripts

Run these from the project root.

| Command | What it does |
| --- | --- |
| `npm run setup` | Installs root, server and client dependencies |
| `npm run dev` | Starts the client and server for development |
| `npm run build` | Installs dependencies and builds the client |
| `npm start` | Starts the server, which also serves the built client |

## Project structure

```text
dfdengineering/
├── client/
│   ├── public/          Images
│   ├── src/
│   │   ├── components/  Layout and sign-in components
│   │   ├── legacy/      Page content and logic
│   │   ├── services/    API calls
│   │   └── styles/      CSS
│   └── vercel.json      Forwards /api requests to Render
└── server/
    ├── config/          Database connection
    ├── controllers/     Request handlers
    ├── middleware/      Authentication and error handling
    ├── models/          User, Resume and Project
    ├── routes/          API routes
    ├── services/        Gemini client
    └── utils/           Shared helpers
```

## API

Routes marked 🔒 need an `Authorization: Bearer <token>` header.

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in |
| GET, PATCH | `/api/me` 🔒 | Read or update the profile and progress |
| GET | `/api/resumes` 🔒 | List saved resumes |
| PUT, DELETE | `/api/resumes/:id` 🔒 | Save or delete a resume |
| GET | `/api/projects` 🔒 | List tracked projects |
| PUT, DELETE | `/api/projects/:id` 🔒 | Save or delete a project |
| POST | `/api/study-guide` | Ask the AI study guide |
| POST | `/api/resume-assist` | Improve resume text with AI |
| POST | `/api/project-blueprint` | Generate a project plan |
| POST | `/api/role-roadmap` | Generate a roadmap for a role |

## Deployment

**Backend (Render web service)**

- Build command: `npm run build`
- Start command: `npm start`
- Environment variables: the ones listed above
- Allow Render's outbound IP addresses in MongoDB Atlas under Network Access

**Frontend (Vercel)**

- Root directory: `client`
- Framework preset: Vite
- If the Render URL changes, update it in `client/vercel.json`

## Author

[Abhishek Yadav](https://github.com/Abhishek20Yadav)
