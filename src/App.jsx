import { useState, useEffect } from 'react';
import {
  Terminal,
  Rocket,
  GitBranch,
  Container,
  Cloud,
  Activity,
  CheckCircle2,
  Loader2,
  Clock,
  Play,
  RotateCcw,
  Sparkles,
  Server,
  ShieldCheck,
  KeyRound,
  Database,
  Upload,
  Download,
} from 'lucide-react';

const INITIAL_STAGES = [
  {
    id: 'commit',
    name: 'Source & Lint',
    tool: 'Git / ESLint',
    duration: 900,
    log: '[git] Checked out main @ 4f8a9c2 — ESLint passed (0 warnings)',
  },
  {
    id: 'build',
    name: 'Build & Unit Tests',
    tool: 'Vite / Vitest',
    duration: 1100,
    log: '[build] 42/42 tests passed — dist/ bundle ready (148 kB)',
  },
  {
    id: 'docker',
    name: 'Containerize',
    tool: 'Docker',
    duration: 1200,
    log: '[docker] Built image devops-demo:v1.0.4 & pushed to registry',
  },
  {
    id: 'deploy',
    name: 'Deploy to Cluster',
    tool: 'Kubernetes',
    duration: 1000,
    log: '[k8s] Rolling update complete — 3/3 pods healthy in prod',
  },
];

const DEVOPS_TOPICS = [
  {
    icon: GitBranch,
    title: 'Version Control & GitOps',
    desc: 'Branching strategies, pull requests, and automated code reviews.',
    color: '#38bdf8',
  },
  {
    icon: Container,
    title: 'Docker & Containers',
    desc: 'Packaging apps consistently so they run anywhere—from laptop to cloud.',
    color: '#8b5cf6',
  },
  {
    icon: Rocket,
    title: 'CI/CD Pipelines',
    desc: 'Automated testing, building, and zero-downtime deployments.',
    color: '#10b981',
  },
  {
    icon: Cloud,
    title: 'Cloud & Kubernetes',
    desc: 'Scaling, load balancing, and self-healing container orchestration.',
    color: '#f59e0b',
  },
];

export default function App() {
  const [stageStatuses, setStageStatuses] = useState(
    INITIAL_STAGES.map(() => 'idle')
  );
  const [logs, setLogs] = useState([
    '[system] Welcome Interns! Click "Trigger Demo Deploy" to run the live CI/CD pipeline.',
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const [deployCount, setDeployCount] = useState(1);
  const [kvVerified, setKvVerified] = useState(false);
  const [blobFiles, setBlobFiles] = useState([
    {
      name: 'DevOps_Demo_Presentation.pptx',
      size: '412 KB',
      url: 'https://devopssessionsa.blob.core.windows.net/handouts/DevOps_Demo_Presentation.pptx',
    },
  ]);

  const runPipeline = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setStageStatuses(INITIAL_STAGES.map(() => 'idle'));
    setLogs([`[pipeline] Triggered Demo Deployment #${deployCount + 1}...`]);

    for (let i = 0; i < INITIAL_STAGES.length; i++) {
      setStageStatuses((prev) =>
        prev.map((status, idx) => (idx === i ? 'running' : status))
      );

      await new Promise((resolve) =>
        setTimeout(resolve, INITIAL_STAGES[i].duration)
      );

      setStageStatuses((prev) =>
        prev.map((status, idx) => (idx === i ? 'passed' : status))
      );
      setLogs((prev) => [...prev, INITIAL_STAGES[i].log]);
    }

    setLogs((prev) => [
      ...prev,
      '[success] Deployment live! Welcome to DevOps, Interns!',
    ]);
    setDeployCount((c) => c + 1);
    setIsRunning(false);
  };

  const resetPipeline = () => {
    if (isRunning) return;
    setStageStatuses(INITIAL_STAGES.map(() => 'idle'));
    setLogs([
      '[system] Pipeline reset. Ready for the next DevOps demo run.',
    ]);
  };

  useEffect(() => {
    document.title = isRunning
      ? 'Deploying... | DevOps Demo'
      : 'DevOps Demo | Welcome Interns!';
  }, [isRunning]);

  return (
    <div style={styles.page}>
      {/* Top Navigation Bar */}
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.logoBox}>
            <Terminal size={20} color="#38bdf8" />
          </div>
          <span style={styles.brandText}>
            DevOps<span style={{ color: '#38bdf8' }}>Demo</span>
          </span>
        </div>
        <div style={styles.statusPill}>
          <span style={styles.statusDot} className="pulse-dot" />
          <span className="mono" style={{ fontSize: '0.8rem' }}>
            ENV: INTERN-SESSION • HEALTHY
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <main style={styles.main}>
        <section style={styles.hero}>
          <div style={styles.badge}>
            <Sparkles size={14} color="#38bdf8" />
            <span>DevOps Onboarding & Live Demo</span>
          </div>
          <h1 style={styles.title}>
            Hi Interns!{' '}
            <span style={styles.gradientText}>
              Welcome to the DevOps Session
            </span>
          </h1>
          {/* <p style={styles.subtitle}>
            Explore how modern teams ship software faster and more reliably—from
            code commit to containerized production deployments.
          </p> */}

          {/* Quick Metrics Bar */}
          <div style={styles.metricsGrid}>
            <div style={styles.metricCard}>
              <Activity size={18} color="#10b981" />
              <div>
                <div style={styles.metricValue}>99.98%</div>
                <div style={styles.metricLabel}>Cluster Uptime</div>
              </div>
            </div>
            <div style={styles.metricCard}>
              <Server size={18} color="#38bdf8" />
              <div>
                <div style={styles.metricValue}>3 / 3 Pods</div>
                <div style={styles.metricLabel}>Active Replicas</div>
              </div>
            </div>
            <div style={styles.metricCard}>
              <ShieldCheck size={18} color="#8b5cf6" />
              <div>
                <div style={styles.metricValue}>Deploy #{deployCount}</div>
                <div style={styles.metricLabel}>Current Release</div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive CI/CD Pipeline Demo */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <div>
              <h2 style={styles.cardTitle}>Interactive CI/CD Pipeline Demo</h2>
              <p style={styles.cardSubtitle}>
                Click the button to simulate a real-time build, containerize, and
                Kubernetes deploy workflow.
              </p>
            </div>
            <div style={styles.buttonGroup}>
              <button
                onClick={runPipeline}
                disabled={isRunning}
                style={{
                  ...styles.primaryBtn,
                  opacity: isRunning ? 0.65 : 1,
                  cursor: isRunning ? 'not-allowed' : 'pointer',
                }}
              >
                {isRunning ? (
                  <>
                    <Loader2 size={16} className="spin" />
                    Running Pipeline...
                  </>
                ) : (
                  <>
                    <Play size={16} />
                    Trigger Demo Deploy
                  </>
                )}
              </button>
              <button
                onClick={resetPipeline}
                disabled={isRunning}
                style={styles.secondaryBtn}
                title="Reset Pipeline"
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>

          {/* Pipeline Stages */}
          <div style={styles.stagesGrid}>
            {INITIAL_STAGES.map((stage, idx) => {
              const status = stageStatuses[idx];
              return (
                <div
                  key={stage.id}
                  style={{
                    ...styles.stageBox,
                    borderColor:
                      status === 'passed'
                        ? 'rgba(16, 185, 129, 0.5)'
                        : status === 'running'
                        ? 'rgba(56, 189, 248, 0.7)'
                        : 'rgba(148, 163, 184, 0.16)',
                  }}
                >
                  <div style={styles.stageTop}>
                    <span className="mono" style={styles.stageTool}>
                      {stage.tool}
                    </span>
                    {status === 'passed' && (
                      <CheckCircle2 size={18} color="#10b981" />
                    )}
                    {status === 'running' && (
                      <Loader2 size={18} color="#38bdf8" />
                    )}
                    {status === 'idle' && <Clock size={18} color="#64748b" />}
                  </div>
                  <div style={styles.stageName}>{stage.name}</div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      color:
                        status === 'passed'
                          ? '#10b981'
                          : status === 'running'
                          ? '#38bdf8'
                          : '#64748b',
                      textTransform: 'uppercase',
                    }}
                  >
                    {status}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Simulated Terminal Output */}
          <div style={styles.terminal}>
            <div style={styles.terminalHeader}>
              <span style={{ ...styles.dot, background: '#ef4444' }} />
              <span style={{ ...styles.dot, background: '#f59e0b' }} />
              <span style={{ ...styles.dot, background: '#10b981' }} />
              <span className="mono" style={styles.terminalTitle}>
                pipeline-runner — bash
              </span>
            </div>
            <div style={styles.terminalBody} className="mono">
              {logs.map((line, i) => (
                <div key={i} style={styles.logLine}>
                  <span style={{ color: '#64748b', marginRight: 8 }}>$</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Azure Key Vault & Blob Storage Demo */}
        <section style={{ ...styles.topicsGrid, marginTop: '2rem' }}>
          <div style={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
              <KeyRound size={18} color="#f59e0b" />
              <h3 style={styles.topicTitle}>Azure Key Vault (devopsdemovalut)</h3>
            </div>
            <p style={{ ...styles.topicDesc, marginBottom: '0.9rem' }}>
              Secrets are loaded securely via Managed Identity and never exposed on screen.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', borderRadius: '8px', background: '#050810', border: '1px solid rgba(148,163,184,0.16)', marginBottom: '0.75rem' }}>
              <span className="mono" style={{ fontSize: '0.8rem', color: '#e2e8f0' }}>
                SESSION-KEY: •••••••••••••••• (Masked)
              </span>
              {kvVerified && <CheckCircle2 size={16} color="#10b981" />}
            </div>
            <button
              onClick={() => setKvVerified(true)}
              style={{ ...styles.secondaryBtn, width: '100%', fontSize: '0.82rem', gap: '0.4rem' }}
            >
              <ShieldCheck size={15} color={kvVerified ? '#10b981' : '#38bdf8'} />
              {kvVerified ? 'Connected to devopsdemovalut (Secret Active)' : 'Verify Key Vault Secret'}
            </button>
          </div>

          <div style={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
              <Database size={18} color="#38bdf8" />
              <h3 style={styles.topicTitle}>Azure Blob Storage (devopssessionsa)</h3>
            </div>
            <label
              style={{ ...styles.primaryBtn, display: 'inline-flex', justifyContent: 'center', width: '100%', padding: '0.5rem 0.85rem', fontSize: '0.82rem', cursor: 'pointer', marginBottom: '0.75rem' }}
            >
              <Upload size={14} /> Upload PPT / File
              <input
                type="file"
                accept=".ppt,.pptx,.pdf,.md,.txt"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const sizeKb = Math.max(1, Math.round(file.size / 1024));
                  const url = URL.createObjectURL(file);
                  setBlobFiles((prev) => [...prev, { name: file.name, size: `${sizeKb} KB`, url }]);
                  e.target.value = '';
                }}
              />
            </label>
            <div className="mono" style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
              {blobFiles.map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.35rem 0', borderBottom: '1px solid rgba(148,163,184,0.08)' }}>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '62%' }}>{f.name}</span>
                  <a
                    href={f.url}
                    download={f.name}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#38bdf8', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                  >
                    <Download size={13} /> {f.size}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We'll Cover Section */}
        <section style={{ marginTop: '2.5rem' }}>
          <h2 style={{ ...styles.cardTitle, marginBottom: '1rem' }}>
            What You&apos;ll Learn in This DevOps Session
          </h2>
          <div style={styles.topicsGrid}>
            {DEVOPS_TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <div key={topic.title} style={styles.topicCard}>
                  <div
                    style={{
                      ...styles.topicIcon,
                      background: `${topic.color}18`,
                      border: `1px solid ${topic.color}40`,
                    }}
                  >
                    <Icon size={20} color={topic.color} />
                  </div>
                  <h3 style={styles.topicTitle}>{topic.title}</h3>
                  <p style={styles.topicDesc}>{topic.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        <span>Built with React + Vite for the DevOps Interns Demo</span>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '1.5rem 1.25rem 3rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
    paddingBottom: '1.5rem',
    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  logoBox: {
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    background: 'rgba(56, 189, 248, 0.12)',
    border: '1px solid rgba(56, 189, 248, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontSize: '1.25rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  statusPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.4rem 0.85rem',
    borderRadius: '999px',
    background: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    color: '#34d399',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#10b981',
  },
  main: {
    marginTop: '2.5rem',
  },
  hero: {
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    padding: '0.35rem 0.9rem',
    borderRadius: '999px',
    background: 'rgba(56, 189, 248, 0.1)',
    border: '1px solid rgba(56, 189, 248, 0.25)',
    color: '#bae6fd',
    fontSize: '0.85rem',
    fontWeight: 500,
    marginBottom: '1rem',
  },
  title: {
    fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
    fontWeight: 800,
    lineHeight: 1.15,
    letterSpacing: '-0.03em',
    marginBottom: '1rem',
  },
  gradientText: {
    background: 'linear-gradient(135deg, #38bdf8 0%, #8b5cf6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    maxWidth: '640px',
    margin: '0 auto 2rem',
    color: '#94a3b8',
    fontSize: '1.05rem',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: '1rem',
    maxWidth: '720px',
    margin: '0 auto',
  },
  metricCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    padding: '0.9rem 1.1rem',
    borderRadius: '12px',
    background: 'rgba(17, 24, 39, 0.72)',
    border: '1px solid rgba(148, 163, 184, 0.14)',
    textAlign: 'left',
  },
  metricValue: {
    fontWeight: 700,
    fontSize: '1.05rem',
  },
  metricLabel: {
    fontSize: '0.78rem',
    color: '#94a3b8',
  },
  card: {
    background: 'rgba(17, 24, 39, 0.75)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    borderRadius: '16px',
    padding: '1.5rem',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: 700,
  },
  cardSubtitle: {
    color: '#94a3b8',
    fontSize: '0.9rem',
    marginTop: '0.25rem',
  },
  buttonGroup: {
    display: 'flex',
    gap: '0.5rem',
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.65rem 1.2rem',
    borderRadius: '10px',
    border: 'none',
    background: 'linear-gradient(135deg, #0284c7, #2563eb)',
    color: '#fff',
    fontWeight: 600,
    fontSize: '0.9rem',
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.65rem 0.8rem',
    borderRadius: '10px',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    background: 'rgba(30, 41, 59, 0.6)',
    color: '#cbd5e1',
    cursor: 'pointer',
  },
  stagesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '0.9rem',
    marginBottom: '1.25rem',
  },
  stageBox: {
    padding: '1rem',
    borderRadius: '12px',
    background: 'rgba(15, 23, 42, 0.7)',
    border: '1px solid',
    transition: 'border-color 0.25s ease',
  },
  stageTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  stageTool: {
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  stageName: {
    fontWeight: 600,
    fontSize: '0.98rem',
    marginBottom: '0.25rem',
  },
  terminal: {
    borderRadius: '12px',
    overflow: 'hidden',
    border: '1px solid rgba(148, 163, 184, 0.16)',
    background: '#050810',
  },
  terminalHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.6rem 0.9rem',
    background: '#0f172a',
    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
  },
  terminalTitle: {
    marginLeft: '0.5rem',
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  terminalBody: {
    padding: '1rem',
    fontSize: '0.82rem',
    color: '#e2e8f0',
    minHeight: '110px',
  },
  logLine: {
    marginBottom: '0.35rem',
  },
  topicsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1rem',
  },
  topicCard: {
    padding: '1.25rem',
    borderRadius: '14px',
    background: 'rgba(17, 24, 39, 0.72)',
    border: '1px solid rgba(148, 163, 184, 0.14)',
  },
  topicIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '0.85rem',
  },
  topicTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    marginBottom: '0.4rem',
  },
  topicDesc: {
    fontSize: '0.88rem',
    color: '#94a3b8',
  },
  footer: {
    marginTop: '3rem',
    textAlign: 'center',
    color: '#64748b',
    fontSize: '0.85rem',
  },
};
