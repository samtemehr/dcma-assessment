import { useState, useEffect, useRef } from "react";
import * as d3 from "d3";

const DIMENSIONS = [
  {
    key: "diagnose",
    letter: "D",
    title: "Diagnose",
    subtitle: "Current State Evaluation",
    color: "#1B4965",
    questions: [
      { id: "d1", text: "How well-documented are your current operational workflows?", options: ["Not documented", "Partially documented", "Mostly documented", "Fully documented & reviewed"] },
      { id: "d2", text: "Do you have visibility into field team performance metrics?", options: ["No visibility", "Anecdotal only", "Some reports exist", "Real-time dashboards"] },
      { id: "d3", text: "How are decisions currently made about resource allocation?", options: ["Gut feeling", "Basic spreadsheets", "Data-informed", "Data-driven with analytics"] },
      { id: "d4", text: "What is the state of your internal communication channels?", options: ["Informal / ad hoc", "Email-based", "Centralized but basic", "Integrated platform"] },
      { id: "d5", text: "How do you currently collect feedback from the field?", options: ["We don't", "Occasional surveys", "Regular but manual", "Continuous digital feedback"] },
    ],
  },
  {
    key: "configure",
    letter: "C",
    title: "Configure",
    subtitle: "Platform Design Readiness",
    color: "#5FA8D3",
    questions: [
      { id: "c1", text: "Does your organization have a technology strategy or roadmap?", options: ["None", "Informal ideas", "Documented but outdated", "Active & reviewed regularly"] },
      { id: "c2", text: "How adaptable is your current tech infrastructure to change?", options: ["Rigid / legacy", "Some flexibility", "Modular components", "Cloud-native & scalable"] },
      { id: "c3", text: "Is there alignment between leadership and tech teams on priorities?", options: ["No alignment", "Occasional sync", "Regular coordination", "Fully integrated planning"] },
      { id: "c4", text: "How well does your platform architecture reflect your organizational culture?", options: ["Not at all", "Superficially", "Partially aligned", "Deeply embedded"] },
      { id: "c5", text: "Do you have defined data governance and security policies?", options: ["None", "Basic awareness", "Documented policies", "Enforced & audited"] },
    ],
  },
  {
    key: "mobilize",
    letter: "M",
    title: "Mobilize",
    subtitle: "Team Activation & Change Management",
    color: "#62B6CB",
    questions: [
      { id: "m1", text: "How prepared is your team to adopt new digital tools?", options: ["Highly resistant", "Skeptical", "Open but untrained", "Ready & enthusiastic"] },
      { id: "m2", text: "Do you have internal champions who can drive adoption?", options: ["None identified", "A few informal", "Designated champions", "Trained change agents"] },
      { id: "m3", text: "What training infrastructure exists for new tool rollouts?", options: ["None", "Ad hoc sessions", "Structured program", "Continuous learning platform"] },
      { id: "m4", text: "How does leadership communicate about digital change?", options: ["They don't", "Reactively", "Periodic updates", "Proactive & inspiring"] },
      { id: "m5", text: "Is there a feedback loop for adoption challenges?", options: ["No mechanism", "Informal complaints", "Periodic reviews", "Real-time feedback system"] },
    ],
  },
  {
    key: "assess",
    letter: "A",
    title: "Assess",
    subtitle: "Measurement & Continuous Improvement",
    color: "#BEE9E8",
    questions: [
      { id: "a1", text: "Do you measure the impact of digital initiatives?", options: ["Never", "Occasionally", "Regular reports", "Continuous KPI tracking"] },
      { id: "a2", text: "How often do you iterate on deployed solutions based on data?", options: ["Never", "When problems arise", "Quarterly reviews", "Continuous improvement cycles"] },
      { id: "a3", text: "Is there a defined process for evaluating ROI of technology investments?", options: ["No process", "Informal estimates", "Structured evaluation", "Comprehensive ROI framework"] },
      { id: "a4", text: "How do you benchmark against industry best practices?", options: ["We don't", "Occasionally research", "Periodic benchmarking", "Systematic comparison program"] },
      { id: "a5", text: "Do outcomes feed back into strategic planning?", options: ["No connection", "Loosely referenced", "Formally reported", "Integrated feedback loop"] },
    ],
  },
];

const MATURITY_LEVELS = [
  { min: 0, max: 25, label: "Initial", desc: "Digital transformation is in its earliest stages. Significant foundational work is needed.", tagline: "Foundation Building Required" },
  { min: 26, max: 50, label: "Developing", desc: "Some digital elements exist but lack integration and strategy. Focus on building a coherent roadmap.", tagline: "Strategic Alignment Needed" },
  { min: 51, max: 75, label: "Established", desc: "Solid digital practices are in place. Optimization and deeper integration will unlock the next level.", tagline: "Ready for Optimization" },
  { min: 76, max: 100, label: "Advanced", desc: "Strong digital maturity across dimensions. Focus on innovation, scaling, and continuous refinement.", tagline: "Innovation & Scale" },
];

function RadarChart({ scores, size = 320 }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current || scores.length === 0) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = 50;
    const r = size / 2 - margin;
    const cx = size / 2;
    const cy = size / 2;
    const dims = DIMENSIONS;
    const n = dims.length;
    const angleSlice = (2 * Math.PI) / n;

    // Grid
    const levels = 4;
    for (let l = 1; l <= levels; l++) {
      const lr = (r * l) / levels;
      const pts = dims.map((_, i) => {
        const a = angleSlice * i - Math.PI / 2;
        return [cx + lr * Math.cos(a), cy + lr * Math.sin(a)];
      });
      svg.append("polygon")
        .attr("points", pts.map((p) => p.join(",")).join(" "))
        .attr("fill", "none")
        .attr("stroke", "#1B4965")
        .attr("stroke-opacity", 0.12)
        .attr("stroke-width", 1);
    }

    // Axes
    dims.forEach((d, i) => {
      const a = angleSlice * i - Math.PI / 2;
      const x2 = cx + r * Math.cos(a);
      const y2 = cy + r * Math.sin(a);
      svg.append("line").attr("x1", cx).attr("y1", cy).attr("x2", x2).attr("y2", y2).attr("stroke", "#1B4965").attr("stroke-opacity", 0.15);

      const lx = cx + (r + 28) * Math.cos(a);
      const ly = cy + (r + 28) * Math.sin(a);
      svg.append("text").attr("x", lx).attr("y", ly).attr("text-anchor", "middle").attr("dominant-baseline", "middle")
        .attr("font-size", "13px").attr("font-weight", "700").attr("fill", d.color).attr("font-family", "'DM Sans', sans-serif")
        .text(d.letter);
    });

    // Data polygon
    const dataPoints = scores.map((s, i) => {
      const a = angleSlice * i - Math.PI / 2;
      const val = (s / 100) * r;
      return [cx + val * Math.cos(a), cy + val * Math.sin(a)];
    });

    svg.append("polygon")
      .attr("points", dataPoints.map((p) => p.join(",")).join(" "))
      .attr("fill", "#1B4965")
      .attr("fill-opacity", 0.15)
      .attr("stroke", "#1B4965")
      .attr("stroke-width", 2.5);

    dataPoints.forEach((p, i) => {
      svg.append("circle").attr("cx", p[0]).attr("cy", p[1]).attr("r", 5).attr("fill", dims[i].color).attr("stroke", "#fff").attr("stroke-width", 2);
    });
  }, [scores, size]);

  return <svg ref={svgRef} width={size} height={size} />;
}

function ProgressRing({ value, color, size = 64, stroke = 5 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e8edf2" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.8s ease" }} />
    </svg>
  );
}

export default function DCMAAssessment() {
  const [phase, setPhase] = useState("welcome"); // welcome | quiz | results
  const [orgName, setOrgName] = useState("");
  const [currentDim, setCurrentDim] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [animateIn, setAnimateIn] = useState(true);

  const totalQuestions = DIMENSIONS.reduce((s, d) => s + d.questions.length, 0);
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / totalQuestions) * 100;

  const transition = (fn) => {
    setAnimateIn(false);
    setTimeout(() => { fn(); setAnimateIn(true); }, 250);
  };

  const handleAnswer = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    setTimeout(() => {
      const dim = DIMENSIONS[currentDim];
      if (currentQ < dim.questions.length - 1) {
        transition(() => setCurrentQ(currentQ + 1));
      } else if (currentDim < DIMENSIONS.length - 1) {
        transition(() => { setCurrentDim(currentDim + 1); setCurrentQ(0); });
      } else {
        transition(() => setPhase("results"));
      }
    }, 300);
  };

  const calcDimScore = (dim) => {
    const qs = dim.questions;
    let total = 0;
    let count = 0;
    qs.forEach((q) => {
      if (answers[q.id] !== undefined) {
        total += answers[q.id];
        count++;
      }
    });
    return count === 0 ? 0 : Math.round((total / (count * 3)) * 100);
  };

  const dimScores = DIMENSIONS.map(calcDimScore);
  const overallScore = dimScores.length ? Math.round(dimScores.reduce((a, b) => a + b, 0) / dimScores.length) : 0;
  const maturity = MATURITY_LEVELS.find((l) => overallScore >= l.min && overallScore <= l.max) || MATURITY_LEVELS[0];

  const containerStyle = {
    fontFamily: "'DM Sans', sans-serif",
    minHeight: "100vh",
    background: "linear-gradient(160deg, #f0f5f8 0%, #e3ecf2 40%, #d6e5ef 100%)",
    color: "#1a2a3a",
    padding: 0,
    margin: 0,
  };

  const cardStyle = {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 24px rgba(27,73,101,0.08)",
    maxWidth: "680px",
    margin: "0 auto",
    padding: "48px 40px",
    position: "relative",
    overflow: "hidden",
  };

  const fadeStyle = {
    opacity: animateIn ? 1 : 0,
    transform: animateIn ? "translateY(0)" : "translateY(12px)",
    transition: "opacity 0.25s ease, transform 0.25s ease",
  };

  // Welcome
  if (phase === "welcome") {
    return (
      <div style={containerStyle}>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />
        <div style={{ padding: "60px 20px" }}>
          <div style={cardStyle}>
            <div style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "32px" }}>
                {DIMENSIONS.map((d) => (
                  <div key={d.key} style={{
                    width: "48px", height: "48px", borderRadius: "12px", background: d.color,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: d.key === "assess" ? "#1B4965" : "#fff",
                    fontWeight: 700, fontSize: "20px", fontFamily: "'DM Serif Display', serif",
                  }}>
                    {d.letter}
                  </div>
                ))}
              </div>
              <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "28px", fontWeight: 400, marginBottom: "8px", color: "#1B4965" }}>
                Digital Maturity Assessment
              </h1>
              <p style={{ color: "#5a7a8a", fontSize: "15px", marginBottom: "36px", lineHeight: 1.6 }}>
                Evaluate your organization's digital readiness across four dimensions.<br />
                Takes about 5 minutes · 20 questions · Instant results
              </p>
              <input
                type="text"
                placeholder="Organization name (optional)"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                style={{
                  width: "100%", maxWidth: "340px", padding: "14px 18px", border: "2px solid #e0e8ef",
                  borderRadius: "10px", fontSize: "15px", fontFamily: "'DM Sans', sans-serif",
                  outline: "none", marginBottom: "24px", boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#5FA8D3")}
                onBlur={(e) => (e.target.style.borderColor = "#e0e8ef")}
              />
              <br />
              <button
                onClick={() => transition(() => setPhase("quiz"))}
                style={{
                  background: "#1B4965", color: "#fff", border: "none", borderRadius: "10px",
                  padding: "14px 48px", fontSize: "16px", fontWeight: 600, cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif", transition: "transform 0.15s, box-shadow 0.15s",
                  boxShadow: "0 2px 12px rgba(27,73,101,0.2)",
                }}
                onMouseEnter={(e) => { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 4px 20px rgba(27,73,101,0.3)"; }}
                onMouseLeave={(e) => { e.target.style.transform = ""; e.target.style.boxShadow = "0 2px 12px rgba(27,73,101,0.2)"; }}
              >
                Start Assessment →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz
  if (phase === "quiz") {
    const dim = DIMENSIONS[currentDim];
    const question = dim.questions[currentQ];

    return (
      <div style={containerStyle}>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />
        <div style={{ padding: "40px 20px" }}>
          {/* Progress bar */}
          <div style={{ maxWidth: "680px", margin: "0 auto 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px", color: "#5a7a8a" }}>
              <span style={{ fontWeight: 600, color: dim.color }}>{dim.title} — {dim.subtitle}</span>
              <span>{answeredCount}/{totalQuestions}</span>
            </div>
            <div style={{ background: "#dde6ed", borderRadius: "6px", height: "6px", overflow: "hidden" }}>
              <div style={{ width: `${progress}%`, height: "100%", background: `linear-gradient(90deg, #1B4965, ${dim.color})`, borderRadius: "6px", transition: "width 0.4s ease" }} />
            </div>
            {/* Dimension indicators */}
            <div style={{ display: "flex", gap: "6px", marginTop: "12px" }}>
              {DIMENSIONS.map((d, i) => (
                <div key={d.key} style={{
                  flex: 1, height: "4px", borderRadius: "2px",
                  background: i < currentDim ? d.color : i === currentDim ? `${d.color}66` : "#e0e8ef",
                  transition: "background 0.3s",
                }} />
              ))}
            </div>
          </div>

          <div style={cardStyle}>
            <div style={fadeStyle}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: `${dim.color}15`, padding: "6px 14px", borderRadius: "8px", marginBottom: "24px",
              }}>
                <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", color: dim.color, fontWeight: 700 }}>{dim.letter}</span>
                <span style={{ fontSize: "13px", color: dim.color, fontWeight: 600 }}>Question {currentQ + 1} of {dim.questions.length}</span>
              </div>

              <h2 style={{ fontSize: "20px", fontWeight: 600, lineHeight: 1.5, marginBottom: "32px", color: "#1a2a3a" }}>
                {question.text}
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {question.options.map((opt, idx) => {
                  const isSelected = answers[question.id] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(question.id, idx)}
                      style={{
                        display: "flex", alignItems: "center", gap: "14px",
                        padding: "16px 20px", border: `2px solid ${isSelected ? dim.color : "#e4eaf0"}`,
                        borderRadius: "12px", background: isSelected ? `${dim.color}10` : "#fff",
                        cursor: "pointer", textAlign: "left", fontSize: "15px",
                        fontFamily: "'DM Sans', sans-serif", color: "#1a2a3a",
                        transition: "all 0.15s ease",
                      }}
                      onMouseEnter={(e) => { if (!isSelected) { e.currentTarget.style.borderColor = `${dim.color}88`; e.currentTarget.style.background = `${dim.color}06`; } }}
                      onMouseLeave={(e) => { if (!isSelected) { e.currentTarget.style.borderColor = "#e4eaf0"; e.currentTarget.style.background = "#fff"; } }}
                    >
                      <div style={{
                        width: "28px", height: "28px", borderRadius: "50%", flexShrink: 0,
                        border: `2px solid ${isSelected ? dim.color : "#c8d4de"}`,
                        background: isSelected ? dim.color : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#fff", fontSize: "12px", fontWeight: 700,
                        transition: "all 0.15s",
                      }}>
                        {isSelected && "✓"}
                      </div>
                      <span style={{ fontWeight: isSelected ? 600 : 400 }}>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results
  return (
    <div style={containerStyle}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />
      <div style={{ padding: "40px 20px" }}>
        <div style={{ ...cardStyle, maxWidth: "760px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "#5FA8D3", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "8px" }}>
              Assessment Complete
            </p>
            <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", fontWeight: 400, color: "#1B4965", marginBottom: "4px" }}>
              {orgName ? `${orgName} — ` : ""}Digital Maturity Report
            </h1>
          </div>

          {/* Overall score */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: "32px",
            background: "linear-gradient(135deg, #1B4965 0%, #2a5f7a 100%)", borderRadius: "16px",
            padding: "32px", marginBottom: "32px", color: "#fff",
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "56px", fontWeight: 700, lineHeight: 1 }}>{overallScore}</div>
              <div style={{ fontSize: "13px", opacity: 0.7, marginTop: "4px" }}>out of 100</div>
            </div>
            <div style={{ width: "1px", height: "60px", background: "rgba(255,255,255,0.2)" }} />
            <div>
              <div style={{ fontSize: "20px", fontWeight: 700 }}>{maturity.label}</div>
              <div style={{ fontSize: "14px", opacity: 0.8, marginTop: "2px" }}>{maturity.tagline}</div>
              <div style={{ fontSize: "13px", opacity: 0.65, marginTop: "8px", maxWidth: "320px", lineHeight: 1.5 }}>{maturity.desc}</div>
            </div>
          </div>

          {/* Radar + dimension scores */}
          <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", justifyContent: "center", marginBottom: "32px" }}>
            <RadarChart scores={dimScores} size={280} />
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", justifyContent: "center", flex: "1", minWidth: "240px" }}>
              {DIMENSIONS.map((dim, i) => (
                <div key={dim.key} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{ position: "relative", width: "52px", height: "52px", flexShrink: 0 }}>
                    <ProgressRing value={dimScores[i]} color={dim.color} size={52} stroke={4} />
                    <div style={{
                      position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "13px", fontWeight: 700, color: dim.color,
                    }}>
                      {dimScores[i]}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "14px" }}>{dim.letter} — {dim.title}</div>
                    <div style={{ fontSize: "12px", color: "#7a8ea0" }}>{dim.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div style={{ borderTop: "1px solid #e8edf2", paddingTop: "28px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px", color: "#1B4965" }}>Key Recommendations</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {DIMENSIONS
                .map((dim, i) => ({ dim, score: dimScores[i] }))
                .sort((a, b) => a.score - b.score)
                .slice(0, 2)
                .map(({ dim, score }) => (
                  <div key={dim.key} style={{
                    padding: "16px 20px", background: `${dim.color}08`, border: `1px solid ${dim.color}20`,
                    borderRadius: "12px",
                  }}>
                    <div style={{ fontWeight: 600, fontSize: "14px", color: dim.color, marginBottom: "4px" }}>
                      Prioritize: {dim.title} (Score: {score}/100)
                    </div>
                    <div style={{ fontSize: "13px", color: "#5a7a8a", lineHeight: 1.5 }}>
                      {score < 25 && `Your ${dim.title.toLowerCase()} capabilities need foundational investment. Start with basic processes and documentation before introducing digital tools.`}
                      {score >= 25 && score < 50 && `You have some ${dim.title.toLowerCase()} practices in place. Focus on systematizing and connecting existing efforts into a coherent approach.`}
                      {score >= 50 && score < 75 && `Good progress in ${dim.title.toLowerCase()}. Look for integration opportunities and advanced tooling to reach the next level.`}
                      {score >= 75 && `Strong ${dim.title.toLowerCase()} maturity. Consider sharing best practices and exploring innovative approaches to maintain your edge.`}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Retake */}
          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <button
              onClick={() => { setPhase("welcome"); setAnswers({}); setCurrentDim(0); setCurrentQ(0); setOrgName(""); }}
              style={{
                background: "transparent", border: "2px solid #1B4965", borderRadius: "10px",
                padding: "12px 36px", fontSize: "14px", fontWeight: 600, color: "#1B4965",
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Retake Assessment
            </button>
            <p style={{ fontSize: "12px", color: "#9aacb8", marginTop: "16px" }}>
              Built on the DCMA Framework · github.com/samtemehr/dcma-assessment
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
