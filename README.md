<h1 align="center">
  <br />
  DCMA Assessment Tool
  <br />
</h1>

<p align="center">
  <strong>Evaluate your organization's digital maturity across four dimensions</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react" />
  <img src="https://img.shields.io/badge/Node.js-20-339933?style=flat&logo=nodedotjs&logoColor=fff" />
  <img src="https://img.shields.io/badge/D3.js-7-F9A03C?style=flat&logo=d3dotjs" />
  <img src="https://img.shields.io/badge/SQLite-3-003B57?style=flat&logo=sqlite" />
  <img src="https://img.shields.io/badge/Docker-ready-2496ED?style=flat&logo=docker&logoColor=fff" />
  <img src="https://img.shields.io/github/license/samtemehr/dcma-assessment" />
</p>

---

## What is DCMA?

**DCMA** (Diagnose → Configure → Mobilize → Assess) is a proprietary consulting framework for guiding digital transformation in mission-driven organizations — especially those operating large field networks.

```
  Diagnose          Configure         Mobilize           Assess
  ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
  │ Evaluate  │ ───▶ │ Design   │ ───▶ │ Train &  │ ───▶ │ Measure  │
  │ current   │      │ platform │      │ activate │      │ outcomes │
  │ state     │      │ to fit   │      │ teams    │      │ iterate  │
  │           │      │ culture  │      │          │      │          │
  └──────────┘      └──────────┘      └──────────┘      └──────────┘
```

This tool is the **first step** — it helps organizations understand where they stand before beginning a transformation engagement.

---

## Features

- **20-question assessment** across four DCMA dimensions
- **Animated transitions** between questions with progress tracking
- **D3-powered radar chart** visualizing dimension scores
- **Per-dimension progress rings** with individual breakdowns
- **Maturity scoring** with four levels: Initial → Developing → Established → Advanced
- **Prioritized recommendations** based on lowest-scoring dimensions
- **REST API** for persisting results with SQLite storage
- **Docker-ready** with compose for one-command deployment

---

## Quick Start

### Option 1: Docker (recommended)

```bash
git clone https://github.com/samtemehr/dcma-assessment.git
cd dcma-assessment
docker compose up
```

Open [http://localhost:3000](http://localhost:3000)

### Option 2: Manual

```bash
git clone https://github.com/samtemehr/dcma-assessment.git
cd dcma-assessment

# Install all dependencies
npm run install:all

# Run both client and server
npm run dev
```

- Client: [http://localhost:3000](http://localhost:3000)
- API: [http://localhost:4000/api/health](http://localhost:4000/api/health)

---

## Project Structure

```
dcma-assessment/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── DCMAAssessment.jsx   # Main assessment component
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── Dockerfile
├── server/                 # Node.js/Express API
│   ├── src/
│   │   └── index.js        # REST API with SQLite
│   └── Dockerfile
├── docker-compose.yml
├── .github/workflows/ci.yml
└── README.md
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/assessments` | Save assessment results |
| `GET` | `/api/assessments/:id` | Retrieve a specific assessment |
| `GET` | `/api/assessments` | List recent assessments |
| `GET` | `/api/health` | Health check |

### Save Assessment

```bash
curl -X POST http://localhost:4000/api/assessments \
  -H "Content-Type: application/json" \
  -d '{
    "orgName": "Example Org",
    "answers": {"d1": 2, "d2": 1},
    "dimScores": [60, 45, 30, 55],
    "overallScore": 48,
    "maturityLevel": "Developing"
  }'
```

---

## Maturity Levels

| Score | Level | Description |
|-------|-------|-------------|
| 0–25 | **Initial** | Foundational work needed across dimensions |
| 26–50 | **Developing** | Some digital elements exist but lack integration |
| 51–75 | **Established** | Solid practices in place, ready for optimization |
| 76–100 | **Advanced** | Strong maturity, focus on innovation & scaling |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, D3.js, Vite |
| Backend | Node.js, Express |
| Database | SQLite (better-sqlite3) |
| Infra | Docker, GitHub Actions CI |

---

## Roadmap

- [ ] PDF export of assessment reports
- [ ] Historical comparison (track progress over time)
- [ ] Team assessments with aggregated scoring
- [ ] Custom question sets per industry
- [ ] Dashboard for consultants to manage client assessments

---

## About the Author

**Mehdi Karimzad** — Digital Ecosystem Consultant specializing in mission-driven organizations with large field networks. 10+ years building platforms serving 50,000+ users.

- [LinkedIn](https://www.linkedin.com/in/samtemehr/)
- [GitHub](https://github.com/samtemehr)

---

## License

[MIT](LICENSE)
