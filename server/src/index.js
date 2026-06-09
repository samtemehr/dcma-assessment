import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import { v4 as uuidv4 } from "uuid";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Database setup
const db = new Database(join(__dirname, "..", "data", "assessments.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS assessments (
    id TEXT PRIMARY KEY,
    org_name TEXT,
    answers TEXT NOT NULL,
    dim_scores TEXT NOT NULL,
    overall_score INTEGER NOT NULL,
    maturity_level TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  )
`);

// Save assessment
app.post("/api/assessments", (req, res) => {
  const { orgName, answers, dimScores, overallScore, maturityLevel } = req.body;

  if (!answers || !dimScores || overallScore === undefined) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const id = uuidv4();
  const stmt = db.prepare(
    "INSERT INTO assessments (id, org_name, answers, dim_scores, overall_score, maturity_level) VALUES (?, ?, ?, ?, ?, ?)"
  );

  stmt.run(id, orgName || null, JSON.stringify(answers), JSON.stringify(dimScores), overallScore, maturityLevel);
  res.status(201).json({ id, message: "Assessment saved" });
});

// Get assessment by ID
app.get("/api/assessments/:id", (req, res) => {
  const row = db.prepare("SELECT * FROM assessments WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });

  res.json({
    ...row,
    answers: JSON.parse(row.answers),
    dim_scores: JSON.parse(row.dim_scores),
  });
});

// List recent assessments
app.get("/api/assessments", (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 20, 100);
  const rows = db.prepare("SELECT id, org_name, overall_score, maturity_level, created_at FROM assessments ORDER BY created_at DESC LIMIT ?").all(limit);
  res.json(rows);
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`DCMA Assessment API running on port ${PORT}`);
});
