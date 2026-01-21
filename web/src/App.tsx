import { useMemo, useState } from "react";
import "./App.css";

type Country = "CA" | "KR" | "IN";
type Source = "youtube" | "netflix" | "spotify";

const COUNTRIES: { code: Country; label: string; flag: string }[] = [
  { code: "CA", label: "Canada", flag: "🇨🇦" },
  { code: "KR", label: "Korea", flag: "🇰🇷" },
  { code: "IN", label: "India", flag: "🇮🇳" },
];

const SOURCES: { key: Source; label: string }[] = [
  { key: "youtube", label: "YouTube" },
  { key: "netflix", label: "Netflix (later)" },
  { key: "spotify", label: "Spotify (later)" },
];

// During Phase 1, we just hit the Worker health endpoint.
// Locally, you can run worker on http://127.0.0.1:8787
const DEFAULT_API_BASE = "http://127.0.0.1:8787";

export default function App() {
  const [country, setCountry] = useState<Country>("CA");
  const [source, setSource] = useState<Source>("youtube");
  const [apiBase, setApiBase] = useState<string>(DEFAULT_API_BASE);
  const [health, setHealth] = useState<string>("(not checked yet)");
  const [loading, setLoading] = useState(false);

  const subtitle = useMemo(() => {
    const c = COUNTRIES.find((x) => x.code === country)!;
    const s = SOURCES.find((x) => x.key === source)!;
    return `${c.flag} ${c.label} · ${s.label}`;
  }, [country, source]);

  async function checkHealth() {
    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/api/health`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setHealth(JSON.stringify(data, null, 2));
    } catch (e: any) {
      setHealth(`Error: ${e?.message ?? String(e)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 16, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial" }}>
      <h1 style={{ marginBottom: 6 }}>Cultural Pulse</h1>
      <p style={{ marginTop: 0, opacity: 0.8 }}>
        🇮🇳🇰🇷🇨🇦 What music, movies & trends move across borders — tracking how Korean & Indian pop culture spreads into Canada.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 20 }}>
        <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 14 }}>
          <h3 style={{ marginTop: 0 }}>Controls</h3>

          <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>Country</label>
          <select value={country} onChange={(e) => setCountry(e.target.value as Country)} style={{ width: "100%", padding: 10, borderRadius: 10 }}>
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>{c.flag} {c.label}</option>
            ))}
          </select>

          <div style={{ height: 10 }} />

          <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>Source</label>
          <select value={source} onChange={(e) => setSource(e.target.value as Source)} style={{ width: "100%", padding: 10, borderRadius: 10 }}>
            {SOURCES.map((s) => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>

          <div style={{ height: 10 }} />

          <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>API Base URL</label>
          <input
            value={apiBase}
            onChange={(e) => setApiBase(e.target.value)}
            placeholder="http://127.0.0.1:8787"
            style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />

          <div style={{ height: 12 }} />

          <button
            onClick={checkHealth}
            disabled={loading}
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 12,
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            {loading ? "Checking..." : "Check API /health"}
          </button>

          <p style={{ marginBottom: 0, marginTop: 12, opacity: 0.7 }}>
            Current view: <b>{subtitle}</b>
          </p>
        </div>

        <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 14 }}>
          <h3 style={{ marginTop: 0 }}>API Response</h3>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              background: "#f7f7f7",
              color: "#111",
              padding: 12,
              borderRadius: 12,
              minHeight: 200,
              fontSize: 12,
              overflow: "auto",
            }}
          >
            {health}
          </pre>


          <p style={{ opacity: 0.7, marginBottom: 0 }}>
            In Phase 2+, this will show real chart data (YouTube/Netflix/Spotify).
          </p>
        </div>
      </div>

      <div style={{ marginTop: 26, padding: 14, borderRadius: 12, background: "#fafafa", border: "1px solid #eee" }}>
        <h3 style={{ marginTop: 0 }}>What’s next</h3>
        <ol style={{ marginTop: 8 }}>
          <li>Connect D1 database</li>
          <li>Daily ingestion for YouTube trending by country</li>
          <li>Charts + history + influence flow to Canada</li>
        </ol>
      </div>
    </div>
  );
}
