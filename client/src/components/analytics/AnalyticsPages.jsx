import React, { useEffect, useMemo, useRef, useState } from "react";
import { Award, BarChart3, BookOpen, Calculator, Plus, Target, Trash2, TrendingDown, TrendingUp, Upload } from "lucide-react";
import { useToast } from "../ui/ToastContext";

const semesters = ["Sem 1", "Sem 2", "Sem 3", "Sem 4"];
const gpaValues = [7.4, 7.9, 8.2, 8.4];
const classAverage = [7.2, 7.5, 7.8, 8.0];
const subjectColors = ["#8BAF8B", "#6B8FBF", "#D4896A", "#9B8EB8", "#C4924A"];
const subjectLabels = ["CS401", "CS402", "CS403", "CS404", "CS405"];

function useChart(canvasRef, createConfig) {
  const chartRef = useRef(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    let retryId;

    const initChart = () => {
      if (initializedRef.current || !canvasRef.current) return;
      if (!window.Chart) {
        retryId = window.setTimeout(initChart, 120);
        return;
      }

      chartRef.current = new window.Chart(canvasRef.current, createConfig());
      initializedRef.current = true;
    };

    initChart();

    return () => {
      window.clearTimeout(retryId);
      chartRef.current?.destroy();
      chartRef.current = null;
      initializedRef.current = false;
    };
  }, [canvasRef, createConfig]);
}

function PageShell({ eyebrow, title, description, children }) {
  return (
    <section className="analytics-page fade-up">
      <div className="analytics-page-header">
        <p className="analytics-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </section>
  );
}

function FeatureCard({ children, className = "", delay = 0 }) {
  return (
    <div className={`analytics-card fade-up ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

function StatCard({ label, value, meta, icon: Icon, delay }) {
  return (
    <FeatureCard className="analytics-stat-card" delay={delay}>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        {meta && <span>{meta}</span>}
      </div>
      {Icon && (
        <div className="analytics-stat-icon">
          <Icon className="h-5 w-5" />
        </div>
      )}
    </FeatureCard>
  );
}

function chartBaseOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#2D2A26",
        bodyColor: "#2D2A26",
        borderColor: "#E8E0D0",
        borderWidth: 1,
        displayColors: true,
      },
      legend: {
        labels: {
          color: "#7A7166",
          font: { family: "DM Sans", size: 12 },
          usePointStyle: true,
        },
      },
    },
    scales: {
      x: {
        grid: { color: "#F5F2ED" },
        ticks: { color: "#7A7166", font: { family: "DM Sans" } },
      },
      y: {
        grid: { color: "#F5F2ED" },
        ticks: { color: "#7A7166", font: { family: "DM Sans" } },
      },
    },
  };
}

export function GpaTrend() {
  const canvasRef = useRef(null);
  const config = useMemo(() => () => ({
    type: "line",
    data: {
      labels: semesters,
      datasets: [
        {
          label: "Your GPA",
          data: gpaValues,
          borderColor: "#8BAF8B",
          backgroundColor: "rgba(139,175,139,0.12)",
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointBorderWidth: 2,
          pointBorderColor: "#fff",
          pointBackgroundColor: "#8BAF8B",
        },
        {
          label: "Class Average",
          data: classAverage,
          borderColor: "#6B8FBF",
          borderDash: [7, 5],
          fill: false,
          tension: 0.4,
          pointRadius: 6,
          pointBorderWidth: 2,
          pointBorderColor: "#fff",
          pointBackgroundColor: "#6B8FBF",
        },
      ],
    },
    options: {
      ...chartBaseOptions(),
      scales: {
        ...chartBaseOptions().scales,
        y: { ...chartBaseOptions().scales.y, min: 6, max: 10 },
      },
    },
  }), []);
  useChart(canvasRef, config);

  const rows = [
    ["Sem 1", "7.4", "7.40", "#22", "base"],
    ["Sem 2", "7.9", "7.66", "#18", "up"],
    ["Sem 3", "8.2", "7.84", "#14", "up"],
    ["Sem 4", "8.4", "8.10", "#12", "up", true],
  ];

  return (
    <PageShell eyebrow="Analytics" title="GPA Trend" description="Track semester GPA movement against the class average.">
      <div className="analytics-stat-grid">
        <StatCard label="Current GPA" value="8.4" meta="+1.0 vs Sem 1" icon={TrendingUp} delay={0} />
        <StatCard label="CGPA" value="8.10" meta="Cumulative" icon={Award} delay={0.05} />
        <StatCard label="Best Semester GPA" value="8.4" meta="Semester 4" icon={BookOpen} delay={0.1} />
        <StatCard label="Target GPA" value="9.0" meta="User-defined" icon={Target} delay={0.15} />
      </div>

      <FeatureCard className="analytics-chart-card">
        <div className="analytics-card-title">
          <h3>GPA Performance</h3>
          <span>Sem 1 - Sem 4</span>
        </div>
        <div className="analytics-chart-wrap">
          <canvas ref={canvasRef} aria-label="GPA trend chart" />
        </div>
      </FeatureCard>

      <FeatureCard>
        <h3 className="analytics-section-title">Semester Breakdown</h3>
        <div className="analytics-table-wrap">
          <table className="analytics-table">
            <thead>
              <tr><th>Semester</th><th>GPA</th><th>CGPA</th><th>Class Rank</th><th>Trend</th></tr>
            </thead>
            <tbody>
              {rows.map(([sem, gpa, cgpa, rank, trend, current]) => (
                <tr key={sem}>
                  <td>{sem} {current && <span className="soft-badge sage">Current</span>}</td>
                  <td>{gpa}</td>
                  <td>{cgpa}</td>
                  <td>{rank}</td>
                  <td className={trend === "up" ? "trend-up" : trend === "down" ? "trend-down" : ""}>
                    {trend === "up" ? "↑ Improvement" : trend === "down" ? "↓ Drop" : "Baseline"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FeatureCard>
    </PageShell>
  );
}

export function RankPercentile() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setAnimate(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  const percentileRows = [
    ["Class Percentile", 82.4, "#8BAF8B"],
    ["Department Percentile", 84.1, "#6B8FBF"],
    ["University Percentile", 79.3, "#D4896A"],
  ];
  const subjectRanks = [
    ["#4", "Data Mining", "CS401", 94, "Top 6%", "#8BAF8B"],
    ["#9", "Cloud Computing", "CS402", 87, "Top 13%", "#6B8FBF"],
    ["#12", "Compiler Design", "CS403", 82, "Top 18%", "#D4896A"],
    ["#17", "AI Foundations", "CS404", 75, "Top 25%", "#9B8EB8"],
    ["#21", "Cyber Security", "CS405", 69, "Top 31%", "#C4924A"],
  ];

  return (
    <PageShell eyebrow="Analytics" title="Rank & Percentile" description="See where your performance stands across class, department, and university.">
      <div className="rank-hero fade-up">
        <div>
          <span className="rank-number">#12</span>
          <div className="rank-badges">
            <span className="soft-badge amber">Top 20%</span>
            <span className="soft-badge blue">CGPA 8.1+</span>
            <span className="soft-badge sage">Rising Trend</span>
          </div>
        </div>
        <div className="rank-copy">
          <strong>Class Rank #12 of 68</strong>
          <span>Top 17.6% of class</span>
          <span>Department rank #34 of 214</span>
        </div>
      </div>

      <FeatureCard>
        <h3 className="analytics-section-title">Percentile Position</h3>
        <div className="percentile-list">
          {percentileRows.map(([label, value, color]) => (
            <div className="percentile-row" key={label}>
              <div><span>{label}</span><strong>{value}%</strong></div>
              <div className="percentile-track">
                <span style={{ width: animate ? `${value}%` : 0, backgroundColor: color }} />
              </div>
            </div>
          ))}
        </div>
      </FeatureCard>

      <div className="analytics-two-col">
        <FeatureCard>
          <h3 className="analytics-section-title">Subject-wise Rank</h3>
          <div className="rank-list">
            {subjectRanks.map(([rank, name, code, value, top, color]) => (
              <div className="rank-list-row" key={code}>
                <strong>{rank}</strong>
                <div><span>{name}</span><small>{code}</small></div>
                <div className="mini-track"><span style={{ width: animate ? `${value}%` : 0, backgroundColor: color }} /></div>
                <em style={{ color }}>{top}</em>
              </div>
            ))}
          </div>
        </FeatureCard>

        <FeatureCard>
          <h3 className="analytics-section-title">Top 3 in Class</h3>
          <div className="leaderboard">
            {[
              ["🥇", "Meera Sharma", "9.4"],
              ["🥈", "Dev Patel", "9.1"],
              ["🥉", "Riya Menon", "8.9"],
              ["", "You (Aryan)", "8.4"],
            ].map(([medal, name, gpa], index) => (
              <div className={index === 3 ? "is-you" : ""} key={name}>
                <span>{medal || "#4"}</span>
                <strong>{name}</strong>
                <em>{gpa}</em>
              </div>
            ))}
          </div>
        </FeatureCard>
      </div>
    </PageShell>
  );
}

export function GpaCalculator() {
  const [form, setForm] = useState({ current: 8.1, target: 9.0, completed: 78, total: 160 });
  const [subjects, setSubjects] = useState([
    { id: 1, name: "Soft Skills Lab", credits: 2, maxMarks: 100 },
    { id: 2, name: "Mini Project", credits: 3, maxMarks: 100 },
  ]);

  const remaining = Math.max(Number(form.total) - Number(form.completed), 0);
  const neededRaw = remaining > 0
    ? ((Number(form.target) * Number(form.total)) - (Number(form.current) * Number(form.completed))) / remaining
    : 10;
  const needed = Math.min(Math.max(neededRaw, 0), 10);
  const status = neededRaw > 10
    ? ["Not achievable this year", "purple"]
    : needed <= 7.5
      ? ["Achievable!", "green"]
      : needed <= 9
        ? ["Ambitious but doable", "amber"]
        : ["Very challenging", "red"];

  const updateForm = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const updateSubject = (id, key, value) => {
    setSubjects((prev) => prev.map((item) => item.id === id ? { ...item, [key]: value } : item));
  };

  return (
    <PageShell eyebrow="Planning" title="Target GPA Calculator" description="Estimate the average GPA needed across remaining credits.">
      <FeatureCard className="calculator-card">
        <div className="calculator-grid">
          {[
            ["current", "Current CGPA"],
            ["target", "Target CGPA"],
            ["completed", "Credits Completed So Far"],
            ["total", "Total Credits in Program"],
          ].map(([key, label]) => (
            <label key={key} className="analytics-field">
              <span>{label}</span>
              <input type="number" value={form[key]} onChange={(event) => updateForm(key, event.target.value)} />
            </label>
          ))}
        </div>

        <div className="subject-rows">
          <div className="subject-row subject-row-head">
            <span>Subject</span><span>Credits</span><span>Max Marks</span><span></span>
          </div>
          {subjects.map((subject) => (
            <div className="subject-row" key={subject.id}>
              <input value={subject.name} onChange={(event) => updateSubject(subject.id, "name", event.target.value)} />
              <input type="number" value={subject.credits} onChange={(event) => updateSubject(subject.id, "credits", event.target.value)} />
              <input type="number" value={subject.maxMarks} onChange={(event) => updateSubject(subject.id, "maxMarks", event.target.value)} />
              <button type="button" onClick={() => setSubjects((prev) => prev.filter((item) => item.id !== subject.id))}>
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            className="add-subject-button"
            onClick={() => setSubjects((prev) => [...prev, { id: Date.now(), name: "New Subject", credits: 3, maxMarks: 100 }])}
          >
            <Plus className="h-4 w-4" /> Add subject
          </button>
        </div>

        <div className="needed-box">
          <div>
            <span>You need an average GPA of</span>
            <strong>{needed.toFixed(2)}</strong>
          </div>
          <span className={`status-tag ${status[1]}`}>{status[0]}</span>
        </div>
      </FeatureCard>
    </PageShell>
  );
}

function getGrade(total) {
  if (total >= 90) return ["A+", "green"];
  if (total >= 80) return ["A", "green"];
  if (total >= 70) return ["B+", "blue"];
  if (total >= 60) return ["B", "blue"];
  if (total >= 50) return ["C+", "amber"];
  if (total >= 40) return ["C", "amber"];
  return ["F", "red"];
}

export function AdminBulkMarks() {
  const { success } = useToast();
  const [subject, setSubject] = useState("CS401");
  const [rows, setRows] = useState([
    { id: 1, roll: "22CS001", name: "Aryan Mehta", internal: 34, external: 50 },
    { id: 2, roll: "22CS014", name: "Riya Menon", internal: 36, external: 54 },
    { id: 3, roll: "22CS027", name: "Dev Patel", internal: 31, external: 45 },
  ]);

  const totals = rows.map((row) => Number(row.internal) + Number(row.external));
  const avg = totals.length ? totals.reduce((sum, value) => sum + value, 0) / totals.length : 0;
  const passRate = totals.length ? (totals.filter((value) => value >= 40).length / totals.length) * 100 : 0;
  const updateRow = (id, key, value) => setRows((prev) => prev.map((row) => row.id === id ? { ...row, [key]: value } : row));

  return (
    <PageShell eyebrow="Admin" title="Bulk Marks Entry" description="Upload or manually enter marks for a selected subject.">
      <FeatureCard>
        <div className="bulk-topbar">
          <label className="analytics-field">
            <span>Subject</span>
            <select value={subject} onChange={(event) => setSubject(event.target.value)}>
              {subjectLabels.map((code) => <option key={code}>{code}</option>)}
            </select>
          </label>
        </div>

        <button type="button" className="upload-zone" onClick={() => success("✓ CSV uploaded — 68 students loaded")}>
          <Upload className="h-8 w-8" />
          <strong>Drop CSV / Excel file here or click to browse</strong>
          <span>Format: Roll No, Student Name, Internal Marks, External Marks</span>
        </button>

        <div className="analytics-table-wrap">
          <table className="analytics-table marks-table">
            <thead>
              <tr><th>Roll No</th><th>Student Name</th><th>Internal (max 40)</th><th>External (max 60)</th><th>Total</th><th>Grade</th></tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const total = Number(row.internal) + Number(row.external);
                const [grade, variant] = getGrade(total);
                return (
                  <tr key={row.id}>
                    <td>{row.roll}</td>
                    <td>{row.name}</td>
                    <td><input type="number" value={row.internal} onChange={(event) => updateRow(row.id, "internal", event.target.value)} /></td>
                    <td><input type="number" value={row.external} onChange={(event) => updateRow(row.id, "external", event.target.value)} /></td>
                    <td>{total}</td>
                    <td><span className={`grade-pill ${variant}`}>{grade}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="bulk-actions">
          <button type="button" className="outline-button" onClick={() => setRows((prev) => [...prev, { id: Date.now(), roll: "22CS0--", name: "New Student", internal: 0, external: 0 }])}>+ Add Student</button>
          <button type="button" className="outline-button">Auto-calculate Grades</button>
          <button type="button" className="outline-button">Export CSV</button>
          <button type="button" className="primary-sage-button" onClick={() => success("✓ Results published! Students notified.")}>Publish Results</button>
        </div>
      </FeatureCard>

      <div className="analytics-stat-grid">
        <StatCard label="Class Average" value={avg.toFixed(1)} delay={0} />
        <StatCard label="Highest Mark" value={Math.max(...totals).toString()} delay={0.05} />
        <StatCard label="Lowest Mark" value={Math.min(...totals).toString()} delay={0.1} />
        <StatCard label="Pass Rate" value={`${passRate.toFixed(0)}%`} delay={0.15} />
      </div>
    </PageShell>
  );
}

export function SubjectAnalytics({ userRole }) {
  const barRef = useRef(null);
  const doughnutRef = useRef(null);
  const [activeBatch, setActiveBatch] = useState("All Batches");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setAnimate(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  useChart(barRef, useMemo(() => () => ({
    type: "bar",
    data: {
      labels: subjectLabels,
      datasets: [
        { label: userRole === "admin" ? "Batch Marks" : "Your Marks", data: [86, 78, 91, 74, 82], backgroundColor: subjectColors, borderRadius: 6 },
        { label: "Class Average", data: [74, 72, 78, 70, 76], backgroundColor: "rgba(180,180,180,0.3)", borderRadius: 6 },
      ],
    },
    options: {
      ...chartBaseOptions(),
      scales: { ...chartBaseOptions().scales, y: { ...chartBaseOptions().scales.y, min: 0, max: 100 } },
      plugins: { ...chartBaseOptions().plugins, legend: { position: "bottom", labels: chartBaseOptions().plugins.legend.labels } },
    },
  }), [userRole]));

  useChart(doughnutRef, useMemo(() => () => ({
    type: "doughnut",
    data: {
      labels: ["A+/A", "B+/B", "C+/C", "F"],
      datasets: [{ data: [28, 38, 26, 8], backgroundColor: ["#8BAF8B", "#6B8FBF", "#C4924A", "#B85C5C"], borderWidth: 0 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: {
        legend: { position: "bottom", labels: { usePointStyle: true, color: "#7A7166", font: { family: "DM Sans", size: 12 } } },
        tooltip: {
          backgroundColor: "#fff",
          titleColor: "#2D2A26",
          bodyColor: "#2D2A26",
          borderColor: "#E8E0D0",
          borderWidth: 1,
          callbacks: { label: (context) => `${context.label}: ${context.raw}% of students` },
        },
      },
    },
  }), []));

  const averages = [
    ["Data Mining", 74, "#8BAF8B"],
    ["Cloud Computing", 72, "#6B8FBF"],
    ["Compiler Design", 78, "#D4896A"],
    ["AI Foundations", 70, "#9B8EB8"],
    ["Cyber Security", 76, "#C4924A"],
  ];
  const passFail = [
    ["CS401", 92, 8, "#8BAF8B"],
    ["CS402", 88, 12, "#6B8FBF"],
    ["CS403", 94, 6, "#D4896A"],
    ["CS404", 84, 16, "#9B8EB8"],
    ["CS405", 90, 10, "#C4924A"],
  ];

  return (
    <PageShell eyebrow="Analytics" title="Subject Performance Analytics" description="Compare marks, averages, and grade distribution by subject.">
      <div className="filter-chips">
        {["All Batches", "22CS", "21CS", "20CS"].map((chip) => (
          <button key={chip} type="button" className={activeBatch === chip ? "is-active" : ""} onClick={() => setActiveBatch(chip)}>
            {chip}
          </button>
        ))}
      </div>

      <FeatureCard className="analytics-chart-card">
        <div className="analytics-card-title"><h3>Marks vs Class Average</h3><span>{activeBatch}</span></div>
        <div className="analytics-chart-wrap"><canvas ref={barRef} aria-label="Subject marks bar chart" /></div>
      </FeatureCard>

      <div className="analytics-two-col">
        <FeatureCard>
          <h3 className="analytics-section-title">Subject-wise Average</h3>
          <div className="average-list">
            {averages.map(([name, value, color]) => (
              <div className="average-row" key={name}>
                <span>{name}</span>
                <div><i style={{ width: animate ? `${value}%` : 0, backgroundColor: color }} /></div>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </FeatureCard>

        <FeatureCard>
          <h3 className="analytics-section-title">Pass/Fail Ratio</h3>
          <div className="ratio-list">
            {passFail.map(([code, pass, fail, color]) => (
              <div className="ratio-row" key={code}>
                <span>{code}</span>
                <div>
                  <i style={{ width: `${pass}%`, backgroundColor: color }}>{pass}%</i>
                  <b style={{ width: `${fail}%` }}>{fail}%</b>
                </div>
              </div>
            ))}
          </div>
        </FeatureCard>
      </div>

      <FeatureCard className="analytics-chart-card doughnut-card">
        <div className="analytics-card-title"><h3>Grade Distribution</h3><span>Percentages</span></div>
        <div className="analytics-chart-wrap doughnut-wrap"><canvas ref={doughnutRef} aria-label="Grade distribution doughnut chart" /></div>
      </FeatureCard>
    </PageShell>
  );
}
